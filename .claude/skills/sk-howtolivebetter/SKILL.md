---
name: sk-howtolivebetter
description: >-
  End-to-end production workflow for the 785-entry "Cẩm nang Sống Đáng Giá
  (How To Live Better — Bản Việt Nam)" series (https://duongbirken.deta.vn/cam-nang)
  on TikTok @duongbirken and YouTube Shorts (#howtolivebetter). Naming convention
  NNN-cam-nang-<slug> (001..785), 2-Beat Headline Advice + Twist Hook (Phương án A),
  zero FYP/OCR suppressed words, Exim male news voice (VieNeu-TTS), 3–4 custom 16:9
  Editorial Vector Illustrations (Cover Polaroid + in-video scenes), still review,
  and -13 LUFS upload MP4 export. Use whenever the user asks to make, update, or
  batch-produce an episode of Cẩm nang Sống Đáng Giá / HowToLiveBetter.
---

# sk-howtolivebetter: Production Workflow for *Cẩm nang Sống Đáng Giá (`#howtolivebetter`)*

**Announce:** `"Using sk-howtolivebetter for <NNN-cam-nang-slug>."`

## Overview

Produces a broadcast-ready vertical short (`1080x1920`, `60–75s`) and custom illustrated cover for any of the **785 entries across 36 chapters** of Dương Birken's online ebook ***Cẩm nang Sống Đáng Giá (How To Live Better — Bản Việt Nam)*** (`https://duongbirken.deta.vn/cam-nang`).

---

## Dependencies

- **`sk-pipeline`**: Master pipeline ordering (`SOUL.md`).
- **`sk-facts`**: Fact ledger verification in `docs/facts/facts.json` and `docs/facts/sources.json` (`§9`).
- **`sk-narration` / `sk-style`**: Vietnamese script authoring, `pronounce` / `spelling` maps, `Exim` voice synthesis, and 4-surface `bun run lint` checks (`§1c`, `§1d`, `§3b`, `§4`).
- **`sk-scene` / `sk-render` / `sk-handoff`**: Remotion scene construction (`src/shared/editorial/EditorialNews.tsx`), still inspection (`§7`), `-13 LUFS` loudness normalization (`§8`), BT.709 encode (`§11`), and cover/caption/pinned-comment hand-off (`§10`, `§11`).
- **`image-generator` subagent**: Generates the 3–4 custom 16:9 flat vector Editorial Illustrations (`public/img/<NNN-id>/*.jpg`) per episode.

---

## Quick Start

```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"

# 1. Fetch & inspect entry #NNN from https://duongbirken.deta.vn/cam-nang
uv run .claude/skills/sk-howtolivebetter/scripts/fetch_cam_nang_entry.py \
  --entry 5 \
  --output /tmp/cam-nang-005.json

# 2. Scaffold, register facts, and synthesize Exim voice from briefs/<NNN-id>.json
bun scripts/news-batch.ts briefs/005-cam-nang-<slug>.json --tts

# 3. Render Cover + scene stills, inspect every PNG with read_file, then render upload MP4
bun run cover 005-cam-nang-<slug>
bun run render 005-cam-nang-<slug> && bun run normalize 005-cam-nang-<slug> && bun run encode 005-cam-nang-<slug>
bun run lint 005-cam-nang-<slug> && bun run facts && bun run check
```

---

## 1. Locked Series Standards (`001`..`785`)

1. **3-Digit Sequence Prefix (`§13` — Cách 1):**
   - Every episode ID, folder, and output file is prefixed with its 3-digit entry number (`001` to `785`):
     - `briefs/<NNN>-cam-nang-<slug>.json` & `briefs/<NNN>-cam-nang-<slug>.md`
     - `src/videos/<NNN>-cam-nang-<slug>/`
     - `public/audio/<NNN>-cam-nang-<slug>/`
     - `public/img/<NNN>-cam-nang-<slug>/`
     - `out/<NNN>-cam-nang-<slug>/<NNN>-cam-nang-<slug>-upload.mp4` & `-cover.png`/`.jpg`
2. **Narrator Voice (`§4` — `Exim`):**
   - Locked to the crisp male news anchor voice **`Exim`** enrolled in `public/voices/voices_v3_turbo.json` (cloned from `public/voices/exim-ref.wav`):
     ```json
     "voice": {
       "engine": "vieneu",
       "voice": "Exim",
       "tempo": 1
     }
     ```
   - **Audio Cache Rule:** Once `voice.mp3` and `voice.json` pass audio audit and `bun run lint`, do **not** pass `--tts` when only updating visuals or illustrations.
3. **Opening Hook Formula (`§1d` — Phương án A: 2-Beat Headline Advice + Twist):**
   - **Sentence 1 (`7–12` display words, `0–2s`):** Direct actionable advice taken from the ebook entry title (e.g., *"Hãy thay dây dẫn gas trước khi nó nứt."*, *"Luôn đội mũ bảo hiểm khi đi xe máy."*).
   - **Sentence 2 (`10–14` display words, `2–5s`):** Starts with **"Nhưng..."** or **"Vì..."** + a sharp blindspot, sensory paradox, or verified statistic (e.g., *"Vì khi rò gas, thói quen bật quạt hay công tắc điện sẽ phát tia lửa."*).
   - **Hard Caps:** First sentence `≤ 16` display words; total `hook` scene `≤ 26` display words and `≤ 6.0s`; zero institutional/meta throat-clearing (`hookOnlyPhrases`).
4. **FYP & OCR Safety (`§1c` — Mức 3):**
   - Zero `fypSuppressedWords` across all 4 surfaces (`narration.json`, `scene-specs.json`, `Cover.tsx`, `caption.txt`). Never use words like *"tử vong"*, *"chết người"*, *"thần dược"*, *"chữa khỏi 100%"*; use safe, accurate phrasing (*"không qua khỏi"*, *"rủi ro nguy hiểm tính mạng"*, *"ca chấn thương nặng nhất"*).
5. **Channel Branding (`§10`):**
   - Logo: `img/brand/duong-birken-logo.jpg`, handle: `@duongbirken`, hashtag: `#howtolivebetter`.
   - Outro (`share` — `outro-follow`): `channelKicker: "TIKTOK @DUONGBIRKEN · #HOWTOLIVEBETTER"`, `title: "THEO DÕI @DUONGBIRKEN"`, `subtitle: "Cẩm nang Sống Đáng Giá (785 mục) · duongbirken.deta.vn/cam-nang"`, `tag: "#HOWTOLIVEBETTER · MỤC #<NNN> / 785"`.
6. **Custom Editorial Vector Illustrations on Cover & Inside Video (`§5`, `§10`):**
   - Generate **3–4 custom 16:9 illustrations** via the `image-generator` subagent in the signature flat vector print aesthetic (Vox / NYT / Kurzgesagt editorial style):
     - Background: warm vintage cream paper (`#F4EFE2` / `#EAE3D2`)
     - Ink outlines: bold dark charcoal/black (`#141414`)
     - Accents: terracotta red (`#D94126`), deep teal (`#1E5B53`), warm amber (`#D97706`)
     - **CRITICAL:** **Zero text, letters, or numbers inside any generated image** so captions and headlines never clash with AI-rendered text.
   - **On Cover (`Cover.tsx` / `EditorialCoverCard`):**
     - Supports selectable `EditorialCoverStyle` layouts inside `COVER_BAND = 263..1657` (`y <= 1420` clear of TikTok's bottom-left view-count overlay):
       - **`C1: "polaroid"`** *(Default for practical safety/action guides)*: Classic newspaper top (`y = 281..800`) + `<EditorialChannelBadge variant="cover" top={810} />` + tilted `<EditorialPolaroid top={950} width={832} imageHeight={380} rotate={-1.1} />`.
       - **`C2: "split-vs"`** *(Best for Myth vs Standard / Fake vs Real)*: Center illustration + **`VS`** medallion + red `✕ SAI LẦM` card vs teal `✓ CHUẨN SỐNG ĐÁNG GIÁ` card (`splitVs`).
       - **`C3: "dossier-stamp"`** *(Best for medical/fire alerts & scientific citations)*: Full framed dossier plate (`#FAF6EC`, `5px solid #141414`), illustration, serif quote, and tilted red rubber stamp (`dossier`).
       - **`C5: "stat-spotlight"`** *(Best for data-heavy episodes + 3-step checklists)*: Central spotlight card with a `290x290` circular SVG progress gauge around the big stat, paired with an illustration and 3 checkmark rules (`spotlight`).
   - **Inside Video Scenes (`scene-specs.json`):**
     - `kinetic-type` (`hook`): `"illustrationSrc": "img/<NNN-id>/..."` (Keep `slamWord` `≤ 8` characters so `WordSlam` at `128px` never clips).
     - `archive-doc`: `"chartSrc": "img/<NNN-id>/..."` (Rendered `objectFit: "contain"` inside a `295px` framed plate).
     - `split-compare`: `"compareImgSrc": "img/<NNN-id>/..."` (Rendered `objectFit: "contain"` inside a `265px` top banner).
     - `strike-replace` (`payoff`): `"illustrationSrc": "img/<NNN-id>/..."`.

---

## Workflow

### Step 1: Fetch Entry `#NNN` & Verify Facts in Ledger (`sk-facts`)
1. Run `uv run .claude/skills/sk-howtolivebetter/scripts/fetch_cam_nang_entry.py --entry <N> --output /tmp/cam-nang-<NNN>.json` (or read the entry text from `https://duongbirken.deta.vn/cam-nang`).
2. Extract all factual claims, statutory citations, cost/time estimates, and evidence caveats (*Lưu ý về mức độ bằng chứng / phạm vi dữ liệu*).
3. Record the ebook entry + primary scientific/legal references in `docs/facts/sources.json` and 4–6 `verified` claims in `docs/facts/facts.json`.

### Step 2: Generate 3–4 Editorial Vector Illustrations (`image-generator`)
1. Invoke `image-generator` with 3–4 distinct 16:9 visual briefs on `#F4EFE2` cream background with `#141414` ink outlines and **zero text inside the images**:
   - Image 1 (`hook-*.jpg`): Used for both `Cover.tsx` (`EditorialPolaroid`) and Scene 1 (`hook` `kinetic-type`).
   - Image 2 (`*-compare.jpg` or `*-cutaway.jpg`): Used for `split-compare` (`compareImgSrc`).
   - Image 3 (`*-dossier.jpg`): Used for `archive-doc` (`chartSrc`).
   - Image 4 (`*-safe-setup.jpg`, or reuse Image 3): Used for second `archive-doc` or `payoff` (`strike-replace` `illustrationSrc`).
2. Inspect every generated image with `read_file`, copy into `public/img/<NNN-id>/`, and add a first-party illustration source record in `docs/facts/sources.json`.

### Step 3: Author `briefs/<NNN-id>.json`, Scaffold & Synthesize `Exim` Voice
1. Create `briefs/<NNN-id>.json` with:
   - `id`: `"<NNN>-cam-nang-<slug>"`
   - `voice`: `{"engine": "vieneu", "voice": "Exim", "tempo": 1}`
   - `cover`: `kicker`, `headline` (2 lines), `stat`, `stamp`, and `polaroid: {src, caption}`.
   - `scenes`: 6–7 scenes (`hook`, 3–4 body beats mixing `archive-doc`, `split-compare`, `vertical-timeline`, `unit-grid`, `progress-ring`, or `big-stat`, then `payoff` `strike-replace` and `share` `outro-follow`).
   - `caption`: Full explanation + explicit evidence/data-scope caveat + 5 hashtags starting with `#howtolivebetter #duongbirken #songdanggia`.
2. Run:
   ```bash
   export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
   bun scripts/news-batch.ts briefs/<NNN-id>.json --tts
   bun run storyboard <NNN-id> --init
   ```
3. Populate `src/videos/<NNN-id>/storyboard.json` (`status: "built"` after still review), `briefs/<NNN-id>.md`, `out/<NNN-id>/caption.txt`, and `out/<NNN-id>/pinned-comment.txt`.

### Step 4: Inspect Cover + Scene Stills, Render, Normalize & Encode
1. Render the Cover and 4–5 representative scene stills:
   ```bash
   bun run cover <NNN-id>
   bun run still <NNN-id> --frame=60
   bun run still <NNN-id> --frame=360
   bun run still <NNN-id> --frame=700
   bun run still <NNN-id> --frame=1100
   bun run still <NNN-id> --frame=1600
   ```
2. **Mandatory visual inspection:** Open `out/<NNN-id>/<NNN-id>-cover.png` and every `still-*.png` with `read_file`. Confirm zero text clipping, zero overlap, and clean illustrations. Delete temporary `still-*.png` files afterwards.
3. Render, normalize (`-13 LUFS`), encode (`yuv420p`, BT.709, `+faststart`), and run all checks:
   ```bash
   rm -f out/<NNN-id>/still-*.png
   bun run render <NNN-id> && bun run normalize <NNN-id> && bun run encode <NNN-id>
   bun run lint <NNN-id> && bun run facts && bun run check
   ```

---

## Utility Scripts

### `scripts/fetch_cam_nang_entry.py`
Fetches the live HTML/JSON content of `https://duongbirken.deta.vn/cam-nang` and extracts entry `#N` (title, chapter, body, sources, and evidence level) to a JSON file:

```bash
uv run .claude/skills/sk-howtolivebetter/scripts/fetch_cam_nang_entry.py \
  --entry 5 \
  --output /tmp/cam-nang-005.json
```

---

## Common Mistakes

1. **`slamWord` too long in `kinetic-type`:** Words longer than ~8–9 characters clip horizontally at `128px–172px`. Keep `slamWord` ultra-compact (`"TIA LỬA"`, `"3 LỖI"`, `"0 MÙI"`, `"-60%"`).
2. **Using `badge` instead of `stat` in `vertical-timeline`:** `EditorialNews.tsx` reads `ev.stat` and `ev.highlight: true` for the right-hand pill badge in `vertical-timeline`. Using `ev.badge` leaves an empty dark pill.
3. **Text inside AI-generated illustrations:** Any words or numbers baked into an illustration by the image generator will look garbled or clash with on-screen typography. Always specify **zero text/letters/numbers** in the `image-generator` prompt.

