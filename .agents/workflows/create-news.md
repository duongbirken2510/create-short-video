---
description: Sản xuất Video Tin Tức & Phân Tích Chuyên Sâu từ Bài Viết + Nguồn Báo Chí (sk-article / Combo Mix Nhóm A)
---

# MASTER WORKFLOW: `/create-news` & Skill `sk-article` (Tạo Video từ Bài Viết + Nguồn Báo Chí)

## 1. Mục đích
Chuyển thể trọn vẹn **một bài viết phân tích sẵn có (Facebook post, bài nhận định chuyên gia, bài báo) kèm danh sách link nguồn báo chí (`bài viết + nguồn`)** thành video dọc `9:16` (`1080x1920`) và ảnh bìa (`Cover`) theo công thức **Combo Mix Nhóm A**, tích hợp:
- **Ảnh thật từ báo chí** (tự động tải từ *VnExpress*, *CafeF*, *Tuổi Trẻ*, *The Investor*...) trên cả Header chuyển động Ken Burns lẫn các thẻ bằng chứng trong từng cảnh và khung Polaroid trên ảnh bìa.
- **Nhận diện thương hiệu kênh `duongbirken` ở góc trái** (`public/img/brand/duong-birken-logo.jpg` + `duongbirken` tại `position: "top-left"` trên tất cả các cảnh, trên ảnh bìa, và vòng tròn lớn ở màn hình kết `outro-follow`).
- **Ảnh bìa mặc định (`Cover` Style `C4: "hero-bleed"`):** Khung ảnh báo chí thực tế ở nửa trên kèm pill số liệu màu vàng (`#FFC83D`), giao thoa với thẻ tiêu đề nền đen viền đỏ (`#141414` + `#D94126`) chữ trắng – vàng kim (`"style": "hero-bleed"`). Có thể đổi sang `C1..C5` nếu sếp yêu cầu.
- **Giọng đọc `Exim` clone (`public/voices/exim-ref.wav`)** qua `VieNeu-TTS`, chuẩn hóa âm lượng `-13.2 LUFS`.

> Chi tiết kỹ thuật đầy đủ nằm tại skill: [`.claude/skills/sk-article/SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-article/SKILL.md)

---

## 2. Quy trình 4 Bước Thực Thi Tự Động

### Bước 1: Tải Ảnh Gốc Độ Phân Giải Cao từ Các Link Báo Nguồn
Chạy script tải ảnh tự động (hỗ trợ cả URL có chữ ký chống hotlink của *VnExpress* `vnecdn.net`, *CafeF*, *Tuổi Trẻ*, *The Investor*...):
```bash
python3 .claude/skills/sk-article/scripts/fetch_article_images.py \
  --id <video-id> \
  --url "<link_bao_1>" \
  --url "<link_bao_2>" \
  --url "<link_bao_3>"
```
Mở từng ảnh tải về trong `public/img/<video-id>/` bằng `read_file` để chọn đúng ảnh hiện trường, ảnh họp chính sách, ảnh dây chuyền sản xuất và biểu đồ gốc.

### Bước 2: Tạo 5 Tấm Ảnh Ghép Bằng Chứng Chuẩn Tỷ Lệ Khung Hình (Chống Cắt Chữ Khi Zoom)
Ghép ảnh báo thực tế vào 5 tấm plate đúng tỷ lệ khung chứa của Remotion (chừa lề an toàn `48px–52px` hai bên để hiệu ứng zoom `1.06x` không bao giờ cắt mất chữ):
1. `cover-news-collage.jpg` (`1600x760` cho khung Polaroid `800x380` trên Ảnh bìa; chú thích Polaroid `<= 56` ký tự để nằm gọn 1 dòng).
2. `scene1-dossier-news.jpg` (`1160x380` cho `archive-doc` `chartSrc`: trái 52% ảnh báo thực tế + phải 48% biểu đồ 4 thanh số liệu).
3. `scene2-housing-news.jpg` (`1664x630` cho `compare-bars` `illustrationSrc`: ghép đôi 2 ảnh báo thực tế bên dưới biểu đồ cột ngang).
4. `scene3-export-news.jpg` (`1160x360` cho `split-compare` `compareImgSrc`: trái ảnh dây chuyền sản xuất + phải biểu đồ/ảnh đối chứng).
5. `scene5-rd-news.jpg` (`1668x510` cho `vertical-timeline` `illustrationSrc`: ghép đôi 2 ảnh thực tế bên dưới 3 thẻ bài học; tiêu đề mỗi thẻ `date · title` `<= 32` ký tự trên 1 dòng để không chạm khung ảnh ở `top: 930`).

### Bước 3: Khởi Tạo `briefs/<video-id>.json` Theo Công Thức 6 Cảnh `Combo Mix Nhóm A`
- **Nhận diện kênh góc trái (`channelBadge`):**
  ```json
  "channelBadge": {
    "logoSrc": "img/brand/duong-birken-logo.jpg",
    "handle": "duongbirken",
    "hashtag": "#dagiay",
    "position": "top-left"
  }
  ```
- **Giọng đọc (`voice`):** `{"engine": "vieneu", "voice": "public/voices/exim-ref.wav", "tempo": 1}`
- **6 Cảnh `Combo Mix Nhóm A`:**
  1. `hook` (`archive-doc`): Câu 1 `<= 16` từ hiển thị, tổng hook `<= 26` từ hiển thị (§1d).
  2. `wage-math` / `cost-compare` (`compare-bars` + `illustrationSrc`).
  3. `paradox` (`split-compare` + `compareImgSrc`).
  4. `asean-shift` / `geo-context` (`globe-network` 3D hoặc `vietnam-map`).
  5. `sme-lessons` (`vertical-timeline` + `illustrationSrc`).
  6. `share` (`outro-follow`): `logoSrc: "img/brand/duong-birken-logo.jpg"`, `title: "THEO DÕI DUONGBIRKEN"`, giữ câu hỏi thảo luận mở ở cuối bài viết của sếp trong `subtitle`.

### Bước 4: Chạy Pipeline Sản Xuất, Kiểm Tra Stills & Xuất File Upload MP4
```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$PATH"
bun scripts/news-batch.ts briefs/<video-id>.json --tts
bun run cover <video-id>
for f in 90 330 800 1320 1700 2100; do
  bun run still <video-id> --frame=$f
done
```
- **Bắt buộc:** Mở `out/<video-id>/<video-id>-cover.png` và cả 6 file `still-<N>.png` bằng `read_file` để kiểm tra thị giác trước khi xuất MP4.
- Xuất bản hoàn chỉnh:
```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$PATH"
bun run render <video-id>
bun run normalize <video-id>
bun run encode <video-id>
bun run lint <video-id>
bun run facts
bun run check
```
