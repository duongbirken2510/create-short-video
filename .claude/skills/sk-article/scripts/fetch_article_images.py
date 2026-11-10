#!/usr/bin/env python3
"""
Helper script for `sk-article`:
1. Scrapes high-resolution article photos from cited news URLs (including VnExpress
   signed vnecdn.net URLs with Referer header, CafeF, Tuổi Trẻ, The Investor, etc.).
2. Provides zoom-safe composite plate builders for Remotion EditorialNews scenes:
   - Cover Polaroid collage (`1600x760` = 2x of `800x380` inner box)
   - Scene 1 Archive Dossier split plate (`1160x380` = photo left + 4-bar breakdown right)
   - Scene 2 Compare-Bars dual photo card (`1664x630` = 2x of `832x315`, 48px safe inset)
   - Scene 3 Split-Compare banner (`1160x360` = photo left + chart/photo right)
   - Scene 5 Vertical-Timeline dual photo card (`1668x510` = 2x of `834x255`, 52px safe inset)

Usage:
  python3 .claude/skills/sk-article/scripts/fetch_article_images.py --id <video-id> --url <url1> [--url <url2> ...]
"""

import argparse
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps


USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"


def load_font(size: int, bold: bool = True):
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
        if bold
        else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def draw_badge(img: Image.Image, text: str, x: int, y: int, bg: str = "#D94126", fg: str = "#FFFFFF", size: int = 21):
    font = load_font(size, True)
    d = ImageDraw.Draw(img)
    bbox = d.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad_x, pad_y = 14, 8
    d.rounded_rectangle(
        [x, y, x + tw + pad_x * 2, y + th + pad_y * 2],
        radius=6,
        fill=bg,
        outline="#FFFFFF",
        width=2,
    )
    d.text((x + pad_x, y + pad_y - 2), text, fill=fg, font=font)


def draw_bottom_caption(
    img: Image.Image,
    text: str,
    pad_left: int = 44,
    pad_bottom: int = 20,
    h: int = 70,
    size: int = 22,
    bg=(15, 23, 42, 225),
) -> Image.Image:
    font = load_font(size, True)
    overlay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rectangle([0, img.height - h, img.width, img.height], fill=bg)
    od.text((pad_left, img.height - h + pad_bottom), text, fill="#FFFFFF", font=font)
    return Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")


def extract_article_image_urls(url: str) -> list[str]:
    parsed = urllib.parse.urlparse(url)
    origin = f"{parsed.scheme}://{parsed.netloc}/"
    headers = {"User-Agent": USER_AGENT, "Referer": origin}
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as resp:
        html = resp.read().decode("utf-8", errors="ignore")

    found: list[str] = []

    # 1. Special handling for VnExpress signed CDN URLs (must keep ?w=...&s=... query string)
    if "vnexpress.net" in parsed.netloc:
        vne_urls = re.findall(r'https://i[0-9]-vnexpress\.vnecdn\.net/[^\s"\'<>]+', html)
        for u in vne_urls:
            clean = u.replace("&amp;", "&")
            if clean not in found:
                found.append(clean)

    # 2. og:image meta tags
    og_matches = re.findall(
        r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']', html, re.I
    ) + re.findall(
        r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', html, re.I
    )
    for u in og_matches:
        clean = u.replace("&amp;", "&")
        if clean.startswith("http") and clean not in found:
            found.append(clean)

    # 3. High-res article body images
    body_imgs = re.findall(r'https?://[^\s"\'<>]+?\.(?:jpg|jpeg|png|webp)(?:\?[^\s"\'<>]+)?', html, re.I)
    skip_tokens = ("logo", "favicon", "avatar", "icon", "banner", "ads", "sprite", "1x1", "72x72", "57x57", "114x114")
    for u in body_imgs:
        clean = u.replace("&amp;", "&")
        low = clean.lower()
        if any(tok in low for tok in skip_tokens):
            continue
        if clean not in found:
            found.append(clean)

    return found


def download_images_for_article(video_id: str, urls: list[str], max_per_url: int = 4) -> list[dict]:
    out_dir = Path("public/img") / video_id
    out_dir.mkdir(parents=True, exist_ok=True)
    saved: list[dict] = []

    for u_idx, article_url in enumerate(urls):
        parsed = urllib.parse.urlparse(article_url)
        host_slug = parsed.netloc.replace("www.", "").split(".")[0]
        origin = f"{parsed.scheme}://{parsed.netloc}/"
        headers = {"User-Agent": USER_AGENT, "Referer": origin}

        try:
            img_urls = extract_article_image_urls(article_url)
        except Exception as e:
            print(f"[warn] Could not scrape {article_url}: {e}", file=sys.stderr)
            continue

        count = 0
        for img_url in img_urls:
            if count >= max_per_url:
                break
            try:
                req = urllib.request.Request(img_url, headers=headers)
                data = urllib.request.urlopen(req, timeout=15).read()
                if len(data) < 25_000:
                    # Skip tiny thumbnails/icons (< 25 KB)
                    continue
                ext = ".png" if ".png" in img_url.lower() else ".jpg"
                fname = f"{host_slug}-{u_idx}-{count}{ext}"
                fpath = out_dir / fname
                fpath.write_bytes(data)
                with Image.open(fpath) as im:
                    w, h = im.size
                if w < 360 or h < 220:
                    fpath.unlink(missing_ok=True)
                    continue
                rel_path = f"img/{video_id}/{fname}"
                saved.append(
                    {
                        "sourceUrl": article_url,
                        "imageUrl": img_url,
                        "path": str(fpath),
                        "mediaSrc": rel_path,
                        "width": w,
                        "height": h,
                        "bytes": len(data),
                    }
                )
                print(f"[saved] {rel_path} ({w}x{h}, {len(data) // 1024} KB)")
                count += 1
                time.sleep(0.3)
            except Exception as e:
                print(f"[skip] {img_url}: {e}", file=sys.stderr)

    manifest_path = out_dir / "scraped-media.json"
    manifest_path.write_text(json.dumps(saved, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\n✓ Saved {len(saved)} real news images -> {manifest_path}")
    return saved


def main():
    parser = argparse.ArgumentParser(description="Scrape real news photos from cited article URLs.")
    parser.add_argument("--id", required=True, help="Video slug ID (e.g., pouyuen-xay-nha-tro)")
    parser.add_argument("--url", action="append", required=True, help="Article URL (can be passed multiple times)")
    parser.add_argument("--max-per-url", type=int, default=4, help="Max images to download per URL")
    args = parser.parse_args()

    download_images_for_article(args.id, args.url, args.max_per_url)


if __name__ == "__main__":
    main()
