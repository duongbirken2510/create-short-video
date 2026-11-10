# 📋 BÁO CÁO ĐÁNH GIÁ & HỒ SƠ KHỞI TẠO DỰ ÁN `create-video-v2.0`

> **Tài liệu lưu trữ nội dung cuộc trò chuyện phân tích, đối chiếu kiến trúc và khởi tạo dự án `create-video-v2.0` (Editorial News & Data Video Factory).**
> - **Ngày khởi tạo:** 09/11/2026
> - **Thư mục dự án:** `/Users/detaunisex/create-video-v2.0`
> - **Conversation ID:** `fa5020ea-6a8f-4359-bd07-50ab166bf902`

---

## Phần 1: Đánh giá `howznguyen/shorts-kit` so với `Create_Video` (v1.0)

| Tiêu chí | `howznguyen/shorts-kit` | `Create_Video` (v1.0 - TIDU) | Kết luận cho `create-video-v2.0` |
| :--- | :--- | :--- | :--- |
| **Core Engine** | **Remotion 4** + React 19 + TypeScript + Three.js (`Bun`). | **Hyperframes** + HTML/CSS + GSAP 3 + Puppeteer. | Dùng lõi **Remotion 4 (`shorts-kit`)** cho `v2.0` để tận dụng 20 Flows, 160+ Shot Cards, Biểu đồ, Bản đồ, 3D. |
| **Phong cách Visual** | **Editorial Infographic & Motion Graphics**: Biểu đồ (`CompareBars`, `Odometer`), Bản đồ vệ tinh, Thẻ ảnh Polaroid trích nguồn (`archive-plate`), Con dấu đỏ (`Stamp`), Khoanh tròn & Mũi tên vẽ tay (`CircleMark`, `ArrowMark`). | **Ảnh AI chân thực + Chữ khổng lồ 130px viền đen dày 6px / Glassmorphism**: Tối ưu cho người lớn tuổi (ngách Tiểu đường TIDU). | Giữ `v1.0` cho ngách Sức khỏe/TIDU; Dùng **`v2.0` (Editorial Paper `#EAE3D2` + Đỏ gạch `#D94126`)** cho mảng Video Tin tức / Kinh tế / Số liệu. |
| **Giọng đọc (TTS) & Clone giọng** | Tích hợp **`VieNeu-TTS`** (chạy offline trên Mac, 25 giọng tiếng Việt + **Clone giọng trực tiếp từ file `.wav` 3–8 giây**), `edge-tts`, `ElevenLabs` + Từ điển phát âm `pronounce`. | Dùng `edge-tts` (`vi-VN-NamMinhNeural`). | Đưa **`VieNeu-TTS` + Mẫu giọng trích xuất từ video mẫu (`public/voices/exim-ref.wav`)** vào `create-video-v2.0`. |
| **Đồng bộ Phụ đề** | **Word-level Timestamps (`voice.json`)**: Tô đậm từng chữ đang đọc ở vùng 24% đáy màn hình, kiểm tra tự động Safe Zone TikTok/Reels. | Đo tổng thời lượng MP3 bằng `ffprobe`, chia cảnh ước lượng trong GSAP. | Chỉnh sửa `Captions.tsx` hỗ trợ **chế độ Giấy báo sáng (`isLightPaper`)**: chữ đang đọc màu đen đậm `#141414`, chữ sắp đọc màu xám ấm `#8E877C`, không viền đen. |
| **Quy trình Sản xuất** | Thủ công 12 bước (Human-in-the-loop), phải code file `.tsx` riêng cho mỗi video. | **Sản xuất công nghiệp Tự động hóa (Autopilot)**. | Xây dựng thêm **`scripts/news-batch.ts` (`bun run news-batch`)** và **`src/shared/editorial/EditorialNews.tsx`** để biến `v2.0` thành dây chuyền sản xuất hàng loạt từ JSON! |

---

## Phần 2: Phân tích Video Mẫu `@exim.purchasing`

