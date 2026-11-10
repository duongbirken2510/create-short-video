"""
Bridge for the `vieneu` engine (VieNeu-TTS, Vietnamese, offline, Apache-2.0).

    python vieneu_bridge.py job.json     # synthesise every line of the job
    python vieneu_bridge.py --voices     # list the preset voices

job.json: {"lines": ["...", ...], "voice": "<preset name or path to a 3-8 s wav>",
           "mode": "v3turbo", "out": "<dir>", "cache": "<dir>"}
Writes <out>/line-<i>.wav and prints one "." per line.

Model files are downloaded once into <cache> as plain files (local_dir), not
into the shared Hugging Face cache: huggingface_hub 2.x keeps blobs outside
the model folder and onnxruntime refuses to load external data from there.
"""

import hashlib
import json
import os
import shutil
import sys
from pathlib import Path

DEFAULT_CACHE = Path(__file__).resolve().parents[3] / ".cache" / "vieneu"
CUSTOM_VOICES = Path(__file__).resolve().parents[3] / "public" / "voices" / "voices_v3_turbo.json"


def patch_hub(cache: Path) -> None:
    import huggingface_hub

    orig_file = huggingface_hub.hf_hub_download
    orig_snap = huggingface_hub.snapshot_download

    def local(repo_id: str) -> str:
        return str(cache / repo_id.replace("/", "--"))

    def hf_hub_download(repo_id, filename, *a, **kw):
        if not os.path.isdir(repo_id):
            kw.setdefault("local_dir", local(repo_id))
        return orig_file(repo_id, filename, *a, **kw)

    def snapshot_download(repo_id, *a, **kw):
        if not os.path.isdir(repo_id):
            kw.setdefault("local_dir", local(repo_id))
        return orig_snap(repo_id, *a, **kw)

    huggingface_hub.hf_hub_download = hf_hub_download
    huggingface_hub.snapshot_download = snapshot_download


def load(mode: str, cache: Path):
    patch_hub(cache)
    from vieneu import Vieneu

    tts = Vieneu(mode=mode) if mode else Vieneu()
    if CUSTOM_VOICES.is_file() and hasattr(tts, "_load_repo_voices"):
        tts._load_repo_voices(str(CUSTOM_VOICES.parent))
    return tts


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit("usage: vieneu_bridge.py job.json | --voices")
    if sys.argv[1] == "--voices":
        tts = load("", DEFAULT_CACHE)
        for label, voice_id in tts.list_preset_voices():
            print(f"{label}\t{voice_id}")
        return

    job = json.loads(Path(sys.argv[1]).read_text("utf8"))
    cache_root = Path(job.get("cache") or DEFAULT_CACHE)
    line_cache = cache_root / "line_cache"
    line_cache.mkdir(parents=True, exist_ok=True)
    mode = job.get("mode") or ""
    voice = job.get("voice") or ""
    out = Path(job["out"])

    def line_key(text: str) -> Path:
        h = hashlib.sha256(f"{voice}|{mode}|{text}".encode("utf8")).hexdigest()[:24]
        return line_cache / f"{h}.wav"

    missing = [i for i, text in enumerate(job["lines"]) if not line_key(text).is_file()]
    tts = None
    is_ref = voice.lower().endswith((".wav", ".mp3", ".flac", ".m4a"))
    if missing:
        tts = load(mode, cache_root)
        if voice and not is_ref:
            names = {v for pair in tts.list_preset_voices() for v in pair}
            resolved = tts.resolve_voice_name(voice) if hasattr(tts, "resolve_voice_name") else None
            if voice not in names and not resolved:
                sys.exit(f'unknown VieNeu voice "{voice}"; list them with: .venv-vieneu/bin/python scripts/lib/engines/vieneu_bridge.py --voices')

    for i, text in enumerate(job["lines"]):
        cached_wav = line_key(text)
        target_wav = out / f"line-{i}.wav"
        if not cached_wav.is_file():
            kw = {"ref_audio": voice} if is_ref else ({"voice": voice} if voice else {})
            audio = tts.infer(text, **kw)
            tts.save(audio, str(cached_wav))
            print(".", end="", flush=True)
        else:
            print("c", end="", flush=True)
        shutil.copyfile(cached_wav, target_wav)
    print()


if __name__ == "__main__":
    main()
