---
name: sk-article
description: Converts a pre-written article, Facebook/LinkedIn post, or deep-dive analysis plus its cited source URLs ("bài viết + nguồn") into an upload-ready 9:16 narrated editorial video (Combo Mix Nhóm A) and cover. Automatically scrapes real photos/charts from the cited news links (VnExpress, CafeF, Tuổi Trẻ, The Investor, etc.), builds zoom-safe composite evidence plates, applies top-left channel branding (duongbirken + avatar), synthesises the Exim cloned voice (VieNeu-TTS), verifies stills, and exports the -13 LUFS upload MP4. Use whenever the user pastes an article/post with source links and asks to make a video from it.
---

# sk-article: Turn an Article + Sources into a Combo Mix Editorial Video

**Announce:** `"Using sk-article for <id>."`

Use this skill whenever the user provides **a written article / Facebook post / analytical essay + cited source URLs** (*"bài viết + nguồn"*) and wants a complete, broadcast-ready vertical video (`1080x1920`) and cover.

---

## 1. Core Standards Captured from Production (`pouyuen-xay-nha-tro`)

1. **Real News Media First (Never Synthetic Bars Alone):**
   - Every cited article URL must be scraped for real documentary photos and official charts into `public/img/<id>/`.
   - Real newspaper photos must appear **both** in the top Ken Burns header (`mediaSrc`) **and** as framed evidence plates inside the visual stage (`polaroid` on Cover, `chartSrc` in `archive-doc`, `illustrationSrc` in `compare-bars` and `vertical-timeline`, `compareImgSrc` in `split-compare`).
2. **Channel Branding (`duongbirken` Top-Left + Outro Emblem):**
   - Avatar file: `public/img/brand/duong-birken-logo.jpg`.
   - Top-level `channelBadge` in `briefs/<id>.json`:
     ```json
     "channelBadge": {
       "logoSrc": "img/brand/duong-birken-logo.jpg",
       "handle": "duongbirken",
       "hashtag": "#<chủ_đề>",
       "position": "top-left"
     }
     ```
     - On video scenes (`variant="video"`, `position="top-left"`), renders at `left: 84, top: 174` (top-left corner right above `EditorialKicker` at `top: 250..265`).
     - On Cover (`EditorialCoverCard`), **default to Style `C4: "hero-bleed"`** (`"style": "hero-bleed"`, with documentary news photo in `mediaSrc`, yellow stat pill, and dark lower-third news card `#141414` + `#D94126`). Other styles (`"polaroid"`, `"split-vs"`, `"dossier-stamp"`, `"stat-spotlight"`) remain selectable on request.
   - Scene 6 (`share` — `outro-follow`):
     - Always pass `"logoSrc": "img/brand/duong-birken-logo.jpg"`, `"channelKicker": "KÊNH DUONGBIRKEN · GÓC NHÌN SẢN XUẤT"`, `"title": "THEO DÕI DUONGBIRKEN"`, `"badgeText": "duongbirken"`.
     - Preserve the author's open discussion question from the end of the article in `subtitle` to drive viewer comments.
3. **Default Voice (`Exim` Clone via `VieNeu-TTS`):**
   - Default `voice` config:
     ```json
     "voice": {
       "engine": "vieneu",
       "voice": "public/voices/exim-ref.wav",
       "tempo": 1
     }
     ```
   - **Cache Preservation Rule:** Once `voice.mp3` and `voice.json` are generated and pass `bun run lint <id>`, do **not** re-run `--tts` when only adjusting visuals, photos, or branding — run `bun scripts/news-batch.ts briefs/<id>.json` without `--tts` to preserve the synthesized audio track.

---

## 2. Step-by-Step Execution Pipeline

### Step 1: Extract Facts, Structure & Scrape Real Newspaper Photos

1. **Read the user's article & source URLs:**
   - Identify 4–5 core verifiable claims (`facts`) and register their provenance in `source` (combining the primary URL and all cited publishers in `publisher`).
2. **Download real high-resolution photos from all cited URLs:**
   ```bash
   python3 .claude/skills/sk-article/scripts/fetch_article_images.py \
     --id <id> \
     --url "<url_1>" \
     --url "<url_2>" \
     --url "<url_3>"
   ```
   - Note: `VnExpress` (`vnecdn.net`) requires the full signed query string (`?w=1200...&s=...`) and `Referer: https://vnexpress.net/` — `fetch_article_images.py` handles this automatically.
3. **Inspect every downloaded image with `read_file`** so you know which photo shows workers/field scenes, which shows meetings/policy, which shows production lines, and which is an official chart.

---

### Step 2: Generate Zoom-Safe Composite News Plates (`public/img/<id>/`)

Because Remotion applies `objectFit: "cover"` and a `1.0 -> 1.06` Ken Burns scale on `illustrationSrc`, composite plates **must** match the exact container aspect ratio and keep a `48px–52px` horizontal inset on badges and bottom captions so text is never clipped at the edges:

| Plate File | Used In | Exact Resolution | Safe Inset & Layout Rules |
| :--- | :--- | :--- | :--- |
| `cover-news-collage.jpg` | `cover.polaroid.src` (`800x380` inner box) | **`1600 x 760`** | Left `960px` main news photo + Right `630px` stacked top/bottom photos. `24px` badge/caption margin. Keep `cover.polaroid.caption` **≤ 56 chars** so it fits on **1 single line**. |
| `scene1-dossier-news.jpg` | Scene 1 `archive-doc` -> `chartSrc` (`height: 295`, `contain`) | **`1160 x 380`** | Left `600px` real news photo + Right `560px` 4-bar financial/metric breakdown. |
| `scene2-housing-news.jpg` | Scene 2 `compare-bars` -> `illustrationSrc` (`832x315` box) | **`1664 x 630`** | Dual side-by-side news photos (`880px` + `774px`). Use **`48px` left pad** on badges/captions so `1.06x` zoom never clips text. |
| `scene3-export-news.jpg` | Scene 3 `split-compare` -> `compareImgSrc` (`846x250` box) | **`1160 x 360`** | Left `650px` real industry photo + Right `502px` official chart or counter-photo (pad chart `y = 54..306` so top badge and bottom caption never touch chart labels). |
| `scene5-rd-news.jpg` | Scene 5 `vertical-timeline` -> `illustrationSrc` (`834x255` box) | **`1668 x 510`** | Dual side-by-side photos (`830px` + `828px`). Use **`52px` left pad** on badges/captions. Keep each timeline card's `date · title` **≤ 32 chars** (1 line) so Card 3 never touches the photo box at `top: 930`. |

---

### Step 3: Author `briefs/<id>.json` with the 6-Scene `Combo Mix Nhóm A` Formula

Map the article's narrative arc into 6 visually distinct scenes so the viewer's eye is refreshed every 10–13 seconds:

1. **Scene 1 (`hook` — `archive-doc`):**
   - **Lint rule (§1d):** First sentence **≤ 16 display words**, total hook **≤ 26 display words** (after `spelling` substitution).
   - `mediaSrc`: Real hero photo from newspaper #1.
   - `chartSrc`: `img/<id>/scene1-dossier-news.jpg`.
2. **Scene 2 (`wage-math` / `cost-compare` — `compare-bars`):**
   - `mediaSrc`: Real photo from newspaper #2.
   - `illustrationSrc`: `img/<id>/scene2-housing-news.jpg`.
   - `bars`: 2 horizontal bars comparing the core numbers (`focus: 1`).
3. **Scene 3 (`paradox` — `split-compare`):**
   - `mediaSrc`: Real industry photo from newspaper #3.
   - `compareImgSrc`: `img/<id>/scene3-export-news.jpg`.
   - `leftTitle` / `leftPoints` (`✕`) vs `rightTitle` / `rightPoints` (`✓`) explaining the core paradox.
4. **Scene 4 (`asean-shift` / `geo-context` — `globe-network` or `vietnam-map`):**
   - Use `globe-network` for international/regional supply chains (`fromLonLat`, `toLonLat`, `pins`, `statBadge`), or `vietnam-map` for domestic corridors.
5. **Scene 5 (`sme-lessons` — `vertical-timeline`):**
   - `mediaSrc`: Real industry photo.
   - `illustrationSrc`: `img/<id>/scene5-rd-news.jpg`.
   - `events`: 3 actionable takeaways (`BÀI HỌC 1..3`, third item `highlight: true`). Ensure `date + title` fits on 1 line (`≤ 32` chars).
6. **Scene 6 (`share` — `outro-follow`):**
   - `logoSrc`: `"img/brand/duong-birken-logo.jpg"`, `channelKicker`: `"KÊNH DUONGBIRKEN · GÓC NHÌN SẢN XUẤT"`, `title`: `"THEO DÕI DUONGBIRKEN"`, `subtitle`: open question from the end of the article.

**Mandatory Narration & Lint Rules in `briefs/<id>.json`:**
- Every sentence in `lines[].text` must be **≤ 45 spoken words** (split into 2 sentences per scene, ~11 sentences total for a 70–80s video).
- Write numbers in Vietnamese words in `lines[].text` (e.g. `"bốn mươi mốt nghìn"`, `"hai mươi chín tỷ đô la"`) and map them to compact digits in `"spelling"` (`"41.000"`, `"29 tỷ USD"`) so TTS reads naturally while on-screen captions stay crisp.
- Map foreign brand/company names in `"pronounce"` (e.g. `"PouYuen": "Pao Duyên"`, `"Nike": "Nai kỳ"`).

---

### Step 4: Scaffold, Synthesize TTS, Inspect Stills & Render Upload MP4

Run the pipeline in order:

```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$PATH"

# 1. Scaffold video, register facts, and synthesize VieNeu-TTS (Exim voice)
bun scripts/news-batch.ts briefs/<id>.json --tts

# 2. Validate facts, narration lint, and TypeScript boundaries
bun run facts
bun run lint <id>
bun run check

# 3. Render Cover + 1 still per scene and OPEN EVERY PNG with read_file
bun run cover <id>
for f in 90 330 800 1320 1700 2100; do
  bun run still <id> --frame=$f
done
```

> **CRITICAL CHECK:** Always open `out/<id>/<id>-cover.png` and all 6 `still-<N>.png` files with `read_file` before rendering the full MP4. Check that:
> - Top-left `duongbirken` badge (`top: 174`) does not touch `EditorialKicker` (`top: 250..265`).
> - No badge or bottom caption inside `cover-news-collage.jpg`, `scene2-housing-news.jpg`, or `scene5-rd-news.jpg` is clipped at the left/right border.
> - Card 3 in `vertical-timeline` has a clean gap above `scene5-rd-news.jpg` (`top: 930`).

Once all stills are verified clean:

```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$PATH"
bun run render <id>
bun run normalize <id>
bun run encode <id>
```

---

## 3. Dependencies & Related Skills

- `sk-pipeline`: Overall shorts-kit rules and SOUL.md order.
- `sk-facts`: Fact ledger schema (`docs/facts/facts.json` and `sources.json`).
- `sk-narration`: TTS pronunciation (`pronounce`), caption display (`spelling`), and `thresholds.json` lint checks.
- `sk-scene` / `sk-render` / `sk-handoff`: Safe zones (`SAFE_TOP = 212`, `COVER_BAND = 263..1657`), loudness (`-13 LUFS`), and hand-off files in `out/<id>/`.