- **URL mẫu:** `https://www.tiktok.com/@exim.purchasing/video/7705972161445432596`
- **Chủ đề:** *"Vì sao giày Việt vượt Trung Quốc ở Mỹ mà cả nước xuất khẩu giày dép vẫn tăng chậm?"*
- **Phát hiện kỹ thuật:** Video mẫu chính là sản phẩm được dựng từ nền tảng `shorts-kit` với bảng màu **Editorial Paper (`#EAE3D2`)**:
  1. **1/3 trên cùng (`TopMediaHeader`):** Ảnh/video cảng container zoom nhẹ (Ken Burns) kèm lớp phủ gradient tan vào nền giấy kem `#EAE3D2`.
  2. **Nhãn đen (`EditorialKicker`):** `[GIÀY DÉP · THỊ TRƯỜNG HOA KỲ]`, `[THỊ PHẦN GIÀY DÉP NHẬP VÀO HOA KỲ]`, `[CẢ NƯỚC · 10 THÁNG 2026]`, `[BÀI HỌC]`.
  3. **Tiêu đề chữ nén (`EditorialHeadline` - Font `Oswald` 700 Uppercase):** `GIÀY VIỆT VƯỢT TRUNG QUỐC`, `CẢ NƯỚC LẠI TĂNG RẤT CHẬM`, `ĐỌC CẢ THỊ TRƯỜNG LẪN CẢ NƯỚC`.
  4. **Số liệu lớn màu đỏ gạch (`EditorialBigStat` - `#D94126`):** `40,24%` (tăng từ 33,84%), `18,27%` (giảm từ 33,94%).
  5. **Tem đỏ đóng nghiêng (`EditorialRibbonStamp`):** `3 THÁNG ĐẦU NĂM 2026`, `MỘT THỊ TRƯỜNG CHƯA LÀ TẤT CẢ`.
  6. **Khung ảnh Polaroid trích nguồn (`EditorialPolaroid`):** `ẢNH MINH HOẠ: GIÀY DA` — `Nguồn: số liệu nhập khẩu của Hoa Kỳ`.
  7. **Màn kết vẽ tay (`EditorialOutroFollow`):** Vòng tròn vẽ tay đỏ (`CircleMark`) + Mũi tên cong đỏ (`ArrowMark`) chỉ vào `THEO DÕI KÊNH`.
  8. **Đường viền giấy rách (`Deckle Edge`) + Phụ đề Karaoke dưới đáy:** Nằm ở `y = 1445px`.

---

## Phần 3: Các hạng mục đã triển khai trong `/Users/detaunisex/create-video-v2.0`

1. **Bộ Font Tiếng Việt Chuẩn (`src/shared/font.ts`):** Tích hợp `Inter` và `Oswald` với subset `"vietnamese"` hiển thị hoàn hảo mọi dấu tiếng Việt.
2. **Bảng màu Giấy báo (`EDITORIAL_PALETTE` trong `src/shared/theme.ts`) & Phụ đề Karaoke trên nền sáng (`src/shared/caption/Captions.tsx`).**
3. **Thư viện Linh kiện Tin tức (`src/shared/editorial/EditorialNews.tsx`):**
   - `EditorialPaperBackdrop` (nền giấy kem + đường rách deckle edge)
   - `TopMediaHeader` (ảnh/video 1/3 trên + Ken Burns + hòa trộn nền kem)
   - `EditorialKicker`, `EditorialHeadline`, `EditorialBigStat`, `EditorialRibbonStamp`, `EditorialPolaroid`, `EditorialOutroFollow`
   - `buildEditorialScenes`: Tự động dựng toàn bộ các cảnh từ file cấu hình JSON (`scene-specs.json`) mà không cần code tay `.tsx`.
4. **Mẫu Giọng Clone & Engine `VieNeu-TTS`:**
   - Đã cài đặt môi trường `.venv-vieneu` (`vieneu 3.8.3`).
   - Đã trích xuất mẫu giọng đọc gốc từ video mẫu tại `public/voices/exim-ref.wav`.
5. **Công cụ Sản xuất Hàng loạt (`scripts/news-batch.ts` & `briefs/news-batch-sample.json`):**
   - Lệnh `bun run news-batch <file.json> [--build]` tự động đăng ký Fact Ledger (`docs/facts/`), khởi tạo video trong `src/videos/<id>/`, chạy TTS, render video, tạo ảnh bìa, chuẩn hóa âm lượng `-13 LUFS` và xuất bản file Caption.
6. **Dự án mẫu đầu tiên (`src/videos/exim-giay-viet/`):** Đã được khởi tạo đầy đủ và vượt qua toàn bộ bài kiểm tra `bun run check` và `bun run facts` với 0 lỗi.
