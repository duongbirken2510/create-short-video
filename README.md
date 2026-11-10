<p align="center">
  <img src="docs/assets/logo.png" alt="create-short-video logo" width="120">
</p>

<h1 align="center">🎬 create-short-video — Hệ Thống Sản Xuất Video Ngắn, Bản Tin Dữ Liệu & Cẩm Nang Sống Đáng Giá (A–Z)</h1>

<p align="center">
  <a href="https://github.com/duongbirken2510/create-short-video/releases/tag/v2.0.0"><img src="https://img.shields.io/badge/Release-v2.0.0%20(18%20Sample%20MP4s)-brightgreen" alt="Release v2.0.0"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Remotion-4.0.540-blue" alt="Remotion 4">
  <img src="https://img.shields.io/badge/Voice-VieNeu--TTS%20(Exim%20Clone)-orange" alt="VieNeu-TTS">
  <img src="https://img.shields.io/badge/Audio--Spec--13%20LUFS%20EBU%20R128-success" alt="-13 LUFS">
</p>

![create-short-video: narrated shorts and product promos, vertical or landscape, made with your coding agent](docs/assets/cover.webp)

**`create-short-video`** là dây chuyền sản xuất video dọc `9:16` (`1080×1920`, TikTok / YouTube Shorts / Facebook Reels) và video quảng cáo `16:9` / `9:16` tự động hóa đầu-cuối bằng Coding Agent và **[Remotion](https://www.remotion.dev)**. Hệ thống được phát triển trên nhân **`shorts-kit v2.0.0`**, mở rộng chuyên sâu cho hệ sinh thái nội dung **`@duongbirken`** với:

- **2 Master Workflows tự động hóa trọn gói:**
  1. **`/create-news` (`sk-article`)**: Chuyển thể **Bài viết phân tích + Danh sách link nguồn báo chí** (*VnExpress*, *CafeF*, *Tuổi Trẻ*, *The Investor*...) thành video bản tin **Combo Mix Nhóm A** kèm ảnh báo chí thật và **Ảnh bìa mặc định `C4: "hero-bleed"`**.
  2. **`/howtolivebetter` (`sk-howtolivebetter`)**: Chuyển thể 785 mục trong Ebook ***Cẩm nang Sống Đáng Giá (`#howtolivebetter`)*** (`https://duongbirken.deta.vn/cam-nang`) thành chuỗi video kiến thức đánh số `001`..`785`, vẽ **3–4 tranh minh họa vector Editorial 16:9**, đọc bằng giọng nam BTV **`Exim`**, và tùy chọn linh hoạt **4 mẫu Ảnh bìa (`C1`, `C2`, `C3`, `C5`)**.
- **Bộ 14 Mẫu Cảnh Báo Chí & Dữ Liệu (`EditorialSceneSpec`)** trong [`src/shared/editorial/EditorialNews.tsx`](src/shared/editorial/EditorialNews.tsx) cùng **160+ Thẻ chuyển động (`docs/shots/`)**, bản đồ vệ tinh, bản đồ địa lý Việt Nam (đầy đủ Hoàng Sa & Trường Sa) và Quả địa cầu 3D NASA.
- **Bộ 5 Style Ảnh Bìa (`EditorialCoverCard`: `C1` – `C5`)** thiết kế chuẩn vùng an toàn `COVER_BAND = 263..1657` (`y ≤ 1420`, chống tràn lề trên lưới hồ sơ `1:1.29` và không bao giờ bị che bởi biểu tượng đếm lượt xem TikTok).
- **Hệ thống Kiểm chứng Dữ kiện (`docs/facts/`) & Linter chống bóp tương tác FYP/OCR (`bun run lint`)**: Không một câu thoại nào được viết trước khi có dữ kiện `verified` trong sổ cái; chặn tự động `100%` từ khóa nhạy cảm (`fypSuppressedWords`) trên cả 4 bề mặt (Ảnh bìa, Chữ trên khung hình, Giọng đọc/Phụ đề, Caption).

---

## 📑 Mục Lục Nhanh

1. [Kiến Trúc Tổng Thể & Sơ Đồ Luồng Sản Xuất](#-1-kiến-trúc-tổng-thể--sơ-đồ-luồng-sản-xuất)
2. [Hệ Thống 2 Master Workflows Chủ Lực (`/create-news` & `/howtolivebetter`)](#-2-hệ-thống-2-master-workflows-chủ-lực-create-news--howtolivebetter)
3. [Hệ Thống 12 Agent Skills (`sk-*`) & 4 Global Skills](#-3-hệ-thống-12-agent-skills-sk---4-global-skills)
4. [Bộ 5 Style Ảnh Bìa (`EditorialCoverStyle`: `C1` – `C5`)](#-4-bộ-5-style-ảnh-bìa-editorialcoverstyle-c1--c5)
5. [Tất Cả Các Style Trình Bày Video (Nhóm A, Nhóm B, Y Khoa & Bản Mix)](#-5-tất-cả-các-style-trình-bày-video-nhóm-a-nhóm-b-y-khoa--bản-mix)
6. [Thư Viện 19 Video Mẫu Thực Tế (`Sample Videos Showcase`)](#-6-thư-viện-19-video-mẫu-thực-tế-sample-videos-showcase)
7. [Chi Tiết 14 Mẫu Cảnh Đồ Họa (`EditorialSceneSpec`)](#-7-chi-tiết-14-mẫu-cảnh-đồ-họa-editorialscenespec)
8. [3 Bảng Màu Chủ Đạo & Quy Chuẩn Tranh Minh Họa Vector 16:9](#-8-3-bảng-màu-chủ-đạo--quy-chuẩn-tranh-minh-họa-vector-169)
9. [Hệ Thống Giọng Đọc Clone Tiếng Việt (`VieNeu-TTS`) & Đồng Bộ Phụ Đề](#-9-hệ-thống-giọng-đọc-clone-tiếng-việt-vieneu-tts--đồng-bộ-phụ-đề)
10. [Quy Tắc Vàng Thuật Toán FYP/OCR & Razor Hook 3 Giây](#-10-quy-tắc-vàng-thuật-toán-fypocr--razor-hook-3-giây)
11. [Hậu Kỳ Âm Thanh (`-13 LUFS`) & Ý Nghĩa 3 File `.MP4`](#-11-hậu-kỳ-âm-thanh--13-lufs--ý-nghĩa-3-file-mp4)
12. [Cài Đặt, Bảng Lệnh CLI & Cấu Trúc Thư Mục](#-12-cài-đặt-bảng-lệnh-cli--cấu-trúc-thư-mục)

---

## 🏗️ 1. Kiến Trúc Tổng Thể & Sơ Đồ Luồng Sản Xuất

```mermaid
flowchart TD
  subgraph INPUT["1. ĐẦU VÀO (INPUT)"]
    A1["Bài viết + Link báo nguồn\n(VnExpress, CafeF, Tuổi Trẻ...)"]
    A2["Mục sách #001..#785\nCẩm nang Sống Đáng Giá\n(duongbirken.deta.vn/cam-nang)"]
    A3["Ý tưởng độc lập / File quay sẵn\n hoặc TVC Sản phẩm"]
  end

  subgraph WORKFLOW["2. ĐIỀU PHỐI WORKFLOW & SKILL"]
    W1["/create-news\n(Skill: sk-article)"]
    W2["/howtolivebetter\n(Skill: sk-howtolivebetter)"]
    W3["sk-pipeline / sk-promo"]
  end

  subgraph ASSETS["3. SỔ CÁI SỰ THẬT & HÌNH ẢNH MINH HỌA"]
    F1["Sổ cái Kiểm chứng\ndocs/facts/facts.json & sources.json"]
    M1["Tải ảnh báo gốc + Ghép 5 tấm Plate\n(fetch_article_images.py)"]
    M2["Vẽ 3-4 Tranh Vector Editorial 16:9\nKhông chứa chữ (image-generator)"]
  end

  subgraph ENGINE["4. TỔNG HỢP GIỌNG ĐỌC & DỰNG CẢNH REMOTION"]
    T1["VieNeu-TTS (Giọng nam Exim)\n+ Căn khớp từ (voice.json)"]
    L1["Kiểm duyệt tự động (bun run lint)\n0 từ cấm FYP/OCR · Hook ≤ 26 từ"]
    S1["14 Mẫu Cảnh EditorialNews.tsx\n+ 5 Mẫu Ảnh Bìa EditorialCoverCard"]
    V1["Kiểm tra Khung hình tĩnh\n(bun run cover & bun run still)"]
  end

  subgraph OUTPUT["5. HẬU KỲ ÂM THANH & BÀN GIAO (out/<id>/)"]
    O1["Render gốc (<id>.mp4)"]
    O2["Chuẩn hóa EBU R128 -13 LUFS\n(<id>-loud.mp4)"]
    O3["Encode H.264 yuv420p BT.709 +faststart\n(<id>-upload.mp4 + <id>-cover.png)"]
  end

  A1 --> W1
  A2 --> W2
  A3 --> W3
  W1 --> F1 & M1
  W2 --> F1 & M2
  W3 --> F1
  F1 & M1 & M2 --> T1 --> L1 --> S1 --> V1 --> O1 --> O2 --> O3
```

### Ba nguyên tắc bất di bất dịch (`SOUL.md`)
1. **Dữ kiện trước lời văn (`Facts before words — §9`):** Không một câu kịch bản nào được phép viết ra trước khi thông tin đó có bản ghi `"status": "verified"` trong [`docs/facts/facts.json`](docs/facts/facts.json) và nguồn gốc trong [`docs/facts/sources.json`](docs/facts/sources.json).
2. **Ngôn ngữ thị giác trước kịch bản (`Visual language before script — §5`):** Chốt cách minh họa từng luận điểm (ảnh báo thật, tranh vector Editorial, biểu đồ hay bản đồ 3D) và kiểm tra bản quyền trước khi viết lời bình.
3. **Mở xem trực tiếp từng ảnh tĩnh trước khi xuất video (`Open and look — §7`):** Luôn xuất ảnh bìa (`bun run cover`) và ảnh tĩnh từng cảnh (`bun run still`) rồi mở kiểm tra trực tiếp để đảm bảo không có chữ đè nhau hay tràn khỏi vùng an toàn.

---

## 🚀 2. Hệ Thống 2 Master Workflows Chủ Lực (`/create-news` & `/howtolivebetter`)

Bạn có thể gọi trực tiếp trên khung Chat của Coding Agent mà không cần gõ lệnh Terminal thủ công:

| Tiêu chí | Workflow 1: **`/create-news`** *(Tin tức & Phân tích)* | Workflow 2: **`/howtolivebetter`** *(Cẩm nang Sống Đáng Giá)* |
| :--- | :--- | :--- |
| **File định nghĩa** | [`.agents/workflows/create-news.md`](.agents/workflows/create-news.md) | [`.agents/workflows/howtolivebetter.md`](.agents/workflows/howtolivebetter.md) |
| **Skill điều phối** | [`sk-article`](.claude/skills/sk-article/SKILL.md) | [`sk-howtolivebetter`](.claude/skills/sk-howtolivebetter/SKILL.md) |
| **Script trợ giúp** | [`fetch_article_images.py`](.claude/skills/sk-article/scripts/fetch_article_images.py) | [`fetch_cam_nang_entry.py`](.claude/skills/sk-howtolivebetter/scripts/fetch_cam_nang_entry.py) |
| **Đầu vào (Input)** | Bài viết phân tích sẵn có (Facebook post, bài nhận định) + Danh sách link nguồn báo chí (*VnExpress*, *CafeF*, *Tuổi Trẻ*, *The Investor*...) | Số thứ tự mục sách (`#001`..`#785`) từ trang Ebook `https://duongbirken.deta.vn/cam-nang` |
| **Quy tắc đặt tên ID** | `<chu-de-slug>` *(VD: `pouyuen-xay-nha-tro`)* | **`<NNN>-cam-nang-<slug>`** *(3 chữ số `001`..`785`, VD: `004-cam-nang-an-toan-bep-gas`)* |
| **Giọng đọc cố định** | Giọng nam BTV **`Exim`** (`public/voices/exim-ref.wav`, `tempo: 1`) | Giọng nam BTV **`Exim`** (`"voice": "Exim"`, `tempo: 1`) |
| **Nguồn hình ảnh** | Tự động cào **ảnh phóng sự & biểu đồ thật** từ các link báo nguồn + đóng khung **5 tấm bằng chứng chống cắt chữ khi zoom** (`cover-news-collage.jpg`, `scene1..5-*.jpg`) | Tự động vẽ **3–4 tranh minh họa Vector Editorial 16:9** (`#F4EFE2` kem, `#D94126` đỏ gạch, `#1E5B53` xanh cổ vịt, nét mực `#141414`, **0 chữ trong ảnh**) |
| **Style Ảnh Bìa (`Cover`)** | **Mặc định: `C4: "hero-bleed"`** *(Ảnh báo thực tế nửa trên + Pill số liệu vàng + Thẻ tin nóng nền đen chữ trắng/vàng)* | **Tùy chọn linh hoạt / xoay vòng:** **`C1: "polaroid"`**, **`C2: "split-vs"`**, **`C3: "dossier-stamp"`**, hoặc **`C5: "stat-spotlight"`** |
| **Cấu trúc Cảnh (`scenes`)** | **6 Cảnh `Combo Mix Nhóm A`**: `archive-doc` → `compare-bars` → `split-compare` → `globe-network`/`vietnam-map` → `vertical-timeline` → `outro-follow` | **6–7 Cảnh Đa Dạng**: `kinetic-type` (Hook Phương án A) → `archive-doc` → `split-compare` → `vertical-timeline` / `unit-grid` / `big-stat` → `strike-replace` (Payoff) → `outro-follow` |
| **Nhận diện thương hiệu** | Logo `@duongbirken` góc trên trái (`position: "top-left"`, `top: 174`) + hashtag theo chủ đề (`#dagiay`, `#xuatnhapkhau`...) | Logo `@duongbirken` + hashtag cố định **`#howtolivebetter`** |

### 💬 Mẫu câu giao việc nhanh trên khung Chat

```text
# 1. Tạo video bản tin phân tích từ bài viết + link báo nguồn (Mặc định Cover C4 Hero-Bleed):
"@[/create-news] Làm cho anh video từ bài viết này kèm các link báo nguồn bên dưới: [Dán bài viết + link VnExpress/CafeF...]"

# 2. Tạo tập mới trong Series Cẩm nang Sống Đáng Giá (Có thể chỉ định style ảnh bìa C1/C2/C3/C5):
"@[/howtolivebetter] Làm cho anh video mục số 5 của Cẩm nang Sống Đáng Giá, ảnh bìa dùng style C2 (split-vs) nhé!"

# 3. Tạo hàng loạt nhiều tập Cẩm nang Sống Đáng Giá:
"@[/howtolivebetter] Chạy tiếp cho anh từ mục 5 đến mục 8 của Cẩm nang Sống Đáng Giá, xoay vòng các style ảnh bìa C1, C2, C3, C5 nhé!"
```

---

## 🧠 3. Hệ Thống 12 Agent Skills (`sk-*`) & 4 Global Skills

Toàn bộ 12 skill sản xuất video nằm trong [`.claude/skills/`](.claude/skills) (đồng bộ qua symlink tại [`.agents/skills/`](.agents/skills)):

| STT | Tên Skill | Đường dẫn `SKILL.md` | Mục `SOUL.md` | Nhiệm vụ chuyên trách & Khi nào sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **`sk-article`** | [`.claude/skills/sk-article/SKILL.md`](.claude/skills/sk-article/SKILL.md) | `§1d, §4, §5, §7, §10` | Chuyển thể **Bài viết + Nguồn báo chí** thành video **Combo Mix Nhóm A** 6 cảnh, tự động tải ảnh báo thật, tạo 5 tấm ghép chống cắt chữ khi zoom, gắn logo `duongbirken` góc trên trái và xuất Ảnh bìa mặc định **`C4: "hero-bleed"`**. |
| **2** | **`sk-howtolivebetter`** | [`.claude/skills/sk-howtolivebetter/SKILL.md`](.claude/skills/sk-howtolivebetter/SKILL.md) | `§1c, §1d, §4, §5, §10, §13` | Sản xuất chuỗi 785 tập ***Cẩm nang Sống Đáng Giá (`#howtolivebetter`)***: đặt tên 3 chữ số (`NNN-cam-nang-<slug>`), Hook 2 nhịp Phương án A, giọng nam `Exim`, vẽ 3–4 tranh minh họa vector Editorial 16:9, hỗ trợ chọn Ảnh bìa **`C1`, `C2`, `C3`, `C5`**. |
| **3** | **`sk-pipeline`** | [`.claude/skills/sk-pipeline/SKILL.md`](.claude/skills/sk-pipeline/SKILL.md) | Toàn bộ `§1`..`§13` | Nhạc trưởng điều phối 14 bước chuẩn của `shorts-kit` khi làm một video kiến thức độc lập từ ý tưởng mới hoặc dựng từ file quay/ghi âm có sẵn (`bun run from <file>`). |
| **4** | **`sk-promo`** | [`.claude/skills/sk-promo/SKILL.md`](.claude/skills/sk-promo/SKILL.md) | [`docs/promo/`](docs/promo/README.md) | Sản xuất TVC Quảng cáo, Video giới thiệu sản phẩm thương mại hoặc Launch Film (`9:16` hoặc `16:9`), đo nhịp nhạc tự động (`bun run beats`), dựng UI thật hoặc thẻ `product-showcase`. |
| **5** | **`sk-brief`** | [`.claude/skills/sk-brief/SKILL.md`](.claude/skills/sk-brief/SKILL.md) | `§1, §2, §5` | Chốt ý tưởng cốt lõi trong 1 câu, chọn cấu trúc kể chuyện (`Flow A..T` trong `docs/flows/`), chọn ngôn ngữ hình ảnh và tạo đề cương `briefs/<id>.md`. |
| **6** | **`sk-facts`** | [`.claude/skills/sk-facts/SKILL.md`](.claude/skills/sk-facts/SKILL.md) | `§9` ([`07-facts.md`](docs/soul/07-facts.md)) | Tra cứu nguồn gốc dữ liệu, xác thực con số, kiểm tra bản quyền hình ảnh và ghi vào sổ cái [`docs/facts/facts.json`](docs/facts/facts.json) & [`sources.json`](docs/facts/sources.json). |
| **7** | **`sk-narration`** | [`.claude/skills/sk-narration/SKILL.md`](.claude/skills/sk-narration/SKILL.md) | `§1c, §1d, §3, §4` | Viết lời bình trong `narration.json`, chuyển số thành chữ cho TTS đọc chuẩn, ánh xạ lại thành số gọn trên phụ đề qua `spelling`, phiên âm tên riêng qua `pronounce`, chạy `bun run tts` và `bun run lint`. |
| **8** | **`sk-style`** | [`.claude/skills/sk-style/SKILL.md`](.claude/skills/sk-style/SKILL.md) | `§3b, §3c, §3d` | Biên tập và chuốt sắc câu văn nói: cắt câu dài quá 45 từ, xóa từ đệm sáo rỗng, đặt chủ ngữ lên đầu mỗi cảnh và duy trì lực căng (*narrative tension*). |
| **9** | **`sk-scene`** | [`.claude/skills/sk-scene/SKILL.md`](.claude/skills/sk-scene/SKILL.md) | `§5, §6, §7, §12` | Lập trình cảnh Remotion trong `src/videos/<id>/`, đảm bảo 100% chữ nằm trong vùng an toàn (`SafeZones`), xuất ảnh tĩnh `bun run still` và kiểm tra bằng mắt. |
| **10** | **`sk-render`** | [`.claude/skills/sk-render/SKILL.md`](.claude/skills/sk-render/SKILL.md) | `§8, §11` | Kết xuất video (`render`), chuẩn hóa âm lượng EBU R128 `-13 LUFS` (`normalize`), đóng gói H.264 `yuv420p` BT.709 `faststart` (`encode`) và hậu kiểm 11 thông số bằng `ffprobe`. |
| **11** | **`sk-handoff`** | [`.claude/skills/sk-handoff/SKILL.md`](.claude/skills/sk-handoff/SKILL.md) | `§10, §11` | Thiết kế và xuất ảnh bìa `Cover.tsx` (`<id>-cover.png`/`.jpg`), soạn `caption.txt` chuẩn SEO và `pinned-comment.txt` ghi nguồn trích dẫn trong `out/<id>/`. |
| **12** | **`sk-improve`** | [`.claude/skills/sk-improve/SKILL.md`](.claude/skills/sk-improve/SKILL.md) | `SOUL.md` & `thresholds.json` | Đúc kết bài học từ số liệu thực tế của các video đã đăng, cập nhật quy tắc kênh trong `SOUL.md`, chỉnh ngưỡng kiểm duyệt `thresholds.json` và ghi nhật ký thay đổi. |

---

## 🖼️ 4. Bộ 5 Style Ảnh Bìa (`EditorialCoverStyle`: `C1` – `C5`)

Được lập trình tập trung tại component [`EditorialCoverCard`](src/shared/editorial/EditorialNews.tsx) và tích hợp sẵn vào [`scripts/news-batch.ts`](scripts/news-batch.ts). Cả 5 style đều tuân thủ nghiêm ngặt hình học vùng an toàn:
- **Dải cắt lưới trang cá nhân TikTok (`1:1.29`):** `COVER_BAND = 263..1657` (mọi chữ và khung hình quan trọng đều bắt đầu từ `y ≥ 275`).
- **Vùng cấm góc dưới trái (`y > 1420`):** Chừa trống hoàn toàn từ `y = 1420` xuống đáy để không bao giờ bị che khuất bởi biểu tượng **`▷ Lượt xem`** màu trắng trên lưới hồ sơ TikTok.

### Bảng Trực Quan 5 Mẫu Ảnh Bìa Thực Tế (`1080×1920`)

| `C1: "polaroid"` | `C2: "split-vs"` | `C3: "dossier-stamp"` | `C4: "hero-bleed"` ⭐ *(Tin tức)* | `C5: "stat-spotlight"` |
| :---: | :---: | :---: | :---: | :---: |
| ![Cover C1 Polaroid](docs/assets/covers/cover-c1-polaroid.png) | ![Cover C2 Split VS](docs/assets/covers/cover-c2-split-vs.png) | ![Cover C3 Dossier Stamp](docs/assets/covers/cover-c3-dossier-stamp.png) | ![Cover C4 Hero Bleed](docs/assets/covers/cover-c4-hero-bleed.png) | ![Cover C5 Stat Spotlight](docs/assets/covers/cover-c5-stat-spotlight.png) |
| **Báo chí Cổ điển + Khung Polaroid nghiêng** | **Đối đầu Đúng / Sai (`VS` Medallion)** | **Hồ sơ Kiểm chứng & Dấu Mộc Đỏ** | **Ảnh Phóng sự & Thẻ Tin Nóng Đen-Vàng** | **Vòng Tròn Số Liệu & 3 Quy Tắc Vàng** |

### Chi Tiết Đặc Điểm & Khi Nào Chọn Từng Mẫu Ảnh Bìa

| Mã Style | Giá trị `cover.style` | Bố Cục Thị Giác Chi Tiết | Dòng Video Khuyên Dùng |
| :--- | :--- | :--- | :--- |
| **`C1`** | `"polaroid"` *(Mặc định cho Cẩm nang)* | • Nửa trên (`y = 281..800`): Nhãn `kicker` đen + Đại tự `headline` 2 dòng chữ đen trên nền giấy kem + Số liệu lớn `stat` đỏ gạch (`132px`) + Tem `stamp` + Huy hiệu kênh `@duongbirken` (`top = 810`).<br>• Nửa dưới (`y = 950..1412`): Khung ảnh `EditorialPolaroid` nghiêng `-1.1°` kèm chú thích 1 dòng in đậm. | • **Series `/howtolivebetter`:** Các tập hướng dẫn thao tác an toàn gia đình, mẹo thực hành trực quan (như Tập `#004` An toàn bếp gas). |
| **`C2`** | `"split-vs"` | • Đầu trang: `kicker` + `headline` 2 dòng + Huy hiệu kênh bên trái & Pill số liệu đỏ (`-69%`) bên phải.<br>• Giữa trang (`top = 682`): Khung tranh minh họa đối chiếu 2 bên + Huy hiệu tròn **`VS`** đen-vàng ở tâm (`top = 930`).<br>• Nửa dưới (`top = 995`): 2 thẻ so sánh trực diện — Trái nền hồng viền đỏ (`✕ SAI LẦM`) đối đầu Phải nền xanh nhạt viền xanh cổ vịt (`✓ CHUẨN SỐNG ĐÁNG GIÁ`). | • **Series `/howtolivebetter`:** Các tập bóc tách lầm tưởng phổ biến, phân biệt hàng giả vs hàng đạt chuẩn (như Tập `#002` Mũ thời trang 30K vs Mũ hợp quy CR). |
| **`C3`** | `"dossier-stamp"` | • Toàn bộ vùng trung tâm (`top = 281..1360`) đóng khung như một **Tờ Hồ Sơ Kiểm Chứng (`#FAF6EC`, viền đen `5px`, nghiêng `-0.5°`)**.<br>• Bên trong gồm: Thanh tiêu đề hồ sơ (`HỒ SƠ AN TOÀN · NFPA & US CDC`), Đại tự `headline`, Tranh minh họa đóng khung (`height = 310`), Câu trích dẫn chữ có chân (`Georgia serif`) bên trái và **Con dấu mộc đỏ đóng nghiêng `-6°` (`-60% RỦI RO / KIỂM CHỨNG`)** bên phải. | • **Series `/howtolivebetter` & Tin điều tra:** Các tập cảnh báo y tế, độc chất, PCCC hoặc trích dẫn nghiên cứu quốc tế / văn bản luật (như Tập `#003` Đầu báo khói & Khí CO). |
| **`C4` ⭐** | `"hero-bleed"` *(Mặc định cho `/create-news`)* | • Nửa trên (`top = 275..995`): Khung ảnh báo chí thực tế cỡ lớn (`952×720`, viền đen `5px`) phủ lớp chuyển sắc điện ảnh, góc trên trái gắn nhãn `kicker` đỏ, góc dưới phải gắn Pill số liệu màu vàng kim (`29 TỶ USD`).<br>• Nửa dưới (`top = 880..1360`): **Thẻ Tin Nóng nền đen `#141414` viền đỏ `#D94126`** đè lên đáy khung ảnh, hiển thị `stamp` đỏ, tiêu đề `headline` dòng 1 màu trắng + dòng 2 màu vàng kim `#FFC83D` cực kỳ nổi bật trên lưới hồ sơ. | • **Mặc định cho Workflow `/create-news` (`sk-article`):** Mọi video bản tin thời sự, phân tích doanh nghiệp, tài chính, chuỗi cung ứng có ảnh báo chí thực tế (như bài PouYuen xây nhà trọ). |
| **`C5`** | `"stat-spotlight"` | • Đầu trang: `kicker` + `headline` 2 dòng.<br>• Thẻ Spotlight trung tâm (`top = 562`): Bên trái là **Biểu đồ vòng tròn tiến độ SVG (`290×290`)** ôm trọn con số thống kê lớn (`-69% GIẢM CHẤN THƯƠNG ĐẦU`); bên phải là khung tranh minh họa.<br>• Ngay bên dưới trong cùng thẻ là **Hộp 3 quy tắc vàng (`✓`)** tóm tắt kiến thức & mức phạt, theo sau là `stamp` đỏ và huy hiệu kênh. | • **Series `/howtolivebetter`:** Các tập có con số phần trăm ấn tượng kết hợp checklist 3 bước hành động nhanh (như Tập `#001` Dây an toàn ghế sau hoặc Tập `#002`). |

---

## 🎨 5. Tất Cả Các Style Trình Bày Video (Nhóm A, Nhóm B, Y Khoa & Bản Mix)

Dự án sở hữu **15 Style đồ họa chuẩn** được chia làm **Nhóm A (Báo chí, Dữ liệu & Bản đồ)**, **Nhóm B (Công nghệ, UI & TVC Promo)** và **Theme Y Khoa (`MEDICAL_PALETTE`)**.

### I. Bảng Hình Ảnh Thực Tế 9 Style Tiêu Biểu Trong Video (`1080×1920`)

| `A1`: Editorial Paper | `A2`: Dark Data Charts | `A3`: Globe 3D NASA | `A4`: Vietnam & ASEAN Map | `A5`: Vertical Timeline |
| :---: | :---: | :---: | :---: | :---: |
| ![Style A1 Editorial](docs/assets/styles/style-a1-editorial.jpg) | ![Style A2 Dark Data](docs/assets/styles/style-a2-darkdata.jpg) | ![Style A3 Globe 3D](docs/assets/styles/style-a3-globe.jpg) | ![Style A4 Vietnam Map](docs/assets/styles/style-a4-map.jpg) | ![Style A5 Timeline](docs/assets/styles/style-a5-timeline.jpg) |

| `A6`: Archive Dossier | `A7`: Kinetic Typography | `A8`: Combo Mix ⭐ *(Báo thật)* | `Medical`: Product Showcase |
| :---: | :---: | :---: | :---: |
| ![Style A6 Archive](docs/assets/styles/style-a6-archive.jpg) | ![Style A7 Kinetic](docs/assets/styles/style-a7-kinetic.jpg) | ![Style A8 Combo Mix](docs/assets/styles/style-a8-combomix.jpg) | ![Style Medical Product](docs/assets/styles/style-medical-product.jpg) |

---

### II. Mô Tả Chi Tiết Nhóm A — Tin Tức Báo Chí, Cẩm Nang Đời Sống & So Sánh Quốc Gia

| Mã | Tên Style (`visual`) | Video Mẫu Đối Chiếu | Đặc Điểm Nhận Diện Trên Khung Hình | Khi Nào Nên Chọn? |
| :--- | :--- | :--- | :--- | :--- |
| **A1** | **Editorial Paper News** *(Tờ báo giấy cổ điển)* | [`tiktok-shopee-editorial`](src/videos/tiktok-shopee-editorial) · [`exim-giay-viet`](src/videos/exim-giay-viet) | Nền giấy kem ấm `#EAE3D2`, chữ đen đậm `#141414`, đại tự & con dấu màu đỏ gạch `#D94126`, khung ảnh Polaroid đính biểu đồ/tranh minh họa kèm chú thích | Phân tích kinh tế vĩ mô, xuất nhập khẩu, câu chuyện thương hiệu, cẩm nang sống (phong cách *Vox / The Economist*) |
| **A2** | **Dark Data Charts** (`chart`) *(Biểu đồ số liệu nền tối)* | [`tiktok-shopee-darkdata`](src/videos/tiktok-shopee-darkdata) | Nền xanh đen `#0B1016` có lưới tọa độ, luân chuyển 4 loại biểu đồ động: Thanh ngang (`CompareBars`), Gạch bỏ số cũ (`StrikeReplace`), Lưới chấm (`UnitGrid`), Vòng tròn tỷ trọng (`ProgressRing`) | Báo cáo tài chính, thị phần doanh nghiệp, ngân hàng, chứng khoán, CPI, lãi suất — nơi bài viết có mật độ phần trăm cao |
| **A3** | **Globe 3D** (`globe`) *(Quả địa cầu 3D xoay thực tế)* | [`tiktok-shopee-globe`](src/videos/tiktok-shopee-globe) | Quả địa cầu 3D bề mặt vệ tinh NASA Blue Marble xoay mượt mà giữa không gian sao, vẽ đường bay vòng cung phát sáng (`GlobeLine` + `GlobeTravel`) nối giữa các quốc gia và vòng tròn xung nhịp (`haloKm`) | **Số 1 cho Video So sánh Quốc gia**, xuất nhập khẩu liên lục địa (Việt Nam ↔ Mỹ / Trung Quốc / EU / ASEAN), dòng vốn FDI, địa chính trị |
| **A4** | **Satellite / Geo Map** (`satellite-map`) *(Bản đồ Địa lý Việt Nam & Đông Nam Á)* | [`tiktok-shopee-map`](src/videos/tiktok-shopee-map) | Bản đồ vector Việt Nam (hiển thị đầy đủ Quần đảo Hoàng Sa & Trường Sa) kèm các nước láng giềng (`Lào`, `Campuchia`, `Thái Lan`), tô màu vùng (`Region`), vẽ tuyến đường (`Route`) và ghim radar (`Ping` + `Pin`) | Quy hoạch hạ tầng, cao tốc Bắc - Nam, cảng biển, bất động sản vùng, logistics nội địa hoặc hành lang kinh tế Đông Dương |
| **A5** | **Vertical Timeline** (`timeline`) *(Trục thời gian dọc)* | [`tiktok-shopee-timeline`](src/videos/tiktok-shopee-timeline) | Trục thẳng đứng vẽ nối tiếp 3 cột mốc thời gian/bài học trên cùng một màn hình, mỗi mốc có thẻ thông tin chi tiết, huy hiệu số liệu bên phải và khung ảnh minh họa bên dưới | Tổng hợp diễn biến vụ việc theo giai đoạn, lộ trình áp dụng nghị định/luật mới, hoặc 3 bước xử lý tình huống khẩn cấp |
| **A6** | **Archive Plate** (`archive-plate`) *(Hồ sơ báo chí & Con dấu)* | [`tiktok-shopee-archive`](src/videos/tiktok-shopee-archive) | Đặt tờ hồ sơ (`VERIFIED RECORD`) giữa màn hình kèm ảnh biểu đồ/tranh minh họa (`chartSrc`) và câu trích dẫn nguyên văn; tự động dùng bút đỏ gạch chân (`Underline`) và đóng dấu cao su (`Stamp`) | Tin điều tra, bóc tách báo cáo chính thức, trích dẫn công văn, nghị định 168/2024/NĐ-CP, khuyến nghị y khoa WHO / CDC / NFPA |
| **A7** | **Kinetic Typography** (`text-as-image`) *(Đại tự chuyển động)* | [`tiktok-shopee-kinetic`](src/videos/tiktok-shopee-kinetic) | Biến con chữ và con số thành nhân vật chính giữa màn hình kết hợp khung tranh minh họa (`illustrationSrc`): Hộp quay số (`SlotWord`), Chữ dập chấn động (`WordSlam`), Đồng hồ cuộn số (`Odometer`) | Mở màn 3 giây đầu (`hook`), điểm tin nhanh, hoặc nhấn mạnh con số gây bất ngờ để khóa chân người lướt TikTok |
| **A8 ⭐** | **Combo Mix Nhóm A** *(Phối hợp đa Style theo từng câu thoại)* | [`pouyuen-xay-nha-tro`](src/videos/pouyuen-xay-nha-tro) · [`004-cam-nang-an-toan-bep-gas`](src/videos/004-cam-nang-an-toan-bep-gas) | **Mỗi cảnh (6–10 giây) tự động đổi sang 1 mẫu cảnh phù hợp nhất với câu thoại đó:** Cảnh 1 `archive-doc` / `kinetic-type` → Cảnh 2 `compare-bars` → Cảnh 3 `split-compare` → Cảnh 4 `globe-network` → Cảnh 5 `vertical-timeline` → Cảnh 6 `outro-follow` | **Mặc định chủ lực cho cả `/create-news` và `/howtolivebetter`**: làm mới thị giác liên tục mỗi 7–10 giây, giữ tỷ lệ xem hết video (Completion Rate) ở mức tối đa! |

### III. Mô Tả Chi Tiết Nhóm B — Công Nghệ, Phần Mềm, Review Web/App & Quảng Cáo Promo TVC

| Mã | Tên Style (`visual`) | Đặc Điểm Kỹ Thuật | Phù Hợp Với Nội Dung Nào? |
| :--- | :--- | :--- | :--- |
| **B1** | **`live-site`** *(Quay trang web thật)* | Chụp/quay trực tiếp giao diện website thật (`bun run capture`) kết hợp hiệu ứng lia máy `PageCam` 3D nghiêng góc và phóng cận cảnh nút bấm | Review website, giới thiệu nền tảng SaaS, hướng dẫn thao tác trên trang web |
| **B2** | **`ide`** *(Màn hình Code & Terminal)* | Mô phỏng cửa sổ VS Code / Cursor / Terminal đang gõ lệnh tự động kèm kết quả đầu ra | Video chia sẻ mẹo lập trình, giới thiệu công cụ AI, CLI, thư viện mã nguồn mở |
| **B3** | **`card-stack`** *(Xếp chồng thẻ UI)* | Các thẻ giao diện ứng dụng bay vào xếp lớp 3D hoặc lật thẻ theo nhịp nhạc (`sk-promo`) | Quảng cáo tính năng App, giới thiệu dịch vụ tài chính cá nhân, thương mại điện tử |
| **B4** | **`diagram`** *(Sơ đồ khối & Luồng hệ thống)* | Vẽ các nút (Node) và đường nối mũi tên mô tả quy trình hoạt động từ A → B → C | Giải thích kiến trúc hệ thống, quy trình nghiệp vụ chuỗi cung ứng, dòng tiền |
| **B5** | **`split-compare`** *(Chia đôi màn hình Đúng / Sai)* | Khung tranh minh họa phía trên (`compareImgSrc`) + 2 thẻ đối lập bên dưới (`✕ Cách sai` viền đỏ vs `✓ Cách đúng` viền xanh) | Đối chiếu sai lầm phổ biến vs giải pháp chuẩn khoa học, so sánh Trước / Sau |
| **B6** | **`3d-scene` / `iso`** *(Mô hình 3D `.glb` & Isometric)* | Tải mô hình 3D Blender (`.glb`, `bun run model`) hoặc xếp chồng các khối 3D Isometric (`isometric-pile`) xoay trong không gian | TVC ra mắt sản phẩm phần cứng, minh họa khái niệm trừu tượng bằng vật thể 3D |
| **B7** | **`talking-head` / `footage`** *(Ghép video quay thật)* | Tự động cắt khoảng lặng & từ thừa bằng Whisper (`bun run from` / `bun run ingest`), lồng hình trong hình (`PIP`) và chạy phụ đề | Vlog chuyên gia nói trực tiếp trước ống kính hoặc điểm tin hiện trường có sẵn video quay thật |

---

## 🎞️ 6. Thư Viện 19 Video Mẫu Thực Tế (`Sample Videos Showcase`)

Toàn bộ mã nguồn của **19 video mẫu** nằm trong thư mục [`src/videos/`](src/videos) và đề cương cấu hình JSON nằm trong [`briefs/`](briefs). Các file video thành phẩm (`-upload.mp4`, chuẩn âm lượng `-13 LUFS`) được đính kèm trực tiếp tại **[GitHub Releases `v2.0.0`](https://github.com/duongbirken2510/create-short-video/releases/tag/v2.0.0)**.

### Hình Ảnh Trích Xuất Từ 5 Video Chủ Lực (`pouyuen-xay-nha-tro` & `#001..#004 Cẩm nang`)

| Bản tin `pouyuen-xay-nha-tro` | Tập `#001`: Dây An Toàn | Tập `#002`: Mũ Bảo Hiểm CR | Tập `#003`: Báo Khói & Khí CO | Tập `#004`: An Toàn Bếp Gas |
| :---: | :---: | :---: | :---: | :---: |
| ![Sample PouYuen](docs/assets/samples/sample-pouyuen.jpg) | ![Sample 001](docs/assets/samples/sample-001-day-an-toan.jpg) | ![Sample 002](docs/assets/samples/sample-002-mu-bao-hiem.jpg) | ![Sample 003](docs/assets/samples/sample-003-bao-khoi-co.jpg) | ![Sample 004](docs/assets/samples/sample-004-bep-gas.jpg) |

### Bảng Tra Cứu Toàn Bộ 19 Video Mẫu Trong Dự Án

| STT | Mã Video (`id`) | Dòng Nội Dung / Workflow | Style Trình Bày & Giọng Đọc | Mã Nguồn & Brief JSON | Tải Video Thành Phẩm (`-upload.mp4`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **`pouyuen-xay-nha-tro`** | `/create-news` (`sk-article`) | **Combo Mix Nhóm A** + Ảnh báo thật *VnExpress/CafeF/Tuổi Trẻ* + Cover `C4` · Giọng `Exim` (`77.6s`) | [`src/videos/pouyuen-xay-nha-tro`](src/videos/pouyuen-xay-nha-tro) · [`brief`](briefs/pouyuen-xay-nha-tro.json) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/pouyuen-xay-nha-tro-upload.mp4) |
| **2** | **`001-cam-nang-day-an-toan`** | `/howtolivebetter` (`#001/785`) | **Combo Mix** + Số liệu NHTSA & Nghị định 168 · Giọng `Exim` (`56.9s`) | [`src/videos/001-cam-nang-day-an-toan`](src/videos/001-cam-nang-day-an-toan) · [`brief`](briefs/001-cam-nang-day-an-toan.json) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/001-cam-nang-day-an-toan-upload.mp4) |
| **3** | **`002-cam-nang-mu-bao-hiem`** | `/howtolivebetter` (`#002/785`) | **Combo Mix** + 3 Tranh Vector Editorial 16:9 (Vỏ ABS & Lõi EPS) · Giọng `Exim` (`62.2s`) | [`src/videos/002-cam-nang-mu-bao-hiem`](src/videos/002-cam-nang-mu-bao-hiem) · [`brief`](briefs/002-cam-nang-mu-bao-hiem.json) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/002-cam-nang-mu-bao-hiem-upload.mp4) |
| **4** | **`003-cam-nang-bao-khoi-khi-co`** | `/howtolivebetter` (`#003/785`) | **Combo Mix** + 3 Tranh Vector Editorial 16:9 (Báo khói NFPA & Khí CO CDC) · Giọng `Exim` (`67.8s`) | [`src/videos/003-cam-nang-bao-khoi-khi-co`](src/videos/003-cam-nang-bao-khoi-khi-co) · [`brief`](briefs/003-cam-nang-bao-khoi-khi-co.json) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/003-cam-nang-bao-khoi-khi-co-upload.mp4) |
| **5** | **`004-cam-nang-an-toan-bep-gas`** | `/howtolivebetter` (`#004/785`) | **Combo Mix** + 4 Tranh Vector Editorial 16:9 (An toàn bếp gas & NĐ 87/2018) · Giọng `Exim` (`66.2s`) | [`src/videos/004-cam-nang-an-toan-bep-gas`](src/videos/004-cam-nang-an-toan-bep-gas) · [`brief`](briefs/004-cam-nang-an-toan-bep-gas.json) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/004-cam-nang-an-toan-bep-gas-upload.mp4) |
| **6** | **`tiktok-shopee-editorial`** | Đối chiếu Style `A1` | **Editorial Paper News** (`#EAE3D2` + Polaroid) · Cuộc đua GMV Shopee vs TikTok Shop | [`src/videos/tiktok-shopee-editorial`](src/videos/tiktok-shopee-editorial) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-editorial-upload.mp4) |
| **7** | **`tiktok-shopee-darkdata`** | Đối chiếu Style `A2` | **Dark Data Charts** (`#0B1016` + 4 biểu đồ động) · Cuộc đua GMV Shopee vs TikTok Shop | [`src/videos/tiktok-shopee-darkdata`](src/videos/tiktok-shopee-darkdata) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-darkdata-upload.mp4) |
| **8** | **`tiktok-shopee-globe`** | Đối chiếu Style `A3` | **Globe 3D NASA Blue Marble** · Bay xuyên Đông Nam Á so sánh quy mô TMĐT | [`src/videos/tiktok-shopee-globe`](src/videos/tiktok-shopee-globe) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-globe-upload.mp4) |
| **9** | **`tiktok-shopee-map`** | Đối chiếu Style `A4` | **Vietnam & ASEAN Geo Map** (Hoàng Sa & Trường Sa) · Hành lang thương mại Bắc–Nam | [`src/videos/tiktok-shopee-map`](src/videos/tiktok-shopee-map) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-map-upload.mp4) |
| **10** | **`tiktok-shopee-timeline`** | Đối chiếu Style `A5` | **Vertical Timeline** · Diễn biến tốc độ tăng trưởng 8% vs 60% | [`src/videos/tiktok-shopee-timeline`](src/videos/tiktok-shopee-timeline) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-timeline-upload.mp4) |
| **11** | **`tiktok-shopee-archive`** | Đối chiếu Style `A6` | **Archive Dossier Plate** (`VERIFIED RECORD` + Dấu mộc đỏ) · Trích lục báo cáo YouNet ECI | [`src/videos/tiktok-shopee-archive`](src/videos/tiktok-shopee-archive) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-archive-upload.mp4) |
| **12** | **`tiktok-shopee-kinetic`** | Đối chiếu Style `A7` | **Kinetic Typography** (`SlotWord` + `WordSlam` + `Odometer`) · Điểm tin nhanh | [`src/videos/tiktok-shopee-kinetic`](src/videos/tiktok-shopee-kinetic) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-kinetic-upload.mp4) |
| **13** | **`tiktok-shopee-mix`** | Đối chiếu Style `A8` | **Combo Mix Nhóm A** · Phối hợp 6 style khác nhau trong cùng 1 video | [`src/videos/tiktok-shopee-mix`](src/videos/tiktok-shopee-mix) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tiktok-shopee-mix-upload.mp4) |
| **14** | **`tho-xay-70-trieu`** | Bản tin Phân tích | **Combo Mix Nhóm A** · Giải mã bài toán thu nhập 70 triệu/tháng của thợ xây lành nghề | [`src/videos/tho-xay-70-trieu`](src/videos/tho-xay-70-trieu) · [`brief`](briefs/tho-xay-70-trieu.json) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tho-xay-70-trieu-upload.mp4) |
| **15** | **`tidu-goc1-canh-bao`** | Y khoa & Sản phẩm (`MEDICAL_PALETTE`) | Góc 1: Cảnh báo biến chứng bàn chân tiểu đường & Giải pháp bảo vệ | [`src/videos/tidu-goc1-canh-bao`](src/videos/tidu-goc1-canh-bao) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tidu-goc1-canh-bao-upload.mp4) |
| **16** | **`tidu-goc2-5-buoc`** | Y khoa & Sản phẩm (`MEDICAL_PALETTE`) | Góc 2: 5 Tiêu chuẩn vàng chọn giày y khoa cho người tiểu đường | [`src/videos/tidu-goc2-5-buoc`](src/videos/tidu-goc2-5-buoc) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tidu-goc2-5-buoc-upload.mp4) |
| **17** | **`tidu-goc3-chuyen-co-lan`** | Y khoa & Sản phẩm (`MEDICAL_PALETTE`) | Góc 3: Câu chuyện thực tế — Món quà sức khỏe tặng cha mẹ | [`src/videos/tidu-goc3-chuyen-co-lan`](src/videos/tidu-goc3-chuyen-co-lan) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tidu-goc3-chuyen-co-lan-upload.mp4) |
| **18** | **`tidu-goc4-promo-ads`** | Y khoa & Sản phẩm (`MEDICAL_PALETTE`) | Góc 4: Promo TVC trưng bày sản phẩm `product-showcase` & 3 đặc quyền mua hàng | [`src/videos/tidu-goc4-promo-ads`](src/videos/tidu-goc4-promo-ads) | [🎬 Tải MP4 (Release v2.0.0)](https://github.com/duongbirken2510/create-short-video/releases/download/v2.0.0/tidu-goc4-promo-ads-upload.mp4) |
| **19** | **`exim-giay-viet`** | Bản tin Xuất nhập khẩu | **Editorial Paper News** · Giải mã nghịch lý xuất khẩu da giày Việt Nam | [`src/videos/exim-giay-viet`](src/videos/exim-giay-viet) · [`brief`](briefs/exim-giay-viet.json) | Xem trực tiếp qua `bun run preview` |

---

## 🧩 7. Chi Tiết 14 Mẫu Cảnh Đồ Họa (`EditorialSceneSpec`)

Trong mọi video thuộc `news-batch.ts`, mỗi cảnh trong mảng `"scenes"` được khai báo thông qua thuộc tính `"visualSpec"` với **14 loại `kind`** đã được lập trình sẵn tại [`src/shared/editorial/EditorialNews.tsx`](src/shared/editorial/EditorialNews.tsx):

| STT | Mã `visualSpec.kind` | Trường Hình Ảnh Hỗ Trợ | Các Tham Số Chính & Tác Dụng Hiển Thị |
| :--- | :--- | :--- | :--- |
| **1** | `"hero-headline"` | `mediaSrc` (Header 1/3 trên) | `kicker`, `headline: string[]`, `headlineTone` (`"light" \| "dark" \| "red"`), `stamp`. Mở màn bằng ảnh báo chí lớn + tiêu đề đập mắt. |
| **2** | `"big-stat"` | `mediaSrc`, `polaroid: {src, caption, source}` | `kicker`, `fromValue` → `value`, `decimals`, `prefix`, `suffix`, `subtitle`, `stamp`. Đếm số động cỡ đại (`148px`) kết hợp khung ảnh Polaroid nghiêng bên dưới. |
| **3** | `"compare-bars"` | `mediaSrc`, `illustrationSrc` (`832×315`) | `kicker`, `headline`, `bars: [{label, value, note}]`, `unit`, `focus`, `source`. Biểu đồ thanh ngang theo tỷ lệ thật kèm khung ảnh minh họa bên dưới. |
| **4** | `"strike-replace"` | `mediaSrc`, `illustrationSrc` (`832×340`) | `kicker`, `headline`, `from` (chữ/số bị gạch đỏ ngang), `to` (chữ/số mới bật sáng bên dưới), `source`. Rất mạnh cho cảnh `payoff` (bẻ gãy ngộ nhận). |
| **5** | `"unit-grid"` | `mediaSrc` | `kicker`, `headline`, `total` (tổng số biểu tượng), `count` (số lượng tô sáng), `shape: "person" \| "dot"`, `label`, `source`. Minh họa tỷ lệ phần mười / phần trăm trực quan. |
| **6** | `"progress-ring"` | `mediaSrc` | `kicker`, `headline`, `value` (`0..100`), `decimals`, `label`, `source`. Vòng tròn phần trăm đường kính `430px` tự động quay kim và đếm số ở tâm. |
| **7** | `"globe-network"` | NASA Blue Marble 3D | `kicker`, `headline`, `fromLonLat: [lon, lat]`, `toLonLat: [lon, lat]`, `pins: [{at, label, sub, haloKm}]`, `statBadge`, `source`. Quả địa cầu 3D xoay + đường bay phát sáng xuyên lục địa. |
| **8** | `"vietnam-map"` | Natural Earth Vector | `kicker`, `headline`, `routeCities: string[]`, `pins: [{city, label, sub, side}]`, `highlightNeighbours: ["LAO","KHM","THA","CHN"]`, `statBadge`, `source`. Bản đồ Việt Nam (có Hoàng Sa & Trường Sa) + tuyến đường & ghim radar. |
| **9** | `"vertical-timeline"` | `mediaSrc`, `illustrationSrc` (`834×255`) | `kicker`, `headline`, `events: [{date, title, detail, stat, highlight}]`, `source`. Trục thời gian dọc 3 mốc/bước kèm huy hiệu `stat` và khung tranh minh họa ở `top = 930`. |
| **10** | `"archive-doc"` | `mediaSrc`, `chartSrc` (`height: 295`, `contain`) | `kicker`, `headline`, `docTitle`, `quote`, `docSource`, `stampText`. Tờ hồ sơ báo chí (`VERIFIED RECORD`) đính tranh/biểu đồ, trích dẫn nguyên văn, gạch chân đỏ và đóng dấu cao su. |
| **11** | `"kinetic-type"` | `mediaSrc`, `illustrationSrc` (`832×315`) | `kicker`, `headline`, `mode: "slot" \| "slam" \| "odometer"`, `slotWords`, `slamWord` (`≤ 8` ký tự), `odometerFrom`/`To`, `subtitle`, `source`. Đại tự chuyển động kèm khung tranh minh họa ở `top = 505`. |
| **12** | `"split-compare"` | `mediaSrc`, `compareImgSrc` (`846×265`, `contain`) | `kicker`, `headline`, `leftTitle`, `leftPoints` (Thẻ đỏ `✕`), `rightTitle`, `rightPoints` (Thẻ xanh `✓`), `source`. Đặt 2 phương án đối lập cạnh nhau. |
| **13** | `"product-showcase"` | `mediaSrc`, `productImgSrc` | `kicker`, `headline`, `productName`, `price`, `oldPrice`, `features: string[]`, `offerBadge`, `source`. Thẻ trưng bày sản phẩm kèm giá và ưu đãi (dùng cho video thương mại / TVC). |
| **14** | `"outro-follow"` | `logoSrc` (Emblem tròn `176×176`) | `channelKicker`, `title`, `subtitle`, `tag`, `badgeText`. Màn hình kết thúc tự động vẽ vòng tròn đỏ (`CircleMark`) và mũi tên cong (`ArrowMark`) trỏ vào nút theo dõi kênh. |

---

## 🎭 8. 3 Bảng Màu Chủ Đạo & Quy Chuẩn Tranh Minh Họa Vector 16:9

### I. 3 Bảng Màu Chủ Đạo (`theme` trong `briefs/<id>.json`)

Khai báo tại [`src/shared/theme.ts`](src/shared/theme.ts):

| Giá trị `"theme"` | Constant Palette & Backdrop | Màu Nền (`bg` / `deep`) | Màu Nhấn (`accent` / `warn`) | Phù Hợp Với Nội Dung Nào? |
| :--- | :--- | :--- | :--- | :--- |
| **`"editorial"`** *(Mặc định)* | `EDITORIAL_PALETTE` + `EditorialPaperBackdrop` | Giấy báo cổ điển ấm `#EAE3D2` / `#DDD3BE` + Lưới chấm nhẹ | Đỏ gạch báo chí `#D94126` & Xanh hải quân `#1C355E` | **Mặc định cho cả `/create-news` và `/howtolivebetter`**: sang trọng, độ tương phản chữ đen trên nền kem cực cao, đọc êm mắt. |
| **`"dark"`** | `DARK_PALETTE` + `DarkDataBackdrop` | Xanh đen Bloomberg `#0B1016` / `#121A23` + Lưới tọa độ | Xanh Cyan phát sáng `#3FD0FF`, Vàng kim `#FFC83D` & Đỏ `#FF4D4D` | Bản tin dữ liệu tài chính, chứng khoán, ngân hàng, công nghệ cao. |
| **`"medical"`** | `MEDICAL_PALETTE` + `MedicalBackdrop` | Trắng xanh lâm sàng `#F4F7F5` / `#E4ECE8` | Xanh Teal y khoa `#0F766E`, Cam ấm `#EA580C` & Đỏ `#DC2626` | Video sức khỏe chuyên sâu, y học thực chứng, dược phẩm, thiết bị y khoa. |

### II. Quy Chuẩn Vẽ Tranh Minh Họa Vector Editorial 16:9 (`image-generator`)

Khi sản xuất các tập thuộc Series ***Cẩm nang Sống Đáng Giá (`/howtolivebetter`)***, hệ thống sử dụng subagent `image-generator` để tạo **3–4 bức tranh minh họa 16:9 riêng biệt cho từng tập** (`public/img/<NNN-id>/*.jpg`) theo bộ quy chuẩn thị giác thống nhất:
1. **Phong cách nghệ thuật:** Flat editorial vector illustration (lấy cảm hứng từ *The Economist*, *Vox*, *Kurzgesagt*), nét mực đen dày rõ ràng (`#141414`), mảng màu phẳng ấm áp.
2. **Bảng màu đồng bộ với nền giấy Remotion:** Nền giấy kem `#F4EFE2` / `#EAE3D2`, điểm nhấn đỏ gạch `#D94126` (cho cảnh báo / dấu `✕`), xanh cổ vịt `#1E5B53` (cho thao tác đúng / dấu `✓`), vàng hổ phách `#D97706`.
3. **Quy tắc cấm tuyệt đối chữ trong ảnh (`ZERO TEXT RULE`):** Tuyệt đối **không vẽ bất kỳ chữ cái, từ ngữ hay con số nào bên trong file ảnh** để tránh lỗi chính tả của AI và không bao giờ đụng độ với hệ thống tiêu đề/phụ đề của Remotion.

---

## 🎙️ 9. Hệ Thống Giọng Đọc Clone Tiếng Việt (`VieNeu-TTS`) & Đồng Bộ Phụ Đề

### I. Cấu Hình Giọng Đọc Mặc Định (`Exim` Male News Anchor)

Dự án tích hợp sẵn engine **`VieNeu-TTS`** chạy offline 100% trên máy Mac (thông qua môi trường `.venv-vieneu`), kèm bộ mã hóa đặc trưng giọng nói (`speaker embeddings`) lưu tại [`public/voices/voices_v3_turbo.json`](public/voices/voices_v3_turbo.json):

| Tên Giọng (`voice`) | File Mẫu Gốc | Đặc Điểm Âm Sắc | Cách Khai Báo Trong `narration.json` / `briefs/<id>.json` |
| :--- | :--- | :--- | :--- |
| **`"Exim"`** ⭐ *(Mặc định Kênh)* | [`public/voices/exim-ref.wav`](public/voices/exim-ref.wav) | Giọng nam BTV bản tin sắc bén, nhịp đọc dứt khoát, rõ chữ, uy tín cao | `"voice": {"engine": "vieneu", "voice": "Exim", "tempo": 1}` |
| **`"Dương Birken"`** | [`public/voices/duong-birken.wav`](public/voices/duong-birken.wav) | Giọng nam chính chủ trầm ấm, tự nhiên | `"voice": {"engine": "vieneu", "voice": "Dương Birken", "tempo": 1}` |
| **`"Kim Ngân"`** | [`public/voices/kim-ngan.wav`](public/voices/kim-ngan.wav) | Giọng nữ kể chuyện nhẹ nhàng, truyền cảm | `"voice": {"engine": "vieneu", "voice": "Kim Ngân", "tempo": 1}` |
| **25 Giọng Phòng Thu Có Sẵn** | Tích hợp trong `VieNeu-TTS` | `Thiện Minh`, `Minh Đức`, `Minh Triết`, `Mai Anh`, `Thùy Dung`, `Hải Đăng`, `Thái Sơn`... | `"voice": {"engine": "vieneu", "voice": "Minh Đức", "tempo": 1}` |

> 💡 **Quy tắc Bảo toàn Cache Âm thanh:** Khi đã chạy `bun run tts <id>` (hoặc `--tts` trong `news-batch.ts`) và kiểm tra giọng đọc đạt chuẩn, nếu chỉ chỉnh sửa bố cục hình ảnh, màu sắc hoặc ảnh bìa, **không truyền cờ `--tts`** để giữ nguyên file âm thanh `voice.mp3` và `voice.json`.

### II. Kỹ Thuật Tách Biệt "Chữ Đọc TTS" & "Chữ Hiện Phụ Đề" (`spelling` & `pronounce`)

Để giọng TTS đọc số liệu tiếng Việt mượt mà tự nhiên nhưng phụ đề Karaoke dưới đáy màn hình vẫn hiển thị con số ngắn gọn, sắc nét:
- Trong `lines[].text`: Viết con số hoàn toàn bằng chữ tiếng Việt (VD: `"giảm sáu mươi chín phần trăm"`, `"bốn trăm nghìn đến sáu trăm nghìn đồng"`).
- Trong `"spelling"`: Ánh xạ cụm chữ dài về ký hiệu số ngắn gọn để hiển thị trên màn hình và tính vào giới hạn từ của `lint`:
  ```json
  "spelling": {
    "sáu mươi chín phần trăm": "69%",
    "bốn trăm nghìn đến sáu trăm nghìn đồng": "400.000đ–600.000đ",
    "Nghị định một trăm sáu mươi tám": "Nghị định 168"
  }
  ```
- Trong `"pronounce"`: Phiên âm các từ viết tắt hoặc tên thương hiệu nước ngoài để TTS đọc chuẩn xác trong khi phụ đề vẫn giữ nguyên chữ gốc:
  ```json
  "pronounce": {
    "PouYuen": "Pao Duyên",
    "WHO": "Vê kép hát ô",
    "CR": "Xê Rờ",
    "EPS": "E Pê Ét"
  }
  ```

---

## 🛡️ 10. Quy Tắc Vàng Thuật Toán FYP/OCR & Razor Hook 3 Giây

### I. Quy Tắc "Razor Hook 3 Giây" (`§1d` — Phương án A cho Kênh `@duongbirken`)

Trên TikTok For You và YouTube Shorts, **65–75% lượt vuốt bỏ diễn ra trong 3 giây đầu tiên**. Lệnh `bun run lint <id>` kiểm soát cứng 4 quy tắc mở màn:
1. **Công thức 2 Nhịp (Phương án A):**
   - **Nhịp 1 (Câu 1 — `0.0s..2.0s`, `7–12` từ hiển thị):** Đọc thẳng lời khuyên hành động cốt lõi hoặc câu hỏi trực diện (VD: *"Luôn đội mũ bảo hiểm khi đi xe máy."*, *"Hãy thay dây dẫn gas trước khi nó nứt."*).
   - **Nhịp 2 (Câu 2 — `2.0s..5.0s`, `10–14` từ hiển thị):** Mở đầu bằng **"Nhưng..."** hoặc **"Vì..."** kèm điểm mù giác quan hoặc con số thực chứng để chặn ngay tâm lý *"Biết rồi!"* của người xem (VD: *"Vì khi rò gas, thói quen bật quạt hay công tắc điện sẽ phát tia lửa."*).
2. **Giới hạn độ dài cứng (`thresholds.json`):**
   - Câu đầu tiên (`hookFirstSentenceMaxWords`): **≤ `16` từ hiển thị**.
   - Toàn bộ cảnh `hook` (`hookMaxWords` / `hookMaxSeconds`): **≤ `26` từ hiển thị** và **≤ `6.0` giây**.
3. **Cấm mở bài rào đón hoặc đọc tên cơ quan trong `hook` (`hookOnlyPhrases`):** Không dùng *"Theo báo cáo..."*, *"Nghiên cứu chỉ ra..."*, *"Nhiều người thường nghĩ..."*. Đưa tên cơ quan (`WHO`, `NFPA`, `CDC`, `NHTSA`) lên nhãn khung hình (`source`), còn lời đọc đi thẳng vào tình huống sát sườn.

### II. Quy Tắc Chống Bóp Tương Tác FYP & Kiểm Duyệt OCR (`§1c` · `fypSuppressedWords`)

Bộ kiểm duyệt `bun run lint <id>` quét tự động cả **4 bề mặt** (`narration.json`, `scene-specs.json`, `Cover.tsx`, `caption.txt`) dựa trên danh sách từ cấm trong [`docs/soul/thresholds.json`](docs/soul/thresholds.json):

| Nhóm Chủ Đề | Từ Khóa Bị Cấm Tuyệt Đối (`fypSuppressedWords`) | Cách Diễn Đạt Thay Thế An Toàn & Chuẩn Xác |
| :--- | :--- | :--- |
| **An toàn, giao thông, tai nạn** | `"tử vong"`, `"chết người"`, `"chết chóc"`, `"xác chết"`, `"thi thể"`, `"máu me"`, `"đẫm máu"`, `"thảm khốc"` | `"không qua khỏi"`, `"rủi ro nguy hiểm tính mạng"`, `"ca chấn thương nặng nhất"`, `"ngộ nhận đắt giá"` |
| **Y tế, giấc ngủ, dinh dưỡng** | `"chữa khỏi 100%"`, `"trị dứt điểm 100%"`, `"thần dược"`, `"thuốc tiên"`, `"cam kết khỏi bệnh"` | `"hỗ trợ cải thiện"`, `"giảm X% nguy cơ theo nghiên cứu"`, `"khuyến nghị lâm sàng"` |
| **Tâm lý & sức khỏe tinh thần** | `"tự tử"`, `"tự sát"`, `"quyên sinh"`, `"rạch tay"`, `"nhảy cầu"` | `"khủng hoảng tâm lý nghiêm trọng"`, `"tổn thương tinh thần"`, `"cần hỗ trợ chuyên môn"` |
| **Tài chính & điều hướng ngoài luồng** | `"làm giàu nhanh"`, `"x10 tài khoản"`, `"cam kết lợi nhuận"`, `"nhắn tin zalo"`, `"bấm vào link bio"` | `"tỷ suất sinh lời thực chứng (ROI)"`, `"tối ưu chi phí"`, `"đọc trọn bộ miễn phí tại cẩm nang"` |

---

## 🔊 11. Hậu Kỳ Âm Thanh (`-13 LUFS`) & Ý Nghĩa 3 File `.MP4`

Sau khi kết xuất hoàn tất một video (ví dụ `out/004-cam-nang-an-toan-bep-gas/`), hệ thống tạo ra bộ file bàn giao hoàn chỉnh:

| Tên File Trong `out/<id>/` | Vai Trò & Thông Số Kỹ Thuật | Dùng Để Làm Gì? |
| :--- | :--- | :--- |
| **`<id>-upload.mp4`** ⭐ | **BẢN CHÍNH THỨC ĐỂ ĐĂNG BÀI:** H.264 `yuv420p`, dải màu `tv` (limited range), chuẩn màu `BT.709`, âm thanh AAC `48 kHz` đã chuẩn hóa **`-13.2 LUFS`** (đỉnh `-1.5 dBFS`), chuyển `moov atom` lên đầu file (`+faststart`), vượt qua **11 bài kiểm tra `ffprobe`**. | **Dùng duy nhất file `-upload.mp4` này để tải lên TikTok, YouTube Shorts, Facebook Reels!** |
| **`<id>-cover.png` & `.jpg`** | Ảnh bìa thiết kế riêng `1080×1920` từ `Cover.tsx` (`EditorialCoverCard`), căn chuẩn khung cắt `1:1.29` (`COVER_BAND = 263..1657`). | Chọn làm ảnh bìa (Thumbnail) khi đăng video. |
| **`caption.txt`** | Chứa sẵn Tiêu đề, Mô tả tóm tắt, Lưu ý phạm vi dữ liệu (*caveat*) và bộ Hashtag chuẩn SEO. | Copy/paste vào ô mô tả bài đăng. |
| **`pinned-comment.txt`** | Chứa danh sách đầy đủ các nguồn báo chí / nghiên cứu khoa học / nghị định trích dẫn trong video. | Dán vào bình luận đầu tiên và bấm Ghim (Pin). |
| `<id>.mp4` & `<id>-loud.mp4` | File render thô từ Remotion (`~ -20 LUFS`) và file trung gian sau bước `normalize`. | Chỉ dùng làm file trung gian kỹ thuật, không dùng để đăng. |

---

## ⚡ 12. Cài Đặt, Bảng Lệnh CLI & Cấu Trúc Thư Mục

### I. Yêu Cầu Hệ Thống & Cài Đặt Nhanh

- **macOS / Linux / Windows** với **[Bun](https://bun.sh) ≥ 1.3**, **FFmpeg / ffprobe** và **Python 3.12 (`uv`)** cho `VieNeu-TTS`.

```bash
# 1. Clone dự án
git clone https://github.com/duongbirken2510/create-short-video.git
cd create-short-video

# 2. Cài đặt Bun & FFmpeg (macOS)
brew install bun ffmpeg uv

# 3. Cài đặt dependencies của dự án
bun install

# 4. Cài đặt môi trường VieNeu-TTS tiếng Việt (chỉ cần chạy 1 lần)
uv venv --python 3.12 .venv-vieneu
uv pip install --python .venv-vieneu/bin/python vieneu
.venv-vieneu/bin/python scripts/lib/engines/vieneu_bridge.py --voices
```

### II. Bảng Lệnh CLI Đầy Đủ (`bun run ...`)

Luôn đảm bảo `bun` và `/opt/homebrew/bin` nằm trong `PATH`:
```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$HOME/.local/bin:$PATH"
```

| Câu Lệnh | Chức Năng Chi Tiết |
| :--- | :--- |
| `bun scripts/news-batch.ts briefs/<id>.json --tts` | Khởi tạo toàn bộ thư mục video từ file cấu hình JSON, đăng ký `facts.json` + `sources.json`, và tổng hợp giọng đọc TTS. *(Bỏ `--tts` nếu chỉ cập nhật hình ảnh/ảnh bìa để giữ nguyên file âm thanh).* |
| `bun scripts/news-batch.ts briefs/<id>.json --build` | Chạy trọn gói từ A–Z (Scaffold + TTS + Render MP4 + Cover + Normalize `-13 LUFS` + Encode `-upload.mp4` + Caption). |
| `bun run cover <id> [--safe]` | Xuất ảnh bìa `out/<id>/<id>-cover.png` và `.jpg` (thêm `--safe` để vẽ khung kiểm tra vùng an toàn `1:1.29`). |
| `bun run still <id> --frame=N [--safe]` | Xuất 1 khung hình tĩnh tại frame `N` ra `out/<id>/still-<N>.png` để kiểm tra bố cục trước khi render. |
| `bun run tts <id> [--force]` | Tổng hợp giọng đọc từ `narration.json` ra `public/audio/<id>/voice.mp3` và cập nhật mốc thời gian từng từ vào `voice.json`. |
| `bun run storyboard <id> [--init\|--sync]` | Khởi tạo hoặc đồng bộ danh sách cảnh quay (`storyboard.json`) khớp với thời lượng giọng đọc. |
| `bun run lint <id>` | Chạy bộ kiểm duyệt tự động từ `docs/soul/thresholds.json`: kiểm tra từ cấm FYP/OCR, độ dài câu, độ dài Hook, khoảng lặng và vùng an toàn. |
| `bun run facts` | Kiểm tra tính hợp lệ và liên kết nguồn của toàn bộ sổ cái `docs/facts/facts.json` & `sources.json`. |
| `bun run check` | Kiểm tra ranh giới import giữa các video (`check-boundaries.ts`), thẻ âm thanh (`check-sfx.ts`) và kiểu dữ liệu TypeScript (`tsc --noEmit`). |
| `bun run render <id>` | Kết xuất video gốc `out/<id>/<id>.mp4` bằng Remotion. |
| `bun run normalize <id>` | Chuẩn hóa âm lượng 2 lượt theo chuẩn phát sóng EBU R128 (`-13 LUFS`, true peak `-1.5 dBFS`) ra `out/<id>/<id>-loud.mp4`. |
| `bun run encode <id>` | Đóng gói bản chuẩn nền tảng `out/<id>/<id>-upload.mp4` (`yuv420p`, `tv` range, `BT.709`, `48 kHz`, `+faststart`) và chạy 11 bài kiểm tra `ffprobe`. |
| `bun run preview [--lan]` | Mở bảng điều khiển Web UI tại `http://127.0.0.1:7788` để xem tiến độ, nghe thử giọng đọc, duyệt Storyboard và xem video thành phẩm (`--lan` để mở trên điện thoại cùng mạng Wi-Fi). |
| `bun run dev <id>` | Mở giao diện Remotion Studio trực tiếp cho video `<id>`. |
| `bun run dev gallery` | Mở thư viện xem thử toàn bộ các thành phần đồ họa dùng chung (`src/shared/`). |
| `bun run satellite <id>` / `bun run geo <id>` | Tải ảnh vệ tinh EOX Sentinel-2 (`CC BY 4.0`) và dữ liệu đường bờ biển/biên giới/sông ngòi Natural Earth cho bản đồ. |
| `bun run from <file\|dir>...` | Dựng video từ file quay thật hoặc ghi âm sẵn có (tự động chép lời bằng Whisper, đề xuất cắt từ thừa và dựng khung). |

### III. Cấu Trúc Thư Mục Dự Án

```text
create-short-video/
├── SOUL.md                                 # Hiến pháp & bộ quy tắc gốc của kênh (§1..§13)
├── AGENTS.md / CLAUDE.md                   # Điểm vào điều hướng tự động cho Coding Agent
├── README.md                               # Tài liệu kiến trúc & hướng dẫn toàn diện (file này)
├── HUONG_DAN_CREATE_VIDEO_V2.md            # Sổ tay tra cứu nhanh cho sếp Dương Birken
├── .agents/
│   ├── workflows/
│   │   ├── create-news.md                  # Workflow 1: Sản xuất bản tin từ Bài viết + Nguồn báo chí
│   │   └── howtolivebetter.md              # Workflow 2: Sản xuất Series Cẩm nang Sống Đáng Giá (001..785)
│   └── skills/ -> ../.claude/skills/       # Symlink đồng bộ 12 Agent Skills
├── .claude/skills/                         # 12 Skill chuyên biệt (sk-article, sk-howtolivebetter, sk-pipeline...)
├── docs/
│   ├── soul/                               # Quy tắc chi tiết từng bước + thresholds.json
│   ├── facts/                              # Sổ cái kiểm chứng dữ kiện (facts.json & sources.json)
│   ├── flows/                              # 20 cấu trúc kể chuyện (Flow A..T)
│   ├── visuals/                            # Hướng dẫn ngôn ngữ hình ảnh
│   ├── shots/                              # Thư viện 160+ thẻ chuyển động & SFX
│   └── assets/
│       ├── covers/                         # Hình ảnh minh họa 5 mẫu Ảnh bìa chuẩn (C1..C5)
│       ├── styles/                         # Hình ảnh minh họa 9 Style đồ họa tiêu biểu (A1..A8 + Medical)
│       └── samples/                        # Hình ảnh trích xuất từ các video mẫu chủ lực
├── briefs/                                 # File cấu hình JSON & đề cương Markdown của 19 video mẫu
├── public/
│   ├── voices/                             # File giọng mẫu (exim-ref.wav, duong-birken.wav...) & voices_v3_turbo.json
│   ├── img/                                # Logo thương hiệu (brand/duong-birken-logo.jpg) & ảnh/tranh minh họa từng tập
│   ├── audio/                              # File giọng đọc đã tổng hợp (voice.mp3)
│   └── sfx/                                # 8 hiệu ứng âm thanh CC0
├── src/
│   ├── shared/
│   │   ├── editorial/EditorialNews.tsx     # Trái tim đồ họa: 14 mẫu cảnh EditorialSceneSpec + 5 mẫu bìa EditorialCoverCard
│   │   ├── frame/                          # SafeZones, SafeCheck, ShortsTemplate, Caption Karaoke
│   │   ├── charts/                         # CompareBars, ProgressRing, UnitGrid, Odometer
│   │   ├── map/                            # VietnamMap (Hoàng Sa & Trường Sa), Globe 3D, Satellite
│   │   └── theme.ts                        # 3 Bảng màu (EDITORIAL_PALETTE, DARK_PALETTE, MEDICAL_PALETTE)
│   └── videos/<id>/                        # Thư mục riêng của 19 video mẫu (Video.tsx, Cover.tsx, scenes.tsx, narration.json, voice.json)
├── scripts/
│   ├── news-batch.ts                       # Trình khởi tạo & xuất bản tự động từ file JSON
│   ├── cover-samples-entry.tsx             # Entry Remotion kết xuất nhanh 5 mẫu Ảnh bìa C1..C5
│   └── ...                                 # Các script CLI (tts.ts, lint.ts, remotion.ts, normalize.ts, encode.ts...)
└── out/<id>/                               # Thành phẩm bàn giao (<id>-upload.mp4, <id>-cover.png, caption.txt, pinned-comment.txt)
```

---

## 📜 Bản Quyền & Ghi Công (Licences & Credits)

- Mã nguồn khung `shorts-kit` được phát hành theo giấy phép **MIT** (tác giả gốc: [howznguyen](https://howznguyen.dev)).
- Hiệu ứng âm thanh trong `public/sfx/` thuộc phạm vi công cộng (**CC0**).
- Dữ liệu bản đồ: Ảnh vệ tinh từ **EOX Sentinel-2 cloudless** (`CC BY 4.0`), dữ liệu vector biên giới và biển đảo từ **Natural Earth** (`Public Domain`), bề mặt Quả địa cầu 3D từ **NASA Blue Marble** (`Public Domain`).
- Phiên bản mở rộng **`create-short-video`** (Hệ thống `EditorialNews.tsx`, 5 mẫu ảnh bìa `EditorialCoverCard`, dây chuyền `news-batch.ts`, giọng đọc `VieNeu-TTS Exim`, cùng 2 workflow `/create-news` & `/howtolivebetter`) được phát triển và tùy biến chuyên biệt bởi **[Dương Birken](https://duongbirken.deta.vn)** (`@duongbirken`).
