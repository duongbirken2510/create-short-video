#!/usr/bin/env python3
"""Fetch and extract an entry from https://duongbirken.deta.vn/cam-nang to a JSON file."""

import argparse
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

CAM_NANG_URL = "https://duongbirken.deta.vn/cam-nang"
MIN_INTERVAL_SEC = 1.0
_last_call = 0.0


def fetch_html(url: str) -> str:
    global _last_call
    elapsed = time.monotonic() - _last_call
    if elapsed < MIN_INTERVAL_SEC:
        time.sleep(MIN_INTERVAL_SEC - elapsed)
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"},
    )
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                _last_call = time.monotonic()
                return resp.read().decode("utf-8", errors="replace")
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="replace")[:400]
            if e.code >= 500 and attempt < 2:
                wait = 2**attempt
                print(f"Retry {attempt + 1}/3 after HTTP {e.code} on {url} (waiting {wait}s)...", file=sys.stderr)
                time.sleep(wait)
                continue
            raise RuntimeError(f"HTTP {e.code} fetching {url} (rate limit 1 req/s): {body}") from e
        except urllib.error.URLError as e:
            if attempt < 2:
                time.sleep(2**attempt)
                continue
            raise RuntimeError(f"Network error fetching {url}: {e}") from e
    raise RuntimeError(f"Failed to fetch {url} after 3 attempts")


def strip_tags(raw: str) -> str:
    text = re.sub(r"<script\b[^>]*>.*?</script>", " ", raw, flags=re.DOTALL | re.IGNORECASE)
    text = re.sub(r"<style\b[^>]*>.*?</style>", " ", text, flags=re.DOTALL | re.IGNORECASE)
    text = re.sub(r"<[^>]+>", "\n", text)
    text = html.unescape(text)
    lines = [re.sub(r"\s+", " ", ln).strip() for ln in text.splitlines()]
    return "\n".join(ln for ln in lines if ln)


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch entry #N from Cẩm nang Sống Đáng Giá")
    parser.add_argument("--entry", type=int, required=True, help="Entry number (1..785)")
    parser.add_argument("--output", type=str, required=True, help="Output JSON file path")
    args = parser.parse_args()

    raw_html = fetch_html(CAM_NANG_URL)
    plain = strip_tags(raw_html)

    # Search for lines matching the requested entry number
    pattern = re.compile(rf"(?:^|\n)(?:#?\s*0*{args.entry}\b|Mục\s+0*{args.entry}\b).*?(?=\n(?:#?\s*\d+\b|Mục\s+\d+\b)|\Z)", re.DOTALL | re.IGNORECASE)
    matches = [m.group(0).strip() for m in pattern.finditer(plain)]

    payload = {
        "url": CAM_NANG_URL,
        "entry": args.entry,
        "id_prefix": f"{args.entry:03d}-cam-nang-",
        "matches": matches[:5],
        "page_preview": plain[:4000] if not matches else "",
    }

    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with out_path.open("w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Success! Entry #{args.entry:03d} data written to: {out_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

