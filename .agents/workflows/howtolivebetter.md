---
description: Sản xuất Video Series Cẩm nang Sống Đáng Giá (#howtolivebetter · 001..785) với giọng nam Exim & Tranh Minh Họa Editorial (sk-howtolivebetter)
---

# MASTER WORKFLOW: `/howtolivebetter` & Skill `sk-howtolivebetter` (Series *Cẩm nang Sống Đáng Giá* `001`..`785`)

## 1. Mục đích
Chuyển thể từng mục trong 785 mục của cuốn sách điện tử ***Cẩm nang Sống Đáng Giá (How To Live Better — Bản Việt Nam)*** (`https://duongbirken.deta.vn/cam-nang`) thành video dọc `9:16` (`1080x1920`, `60–75s`) và ảnh bìa (`Cover`) đồng bộ nhận diện kênh TikTok `@duongbirken` & YouTube Shorts `#howtolivebetter`:
- **Quy tắc đặt tên Cách 1 (`§13`):** Đánh số thứ tự 3 chữ số ở đầu (`001-cam-nang-<slug>` đến `785-cam-nang-<slug>`).
- **Công thức Hook Phương án A (`§1d`):** Câu 1 (`7–12` từ) đọc thẳng lời khuyên hành động từ tựa đề mục sách; Câu 2 (`10–14` từ) mở đầu bằng *"Nhưng..."* / *"Vì..."* nêu điểm mù, nghịch lý hoặc con số thực chứng (tổng `hook` `≤ 26` từ hiển thị, `≤ 6.0s`).
- **An toàn phân phối FYP & OCR (`§1c` — Mức 3):** `0` từ khóa nhạy cảm (`fypSuppressedWords`) trên cả 4 bề mặt (Ảnh bìa, Chữ trên khung hình, Giọng đọc/Phụ đề, `caption.txt`).
- **Giọng đọc cố định (`§4`):** Giọng nam BTV bản tin **`Exim`** (`{"engine": "vieneu", "voice": "Exim", "tempo": 1}`), đã đăng ký sẵn trong `public/voices/voices_v3_turbo.json`.
- **Tranh minh họa Editorial (`§5`, `§10`):** Bộ 3–4 tranh vector phẳng 16:9 (`public/img/<NNN-id>/*.jpg`, nền giấy kem `#F4EFE2`, đỏ gạch `#D94126`, xanh cổ vịt `#1E5B53`, nét mực `#141414`, **không chứa chữ trong ảnh**) gắn trên cả **Ảnh bìa (`EditorialPolaroid` tại `top = 950`)** lẫn **3–5 cảnh trong video** (`illustrationSrc`, `chartSrc`, `compareImgSrc`).

> Chi tiết kỹ thuật đầy đủ nằm tại skill: [`.claude/skills/sk-howtolivebetter/SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-howtolivebetter/SKILL.md)

---

## 2. Quy Trình 4 Bước Thực Thi Tự Động

### Bước 1: Trích Xuất Nội Dung Mục `#NNN` & Xác Thực Sổ Cái (`docs/facts/`)
1. Đọc nội dung mục `#NNN` từ `https://duongbirken.deta.vn/cam-nang` (hoặc chạy script trợ giúp):
   ```bash
   uv run .claude/skills/sk-howtolivebetter/scripts/fetch_cam_nang_entry.py \
     --entry <N> \
     --output /tmp/cam-nang-<NNN>.json
   ```
2. Ghi nhận nguồn sách + các nghiên cứu/văn bản pháp luật dẫn chiếu vào `docs/facts/sources.json` và 4–6 mệnh đề `verified` vào `docs/facts/facts.json` (kể cả lưu ý về mức độ bằng chứng / phạm vi dữ liệu).

### Bước 2: Vẽ Bộ 3–4 Tranh Minh Họa Vector Editorial 16:9 (`image-generator`)
Gọi subagent `image-generator` tạo 3–4 tranh minh họa 16:9 trên nền kem `#F4EFE2`, viền mực đen `#141414`, **tuyệt đối không có chữ/số trong ảnh**, lưu vào `public/img/<NNN-id>/` và đăng ký nguồn trong `docs/facts/sources.json`:
1. `hook-*.jpg`: Dùng cho khung `EditorialPolaroid` trên Ảnh bìa (`top = 950`) và Cảnh 1 (`hook` `kinetic-type` `illustrationSrc`).
2. `*-compare.jpg`: Dùng cho cảnh `split-compare` (`compareImgSrc`).
3. `*-dossier.jpg`: Dùng cho cảnh `archive-doc` (`chartSrc`).
4. `*-safe.jpg` (hoặc tái sử dụng ảnh 3): Dùng cho cảnh `archive-doc` thứ hai hoặc `payoff` (`strike-replace` `illustrationSrc`).

### Bước 3: Khởi Tạo `briefs/<NNN-id>.json`, Tổng Hợp Giọng `Exim` & Storyboard
1. Soạn `briefs/<NNN-id>.json` với:
   - `"id": "<NNN>-cam-nang-<slug>"`
   - `"voice": {"engine": "vieneu", "voice": "Exim", "tempo": 1}`
   - `"channelBadge": {"logoSrc": "img/brand/duong-birken-logo.jpg", "handle": "@duongbirken", "hashtag": "#howtolivebetter"}`
   - `"cover"`: Hỗ trợ chọn 1 trong 4 mẫu `EditorialCoverStyle` phù hợp với nội dung tập (`"polaroid"` [C1 — mặc định cho hướng dẫn thao tác], `"split-vs"` [C2 — đối đầu Sai lầm vs Chuẩn sống đáng giá], `"dossier-stamp"` [C3 — hồ sơ kiểm chứng & dấu mộc đỏ], hoặc `"stat-spotlight"` [C5 — vòng tròn số liệu & 3 quy tắc vàng]).
   - `"scenes"`: 6–7 cảnh (`hook` `kinetic-type` với `slamWord` `≤ 8` ký tự; 3–4 cảnh thân bài kết hợp `archive-doc`, `split-compare`, `vertical-timeline` dùng `ev.stat`, `unit-grid`, `progress-ring`, `big-stat`; cảnh `payoff` `strike-replace`; cảnh `share` `outro-follow`).
2. Chạy lệnh tạo thư mục và tổng hợp giọng đọc `Exim`:
   ```bash
   export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
   bun scripts/news-batch.ts briefs/<NNN-id>.json --tts
   bun run storyboard <NNN-id> --init
   ```
   *(Lưu ý: Nếu chỉ chỉnh sửa hình ảnh/bố cục của tập đã có sẵn giọng `Exim`, chạy `bun scripts/news-batch.ts briefs/<NNN-id>.json` không kèm `--tts` để giữ nguyên file âm thanh).*

### Bước 4: Kiểm Tra Ảnh Bìa + Stills, Render, Chuẩn Hóa Âm Lượng & Encode
1. Xuất ảnh bìa và các khung hình tĩnh để kiểm tra bằng `read_file`:
   ```bash
   export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
   bun run cover <NNN-id>
   for f in 60 360 700 1100 1600; do
     bun run still <NNN-id> --frame=$f
   done
   ```
2. **Bắt buộc:** Mở `out/<NNN-id>/<NNN-id>-cover.png` và tất cả file `still-<N>.png` bằng `read_file` để xác nhận chữ không bị cắt, tranh minh họa hiển thị trọn vẹn và nằm gọn trong vùng an toàn.
3. Xóa các file `still-*.png` tạm và xuất bản video hoàn chỉnh:
   ```bash
   export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
   rm -f out/<NNN-id>/still-*.png
   bun run render <NNN-id>
   bun run normalize <NNN-id>
   bun run encode <NNN-id>
   bun run lint <NNN-id>
   bun run facts
   bun run check
   ```

