# 📰 SỔ TAY HƯỚNG DẪN SỬ DỤNG `create-video-v2.0` (A–Z)

Hệ thống **`create-video-v2.0`** được xây dựng trực tiếp trên nhân mới nhất của **`shorts-kit v2.0.0`** (commit `828e12000cdedf2eb3518e4328a0dacaaa3a3099`), tích hợp thêm **Giọng đọc Clone Tiếng Việt (`VieNeu-TTS`)**, bộ **12 mẫu cảnh đồ họa báo chí (`EditorialNews.tsx`)** và **Dây chuyền sản xuất tin tức hàng loạt (`news-batch.ts`)**.

---

## 🚀 CÁCH 1: Giao việc trực tiếp cho em Vy trên khung Chat (Nhàn nhất — Khuyên dùng)

Sếp không cần gõ lệnh Terminal, chỉ cần nhắn vào khung Chat của Antigravity theo các mẫu câu sau:

### 0. Làm video Series *Cẩm nang Sống Đáng Giá (`#howtolivebetter` · 785 mục)*
> **"@[/howtolivebetter] Làm cho anh video số 5 (hoặc làm tiếp từ mục 5 đến mục 7) của Cẩm nang Sống Đáng Giá nhé!"**
* Em Vy sẽ tự động chạy script lấy nội dung mục sách từ `https://duongbirken.deta.vn/cam-nang`, ghi sổ cái `facts.json`, vẽ **3–4 tranh minh họa vector Editorial 16:9** (không chứa chữ), tổng hợp giọng nam **`Exim`**, gắn khung tranh Polaroid lên Ảnh bìa + trong các cảnh video, kiểm tra từng khung hình tĩnh và xuất file `<NNN>-cam-nang-<slug>-upload.mp4` (`-13 LUFS`).

### 1. Làm 1 video từ Bài viết + Nguồn báo chí (`bài viết + nguồn` / Bản Mix)
> **"@[/create-news] Làm cho anh video từ bài viết này kèm các link báo nguồn bên dưới: [Dán bài viết + danh sách link VnExpress/CafeF/Tuổi Trẻ...]"**

### 2. Làm video So sánh Quốc gia / Xuất nhập khẩu / Địa chính trị (Dùng Quả địa cầu 3D `globe` + Biểu đồ)
> **"@[/create-news] Làm cho anh video so sánh quy mô xuất khẩu Việt Nam, Thái Lan và Indonesia sang Mỹ từ link báo này (dùng style Globe 3D kết hợp biểu đồ so sánh): https://..."**

### 3. Làm hàng loạt (Batch 3–10 video) từ danh sách nhiều Link báo
> **"@[/create-news] Chạy hàng loạt cho anh 3 bài báo này:**
> **1. https://...**
> **2. https://...**
> **3. https://..."**

### 4. Làm video từ Ý tưởng / Số liệu thô sếp tự gõ
> **"@[/create-news] Làm clip tin tức về việc xuất khẩu sầu riêng Việt Nam sang Trung Quốc đạt 3,2 tỷ USD, chiếm 45% thị phần nhưng rủi ro kiểm dịch đang tăng cao."**

👉 **Em Vy sẽ tự động thực hiện trọn gói từ A–Z:**
1. Đọc bài báo, bóc tách các con số thống kê thật vào sổ cái [`docs/facts/facts.json`](file:///Users/detaunisex/create-video-v2.0/docs/facts/facts.json) và [`docs/facts/sources.json`](file:///Users/detaunisex/create-video-v2.0/docs/facts/sources.json).
2. Viết kịch bản theo cấu trúc **Nghịch lý số liệu** (Hook câu hỏi nghịch lý -> Số liệu đối chiếu -> Toàn cảnh -> Bài học rút ra -> Kêu gọi Follow).
3. Lắp ghép đồ họa theo đúng **Style** sếp chọn (Báo giấy, Dark Data, Quả địa cầu 3D, Bản đồ, Timeline, Hồ sơ báo chí, Kinetic hoặc **Combo Mix**).
4. Chạy **`VieNeu-TTS` (Clone giọng mẫu [`exim-ref.wav`](file:///Users/detaunisex/create-video-v2.0/public/voices/exim-ref.wav))** để đọc kịch bản và căn khớp phụ đề Karaoke từng chữ.
5. Xuất đủ bộ file `.mp4`, chuẩn hóa âm lượng `-13.2 LUFS` và đóng gói `-upload.mp4` + ảnh bìa `.png` + Caption `.txt`.

---

## 🎨 TẤT CẢ CÁC STYLE TRÌNH BÀY VIDEO TRONG DỰ ÁN (14 STYLE GỐC + 1 BẢN MIX)

Dự án hiện có tổng cộng **14 Style đồ họa chuẩn** (chia làm 2 nhóm lớn **Nhóm A** và **Nhóm B**) cùng với **1 Style Phối Hợp (`Combo Mix Nhóm A`)**:

### I. NHÓM A — Chuyên Tin Tức Báo Chí, Kinh Tế, Tài Chính & So Sánh Quốc Gia (7 Style + 1 Bản Mix)

Đây là nhóm vũ khí chủ lực khi sếp đưa đầu vào là **link báo chí (`VnExpress`, `CafeF`, `Vietstock`, `Báo Chính Phủ`, `Reuters`...)** hoặc **số liệu kinh tế - xã hội**:

| STT | Tên Style (`visual`) | Mã Video Mẫu Để Xem Thử | Đặc Điểm Nhận Diện Trên Khung Hình | Khi Nào Nên Chọn? |
| :--- | :--- | :--- | :--- | :--- |
| **A1** | **Editorial Paper News** *(Tờ báo giấy cổ điển)* | [`tiktok-shopee-editorial`](http://127.0.0.1:7788/#tiktok-shopee-editorial) · [`exim-giay-viet`](http://127.0.0.1:7788/#exim-giay-viet) | Nền giấy kem ấm `#EAE3D2`, chữ đen đậm, đại tự & con dấu màu đỏ gạch `#D94126`, khung ảnh Polaroid đính biểu đồ/ảnh báo kèm lời chú thích viết tay | Tin phân tích kinh tế vĩ mô, xuất nhập khẩu, câu chuyện thương hiệu, chính sách mới (phong cách *Vox / The Economist*) |
| **A2** | **Dark Data Charts** (`chart`) *(Biểu đồ số liệu nền tối)* | [`tiktok-shopee-darkdata`](http://127.0.0.1:7788/#tiktok-shopee-darkdata) | Nền xanh đen `#0B1016` có lưới tọa độ, luân chuyển 4 loại biểu đồ động: Thanh ngang (`CompareBars`), Gạch bỏ số cũ (`StrikeReplace`), Lưới chấm (`UnitGrid`), Vòng tròn tỷ trọng (`ProgressRing`) | Tin báo cáo tài chính, thị phần doanh nghiệp, ngân hàng, chứng khoán, CPI, lãi suất — nơi bài báo có nhiều con số phần trăm |
| **A3** | **Globe 3D** (`globe`) *(Quả địa cầu 3D xoay thực tế)* | [`tiktok-shopee-globe`](http://127.0.0.1:7788/#tiktok-shopee-globe) | Quả địa cầu 3D текстура vệ tinh NASA Blue Marble xoay mượt mà giữa không gian sao, vẽ đường bay vòng cung phát sáng (`GlobeLine` + `GlobeTravel`) nối giữa các quốc gia/thành phố và vòng tròn xung nhịp (`haloKm`) | **Số 1 cho Video So sánh Quốc gia**, xuất nhập khẩu liên lục địa (Việt Nam ↔ Mỹ / Trung Quốc / EU / Singapore), dòng vốn FDI, địa chính trị thế giới |
| **A4** | **Satellite / Geo Map** (`satellite-map`) *(Bản đồ Địa lý Việt Nam & Đông Nam Á)* | [`tiktok-shopee-map`](http://127.0.0.1:7788/#tiktok-shopee-map) | Bản đồ vector Việt Nam (hiển thị đầy đủ Quần đảo Hoàng Sa & Trường Sa) kèm các nước láng giềng (`Lào`, `Campuchia`, `Thái Lan`), tô màu vùng (`Region`), vẽ tuyến đường (`Route`) và ghim radar (`Ping` + `Pin`) | Tin quy hoạch hạ tầng, cao tốc Bắc - Nam, cảng biển, bất động sản vùng, logistics nội địa hoặc so sánh Việt Nam với các nước láng giềng Đông Dương |
| **A5** | **Vertical Timeline** (`timeline`) *(Trục thời gian dọc)* | [`tiktok-shopee-timeline`](http://127.0.0.1:7788/#tiktok-shopee-timeline) | Trục thẳng đứng vẽ nối tiếp 3 cột mốc thời gian/giai đoạn trên cùng một màn hình, mỗi mốc có thẻ thông tin chi tiết và huy hiệu số liệu nổi bật bên phải | Tin tổng hợp diễn biến vụ việc theo ngày/năm, lịch sử rượt đuổi giữa 2 đối thủ, lộ trình áp dụng luật/thuế mới |
| **A6** | **Archive Plate** (`archive-plate`) *(Hồ sơ báo chí & Con dấu)* | [`tiktok-shopee-archive`](http://127.0.0.1:7788/#tiktok-shopee-archive) | Đặt một tờ hồ sơ báo chí (`VERIFIED RECORD`) giữa màn hình kèm ảnh chụp biểu đồ/văn bản gốc và câu trích dẫn nguyên văn; tự động dùng bút đỏ gạch chân (`Underline`), khoanh tròn điểm nóng (`CircleMark`) và đóng dấu cao su (`Stamp`) | Tin điều tra, bóc tách báo cáo chính thức, trích dẫn công văn, nghị định, bằng chứng số liệu từ cơ quan chức năng |
| **A7** | **Text-as-Image / Kinetic Typography** (`text-as-image`) *(Đại tự chuyển động)* | [`tiktok-shopee-kinetic`](http://127.0.0.1:7788/#tiktok-shopee-kinetic) | Biến con chữ và con số thành nhân vật chính giữa màn hình: Hộp quay số (`SlotWord`), Chữ dập chấn động (`WordSlam`), Đồng hồ cuộn số (`Odometer`) và Gạch bỏ thay thế (`StrikeReplace`) | Tin nóng (Breaking News), điểm tin nhanh 30–45s, hoặc nhấn mạnh các phát ngôn / con số gây sốc để giữ chân người lướt TikTok |
| **A8 ⭐** | **Combo Mix Nhóm A** *(Phối hợp đa Style theo từng câu thoại)* | [`tiktok-shopee-mix`](http://127.0.0.1:7788/#tiktok-shopee-mix) | **Mỗi cảnh (6–8 giây) tự động đổi sang 1 Style phù hợp nhất với câu thoại đó:** Mở đầu bằng *Hồ sơ báo chí* -> Cảnh 2 *Biểu đồ cột* -> Cảnh 3 *Trục thời gian* -> Cảnh 4 *Đại tự Kinetic* -> Cảnh 5 *Quả địa cầu 3D* -> Cảnh 6 *Outro Follow* | **Khuyên dùng mặc định cho kênh Tin Tức chủ lực:** giữ mắt người xem liên tục đổi mới mỗi 7 giây, không bao giờ bị nhàm chán! |

---

### II. NHÓM B — Chuyên Công Nghệ, Phần Mềm, Review Web/App & Quảng Cáo Promo TVC (7 Style)

Nhóm này thuộc thư viện gốc `shorts-kit v2.0.0`, chuyên dùng khi sếp muốn làm video giới thiệu sản phẩm công nghệ, hướng dẫn lập trình, hoặc làm TVC quảng cáo app/website:

| STT | Tên Style (`visual`) | Đặc Điểm Kỹ Thuật | Phù Hợp Với Nội Dung Nào? |
| :--- | :--- | :--- | :--- |
| **B1** | **`live-site`** *(Quay trang web thật)* | Chụp/quay trực tiếp giao diện website thật kết hợp hiệu ứng lia máy `PageCam` 3D nghiêng góc và phóng cận cảnh nút bấm | Review website, giới thiệu nền tảng SaaS, hướng dẫn thao tác trên trang web |
| **B2** | **`ide`** *(Màn hình Code & Terminal)* | Mô phỏng cửa sổ VS Code / Cursor / Terminal đang gõ lệnh tự động kèm kết quả đầu ra | Video chia sẻ mẹo lập trình, giới thiệu công cụ AI, CLI, thư viện mã nguồn mở |
| **B3** | **`card-stack`** *(Xếp chồng thẻ UI)* | Các thẻ giao diện ứng dụng bay vào xếp lớp 3D hoặc lật thẻ theo nhịp nhạc (`sk-promo`) | Quảng cáo tính năng App, giới thiệu dịch vụ tài chính cá nhân, thương mại điện tử |
| **B4** | **`diagram`** *(Sơ đồ khối & Luồng hệ thống)* | Vẽ các nút (Node) và đường nối mũi tên mô tả quy trình hoạt động từ A -> B -> C | Giải thích kiến trúc hệ thống, quy trình nghiệp vụ chuỗi cung ứng, dòng tiền |
| **B5** | **`split-compare`** *(Chia đôi màn hình Trước / Sau)* | Cắt đôi khung hình dọc hoặc ngang để đặt 2 phương án (`Before vs After`, `Cách cũ vs Cách mới`) cạnh nhau | So sánh hiệu quả trước và sau khi áp dụng công nghệ, đối chiếu 2 sản phẩm |
| **B6** | **`3d-scene` / `iso`** *(Mô hình 3D `.glb` & Mặt phẳng Isometric)* | Tải mô hình 3D Blender (`.glb`) hoặc xếp chồng các khối 3D Isometric (`isometric-pile`) xoay trong không gian | TVC ra mắt sản phẩm phần cứng, minh họa khái niệm trừu tượng bằng vật thể 3D |
| **B7** | **`gif` / `footage`** *(Ghép video B-roll & Subtitles)* | Cắt ghép các đoạn video quay thật (`clips`), lồng hình trong hình (`PIP`) và chạy phụ đề | Vlog, điểm tin hiện trường có sẵn nguồn video quay thực tế |

---

## Compass: CẨM NANG CHỌN STYLE CHO TỪNG LOẠI VIDEO CỦA SẾP

### 1. Đối với Video Tin Tức từ Báo Chí — Nên chọn Style nào?

Với đầu vào là một đường link báo (như *VnExpress*, *CafeF*, *Tuổi Trẻ*...), sếp có **3 công thức hiệu quả nhất**:

* 🏆 **Lựa chọn Số 1 (Tối ưu tỷ lệ xem hết video cao nhất): `Combo Mix Nhóm A` (`tiktok-shopee-mix`)**
  * **Lý do:** Một bài báo luôn có nhiều lát cắt thông tin khác nhau (mở đầu nêu sự kiện, đoạn 2 nêu số liệu đối đầu, đoạn 3 nêu lịch sử 1 năm qua, đoạn 4 nêu quy mô khu vực). Dùng **Bản Mix** giúp mỗi câu thoại được minh họa bằng đúng công cụ trực quan mạnh nhất:
    * Câu mở đầu dẫn nguồn báo -> Hiện **Hồ sơ báo chí (`archive-doc`)** kèm ảnh chụp biểu đồ thật và con dấu đỏ để tạo uy tín tức thì trong 3 giây đầu.
    * Câu so sánh 2 doanh nghiệp/2 con số -> Hiện **Biểu đồ thanh ngang (`compare-bars`)**.
    * Câu kể diễn biến từ năm ngoái đến năm nay -> Hiện **Trục thời gian dọc (`vertical-timeline`)**.
    * Câu chốt con số ấn tượng -> Hiện **Đại tự quay số (`kinetic-type`)**.
    * Câu mở rộng ra khu vực Đông Nam Á / Thế giới -> Xoay **Quả địa cầu 3D (`globe-network`)**.
* 📰 **Lựa chọn Số 2 (Xây dựng nhận diện thương hiệu báo chí cổ điển): `Editorial Paper News` (`tiktok-shopee-editorial`)**
  * **Lý do:** Nếu sếp muốn kênh của mình có màu sắc riêng biệt hoàn toàn với các kênh TikTok nền đen thông thường, màu giấy kem `#EAE3D2` + chữ đỏ gạch `#D94126` + ảnh Polaroid giống hệt phong cách của `@exim.purchasing` và *The Economist*.
* 📊 **Lựa chọn Số 3 (Chuyên trị tin Tài chính / Chứng khoán / Thị phần): `Dark Data Charts` (`tiktok-shopee-darkdata`)**
  * **Lý do:** Nền tối làm nổi bật các thanh biểu đồ phát sáng xanh Cyan `#3FD0FF` và vàng `#FFC83D`, cực kỳ hợp với khán giả đầu tư tài chính, kinh doanh.

---

### 2. Đối với Video So Sánh Quốc Gia / Xuất Nhập Khẩu / Địa Chính Trị — Dùng `Globe 3D` như thế nào?

**Hoàn toàn chính xác như sếp nhận định:** Với các video nói về **so sánh giữa các quốc gia, thương mại quốc tế, xuất nhập khẩu, dòng chảy hàng hóa hay địa chính trị**, **`Globe 3D (`globe-network`)` là vũ khí đắt giá nhất!**

👉 **Cách hoạt động của `globe-network` khi so sánh các quốc gia:**
1. **Bay xuyên lục địa theo câu chuyện:** Sếp chỉ cần khai báo tọa độ `[kinh_độ, vĩ_độ]` của 2 quốc gia (`fromLonLat` và `toLonLat`). Quả địa cầu 3D sẽ tự động xoay góc máy từ Quốc gia A sang Quốc gia B, đồng thời bắn một đường cung vàng rực (`GlobeLine` + hạt sáng `GlobeTravel`) nối liền 2 nước.
2. **Đặt ghim số liệu trực tiếp lên lãnh thổ từng nước (`pins`):**
   * Ví dụ khi so sánh xuất khẩu Giày dép của **Trung Quốc** và **Việt Nam** sang **Mỹ**:
     * Ghim 1 tại **Trung Quốc `[116.4, 39.9]`**: Nhãn `"Trung Quốc"` — Phụ đề `"Thị phần giảm còn 33,8%"`
     * Ghim 2 tại **Việt Nam `[105.85, 21.03]`** (bật vòng sáng xung nhịp `haloKm: 380`): Nhãn `"Việt Nam"` — Phụ đề `"Vươn lên 40,2% (+6,4%)"`
     * Ghim 3 tại **Hoa Kỳ `[-77.03, 38.9]`**: Nhãn `"Thị trường Mỹ"` — Phụ đề `"Nhập khẩu 1,1 tỷ đôi"`
3. **Mẹo phối hợp đỉnh cao cho Video So Sánh Quốc Gia:**
   * **Cảnh 1 & Cảnh 5:** Dùng **`globe-network` (Quả địa cầu 3D)** để mở màn toàn cảnh thế giới và bay giữa các quốc gia.
   * **Cảnh 2:** Dùng **`compare-bars` (Biểu đồ thanh ngang)** để đặt cột số liệu của 2–4 quốc gia cạnh nhau cho khán giả so sánh độ dài ngắn tức thì.
   * **Cảnh 3:** Nếu có nhắc đến các tỉnh/thành trong nước (Hà Nội, Hải Phòng, Đà Nẵng, TP.HCM) hoặc các nước láng giềng (Lào, Campuchia, Thái Lan), chuyển sang **`vietnam-map` (Bản đồ địa lý)** để phóng cận cảnh khu vực Đông Dương.

---

## 🧩 CHI TIẾT 12 MẪU CẢNH ĐỒ HỌA (`visualSpec.kind`) ĐỂ LẮP GHÉP TỰ DO

Trong bất kỳ video nào (kể cả nền sáng `"theme": "editorial"` hay nền tối `"theme": "dark"`), sếp đều có thể trộn tự do **12 loại cảnh (`kind`)** đã được lập trình sẵn trong [`src/shared/editorial/EditorialNews.tsx`](file:///Users/detaunisex/create-video-v2.0/src/shared/editorial/EditorialNews.tsx):

| STT | Mã `visualSpec.kind` | Thuộc Style | Tác dụng hiển thị |
| :--- | :--- | :--- | :--- |
| **1** | `"hero-headline"` | Editorial / Chung | Ảnh/video B-roll 1/3 trên + Nhãn `kicker` + Tiêu đề lớn `headline` + Tem dấu đỏ `stamp` |
| **2** | `"big-stat"` | Editorial | Đại tự số đếm động (`fromValue` -> `value`) + Thẻ ảnh `polaroid` nghiêng đính biểu đồ trích nguồn |
| **3** | `"compare-bars"` | Dark Data / Chung | Biểu đồ thanh ngang so sánh từ 2–5 đối tượng/quốc gia theo tỷ lệ thật |
| **4** | `"strike-replace"` | Dark Data | Gạch đỏ ngang con số cũ (`from`) và bật sáng con số mới (`to`) ngay bên dưới |
| **5** | `"unit-grid"` | Dark Data | Lưới `total` biểu tượng (VD: 10 chấm tròn xếp 5×2) và tô sáng `count` chấm (VD: `6/10 ngành`) |
| **6** | `"progress-ring"` | Dark Data | Vòng tròn phần trăm (`0–100%`) tự động quay kim và đếm số ở tâm vòng tròn |
| **7** | `"globe-network"` | Globe 3D | Quả địa cầu 3D NASA xoay + đường bay nối `fromLonLat` -> `toLonLat` + các ghim quốc gia `pins` |
| **8** | `"vietnam-map"` | Satellite Map | Bản đồ Việt Nam (có Hoàng Sa, Trường Sa & láng giềng) + tuyến đường `routeCities` + `pins` |
| **9** | `"vertical-timeline"` | Timeline | Trục thời gian dọc gồm 3–4 sự kiện `events` (`date`, `title`, `detail`, `stat`, `highlight`) |
| **10** | `"archive-doc"` | Archive Plate | Tờ hồ sơ báo chí đính ảnh biểu đồ `chartSrc` + câu trích dẫn `quote` + nét khoanh đỏ & dấu `stampText` |
| **11** | `"kinetic-type"` | Kinetic Typography | Chữ động trung tâm với 3 chế độ `mode`: `"slot"` (quay số), `"slam"` (dập chữ), `"odometer"` (cuộn số) |
| **12** | `"outro-follow"` | Chung | Màn hình kết thúc tự động khoanh tròn logo kênh + mũi tên chỉ vào nút `THEO DÕI KÊNH` |

---

## 📂 CÁCH LẤY FILE THÀNH PHẨM & Ý NGHĨA 3 PHIÊN BẢN `.MP4`

Sau khi kết xuất xong một video (ví dụ mã video là `tiktok-shopee-mix`), toàn bộ file nằm trong thư mục **`out/tiktok-shopee-mix/`**:

### 1. Vì sao có 3 file `.mp4` trong thư mục `out/<id>/`?
Hệ thống xử lý hậu kỳ qua **3 bước chuyên biệt** để đảm bảo chất lượng âm thanh và hình ảnh cao nhất:
* 🎞️ **`<id>.mp4`** *(Bản gốc thô từ Remotion)*: Hình ảnh nét tuyệt đối nhưng âm lượng giọng đọc còn nhỏ (`~ -20 LUFS`). **Chỉ dùng làm file trung gian.**
* 🔊 **`<id>-loud.mp4`** *(Bản đã chuẩn hóa âm lượng EBU R128)*: Đã qua bộ lọc `loudnorm` 2 lượt của FFmpeg để nâng giọng đọc lên đúng chuẩn phát sóng **`-13.2 LUFS`**, giữ đỉnh âm thanh an toàn ở **`-1.5 dBFS`** (nghe to, ấm và rõ ngay cả khi mở loa điện thoại ngoài đường).
* 🚀 **`<id>-upload.mp4` ⭐ (BẢN CHÍNH THỨC ĐỂ ĐĂNG BÀI)**: Đóng gói từ bản `-loud.mp4` sang chuẩn H.264/AAC tương thích 100% với thuật toán của **TikTok, YouTube Shorts, Facebook Reels**, chuyển `moov atom` lên đầu file (`faststart`) và vượt qua **11 bài kiểm tra kỹ thuật tự động (`ffprobe`)**. **Khi đăng bài, sếp chỉ cần lấy duy nhất file `-upload.mp4` này!**

### 2. Các file đi kèm trong `out/<id>/`
* 🖼️ **`<id>-cover.png` & `.jpg`**: Ảnh bìa thiết kế riêng (đã căn chuẩn khung lưới trung tâm để không bị mất chữ trên trang cá nhân TikTok).
* 📝 **`caption.txt`**: Chứa sẵn Tiêu đề, Mô tả và bộ Hashtag chuẩn SEO để sếp copy/paste.
* 📌 **`pinned-comment.txt`**: Nội dung gợi ý để sếp ghim dưới phần bình luận đầu tiên kèm link nguồn bài báo.

---

## 🎙️ CÁCH ĐỔI GIỌNG ĐỌC (`VieNeu-TTS` Offline Miễn Phí 100%)

### Lựa chọn Chuỗi Cẩm Nang ⭐: Giọng Clone Nữ Trầm Ấm `Kim Ngân` & Giọng Chính Chủ `Dương Birken` (Đã đăng ký sẵn tên Preset)
Đã trích xuất, khử nhạc nền bằng AI và lưu mã hóa đặc trưng giọng vào [`public/voices/kim-ngan.wav`](file:///Users/detaunisex/create-video-v2.0/public/voices/kim-ngan.wav), [`public/voices/duong-birken.wav`](file:///Users/detaunisex/create-video-v2.0/public/voices/duong-birken.wav) & [`public/voices/voices_v3_turbo.json`](file:///Users/detaunisex/create-video-v2.0/public/voices/voices_v3_turbo.json):
```json
"voice": {
  "engine": "vieneu",
  "voice": "Kim Ngân",
  "tempo": 1
}
```
*(Hoặc đổi `"voice": "Dương Birken"` khi muốn dùng giọng nam chính chủ).*

### Lựa chọn A: Dùng giọng Clone từ video mẫu `@exim.purchasing`
```json
"voice": {
  "engine": "vieneu",
  "voice": "public/voices/exim-ref.wav",
  "tempo": 1
}
```

### Lựa chọn B: Clone bất kỳ giọng BTV nào sếp thích (Chỉ cần 5–8 giây âm thanh)
1. Cắt 1 đoạn âm thanh sạch (không lẫn nhạc nền, dài khoảng **5 đến 8 giây**) lưu vào thư mục [`public/voices/ten-giong-moi.wav`](file:///Users/detaunisex/create-video-v2.0/public/voices).
2. Nhắn em Vy: *"Đổi giọng mặc định sang file `public/voices/ten-giong-moi.wav` cho anh"*.

### Lựa chọn C: Dùng 25 giọng Tiếng Việt chuẩn phòng thu có sẵn trong `VieNeu-TTS`
| Tên giọng (`voice`) | Giới tính & Vùng miền | Phong cách phù hợp |
| :--- | :--- | :--- |
| **`Thiện Minh`** ⭐ | Nam · Miền Bắc | Kể chuyện, phân tích sâu, trầm ấm |
| **`Minh Đức`** | Nam · Miền Bắc | **Tin tức thời sự, kinh tế, đanh thép** |
| **`Minh Triết`** | Nam · Miền Nam | **Tin tức thị trường, hiện đại** |
| **`Mai Anh`** ⭐ | Nữ · Miền Bắc | **Bản tin tài chính, điểm báo nhanh** |
| **`Thùy Dung`** ⭐ | Nữ · Miền Nam | **Bản tin kinh doanh, nhẹ nhàng rõ chữ** |
| **`Hải Đăng`** ⭐ | Nam · Miền Bắc | Tự nhiên, gần gũi |
| **`Thái Sơn`** | Nam · Miền Nam | Kể chuyện chuyên sâu |

---

## 🛡️ QUY TẮC CHỐNG BÓP TƯƠNG TÁC FYP & KIỂM DUYỆT OCR (`§1c` · `fypSuppressedWords`)

Hệ thống AI của TikTok, YouTube Shorts và Reels quét đồng thời **4 bề mặt**: **(1) Chữ trên Ảnh bìa (Cover OCR)**, **(2) Chữ trên khung hình video (đặc biệt 3 giây đầu)**, **(3) Giọng đọc Speech-to-Text + Phụ đề**, và **(4) Caption / Hashtag**. Lệnh `bun run lint <id>` đã được tích hợp bộ quét tự động cả 4 bề mặt này từ [`docs/soul/thresholds.json`](file:///Users/detaunisex/create-video-v2.0/docs/soul/thresholds.json) để chặn lỗi ngay từ trong trứng nước:

| Nhóm chủ đề | Từ khóa nhạy cảm bị chặn (`fypSuppressedWords`) | Cách diễn đạt thay thế an toàn & chuẩn xác |
| :--- | :--- | :--- |
| **An toàn, giao thông, tai nạn** | `"tử vong"`, `"chết người"`, `"chết chóc"`, `"xác chết"`, `"thi thể"`, `"máu me"`, `"đẫm máu"`, `"thảm khốc"` | `"không qua khỏi"`, `"rủi ro nguy hiểm tính mạng"`, `"ca chấn thương nặng nhất"`, `"ngộ nhận đắt giá"` |
| **Ảnh bìa & 3 giây đầu (Hook)** | Khẳng định tang tóc (`"60% TỬ VONG GHẾ SAU"`, `"CỨU MẠNG"`) | Câu hỏi mở tò mò (*Curiosity Gap*): `"NGỒI GHẾ SAU Ô TÔ / CÓ CẦN CÀI DÂY?"`, `"ĐẮT GIÁ CỠ NÀO?"`, `"CHỈ MẤT 2 GIÂY"` |
| **Y tế, giấc ngủ, dinh dưỡng** | `"chữa khỏi 100%"`, `"trị dứt điểm 100%"`, `"thần dược"`, `"thuốc tiên"`, `"cam kết khỏi bệnh"` | `"hỗ trợ cải thiện"`, `"giảm X% nguy cơ theo nghiên cứu"`, `"khuyến nghị lâm sàng"` |
| **Tâm lý & sức khỏe tinh thần** | `"tự tử"`, `"tự sát"`, `"quyên sinh"`, `"rạch tay"`, `"nhảy cầu"` | `"khủng hoảng tâm lý nghiêm trọng"`, `"tổn thương tinh thần"`, `"cần hỗ trợ chuyên môn"` |
| **Tài chính & điều hướng ngoài luồng** | `"làm giàu nhanh"`, `"x10 tài khoản"`, `"cam kết lợi nhuận"`, `"nhắn tin zalo"`, `"bấm vào link bio"` | `"tỷ suất sinh lời thực chứng (ROI)"`, `"tối ưu chi phí"`, `"đọc trọn bộ miễn phí tại cẩm nang"` |

* **Lưu ý bố cục Ảnh bìa (`Cover.tsx`):** Không bao giờ dùng dấu chấm lách chữ (`t.ử v.ong`) vì vừa xấu thương hiệu vừa vẫn bị AI nhận diện. Luôn giữ trống góc dưới bên trái của dải cắt `1:1.29` (`y > 1420`) để không đè lên biểu tượng **`▷ Lượt xem`** trên trang hồ sơ TikTok (`EditorialChannelBadge` bản `cover` đã được neo chuẩn ở `top = 1030`).

---

## 🎯 QUY TẮC "RAZOR HOOK 3 GIÂY" (`§1d` — TỐI ƯU GIỮ CHÂN ĐẦU VIDEO)

Trên TikTok For You và YouTube Shorts, **65–75% lượt vuốt bỏ xảy ra trong `0.0s – 3.0s` đầu tiên**. Hệ thống `bun run lint` đã tích hợp khóa cứng 3 chỉ số cho mọi tập mới:

1. **Câu mở đầu ≤ `16` từ hiển thị (`hookFirstSentenceMaxWords`, ~2.0–3.2 giây):** Vào thẳng nghịch lý, con số giật mình hoặc điểm mù giác quan ngay hơi thở đầu tiên.
2. **Toàn bộ cảnh `hook` ≤ `26` từ hiển thị (`hookMaxWords`) và ≤ `6.0` giây (`hookMaxSeconds`):** Chạm đúng mâu thuẫn là cắt sang Cảnh 2 ngay để giữ nhịp thị giác.
3. **Cấm mở bài rào đón hoặc đọc tên cơ quan/báo cáo trong `hook` (`hookOnlyPhrases`):** Không dùng *"Theo báo cáo..."*, *"Nghiên cứu chỉ ra..."*, *"Nhiều người thường nghĩ..."*. Đưa nguồn (`NHTSA`, `Cochrane`, `JAMA`, `CDC`) lên nhãn khung hình (`source`), còn giọng đọc đánh thẳng vào tình huống sát sườn.
4. **Công thức Hook Đặc Trưng Kênh `@duongbirken` (Phương án A — `Lời khuyên Tựa đề 2s + Cú bẻ góc 2,5s`):**
   - **Nhịp 1 (Câu 1 — 0 đến ~2s, `7–12` từ):** Đọc thẳng lời khuyên hành động lấy từ Tựa đề mục trong Ebook *Cẩm nang Sống Đáng Giá* (VD: *"Luôn đội mũ bảo hiểm khi đi xe máy."*, *"Hãy lắp đầu báo khói, báo cháy cho nhà bạn."*). Khung hình Cảnh 1 và Ảnh bìa hiển thị đồng bộ lời khuyên này kèm nhãn `MỤC #XX · CẨM NANG SỐNG ĐÁNG GIÁ`.
   - **Nhịp 2 (Câu 2 — ~2 đến ~5s, `10–15` từ):** Bồi ngay câu thứ hai mở đầu bằng **"Nhưng..."** hoặc **"Vì..."** kèm điểm mù/nghịch lý/con số thực chứng để khóa chân người xem trước khi họ kịp nghĩ *"Biết rồi!"* (VD: *"Nhưng đội mũ thời trang hoặc quên cài quai là 3 lỗ hổng đắt giá."*, *"Vì khi cháy đêm, mùi khói không đánh thức bạn dậy như bạn nghĩ."*).
5. **Giọng đọc & Quy tắc đặt tên thư mục chốt cố định cho Series *Cẩm nang Sống Đáng Giá (`#howtolivebetter`)*:**
   - **Mã thư mục & File (`§13` — Cách 1):** Luôn đặt số thứ tự 3 chữ số ở đầu (`001-cam-nang-<slug>` đến `785-cam-nang-<slug>`, ví dụ: `001-cam-nang-day-an-toan`, `002-cam-nang-mu-bao-hiem`, `003-cam-nang-bao-khoi-khi-co`, `004-cam-nang-an-toan-bep-gas`).
   - **Voice preset:** `"Exim"` (`{"engine": "vieneu", "voice": "Exim", "tempo": 1}`) — giọng nam BTV bản tin sắc bén, rõ chữ, đã đăng ký sẵn vector giọng đọc trong [`public/voices/voices_v3_turbo.json`](file:///Users/detaunisex/create-video-v2.0/public/voices/voices_v3_turbo.json) từ mẫu [`public/voices/exim-ref.wav`](file:///Users/detaunisex/create-video-v2.0/public/voices/exim-ref.wav).
   - **Nhận diện kênh cố định:** Logo [`public/img/brand/duong-birken-logo.jpg`](file:///Users/detaunisex/create-video-v2.0/public/img/brand/duong-birken-logo.jpg), handle `@duongbirken`, hashtag bắt buộc `#howtolivebetter`.
   - **Hệ thống Tranh Minh Họa Editorial & 5 Style Ảnh Bìa (`EditorialCoverCard` — `§5` & `§10`):**
     - Mỗi tập phải có **bộ 3–4 tranh minh họa vector Editorial 16:9** (`public/img/<NNN-id>/*.jpg`, tông giấy kem `#F4EFE2`/`#EAE3D2`, đỏ gạch `#D94126`, xanh cổ vịt `#1E5B53`, nét mực `#141414`, **tuyệt đối không chèn chữ trong ảnh**).
     - **Trong các cảnh video (`scene-specs.json`):** Gắn `illustrationSrc` cho `kinetic-type` (`hook`) và `strike-replace` (`payoff`), `chartSrc` cho `archive-doc`, và `compareImgSrc` cho `split-compare`.
     - **Trên Ảnh bìa (`Cover.tsx` / `EditorialCoverCard`):** Hỗ trợ đầy đủ **5 mẫu ảnh bìa (`C1` – `C5`)** nằm gọn trong dải cắt `1:1.29` (`COVER_BAND = 263..1657`, chừa trống `y > 1420` né bộ đếm lượt xem TikTok):
       - **`C4: "hero-bleed"` ⭐ *(Mặc định cho Workflow Tin tức `/create-news`)*:** Khung ảnh báo chí thực tế ở nửa trên kèm pill số liệu vàng (`#FFC83D`), giao thoa với thẻ tiêu đề nền đen viền đỏ (`#141414` + `#D94126`) chữ trắng – vàng kim (`docs/assets/covers/cover-c4-hero-bleed.png`).
       - **`C1: "polaroid"` *(Tùy chọn cho `/howtolivebetter` — Hướng dẫn thao tác)*:** Báo chí cổ điển nửa trên + Khung `EditorialPolaroid` nghiêng `-1.1°` ở `top = 950` (`docs/assets/covers/cover-c1-polaroid.png`).
       - **`C2: "split-vs"` *(Tùy chọn cho `/howtolivebetter` — Đối đầu Đúng/Sai)*:** Khung tranh minh họa ở giữa + Huy hiệu tròn **`VS`** đen-vàng + 2 thẻ đối lập Trái đỏ (`✕ SAI LẦM`) vs Phải xanh cổ vịt (`✓ CHUẨN SỐNG ĐÁNG GIÁ`) (`docs/assets/covers/cover-c2-split-vs.png`).
       - **`C3: "dossier-stamp"` *(Tùy chọn cho `/howtolivebetter` — Hồ sơ kiểm chứng & Dấu mộc đỏ)*:** Toàn bộ vùng trung tâm đóng khung như một tờ hồ sơ kiểm chứng viền đen `5px` kèm tranh minh họa, trích dẫn serif và con dấu mộc đỏ đóng nghiêng (`docs/assets/covers/cover-c3-dossier-stamp.png`).
       - **`C5: "stat-spotlight"` *(Tùy chọn cho `/howtolivebetter` — Vòng tròn số liệu & 3 Quy tắc vàng)*:** Thẻ trung tâm có biểu đồ vòng tròn tiến độ SVG (`290×290`) ôm con số thống kê lớn + tranh minh họa + hộp 3 gạch đầu dòng `✓` (`docs/assets/covers/cover-c5-stat-spotlight.png`).

---

## 🧭 BẢN ĐỒ HỆ THỐNG WORKFLOW & SKILL TOÀN DIỆN (A–Z)

Hệ thống của sếp hiện được trang bị **2 Master Workflow tự động hóa đầu-cuối**, **12 Skill sản xuất video chuyên sâu** (trong [`.claude/skills/`](file:///Users/detaunisex/create-video-v2.0/.claude/skills) — đồng bộ qua symlink [`.agents/skills/`](file:///Users/detaunisex/create-video-v2.0/.agents/skills)) và **4 Skill kỹ thuật phần mềm toàn cục** (trong [`~/.gemini/config/skills/`](file:///Users/detaunisex/.gemini/config/skills)):

### I. Hai Master Workflow Chủ Lực (Trong [`.agents/workflows/`](file:///Users/detaunisex/create-video-v2.0/.agents/workflows))

| Lệnh gọi nhanh | File Workflow & Skill đi kèm | Đầu vào (Input) | Quy trình tự động 4 bước & Đầu ra (Output) |
| :--- | :--- | :--- | :--- |
| **`/howtolivebetter`** | • Workflow: [`howtolivebetter.md`](file:///Users/detaunisex/create-video-v2.0/.agents/workflows/howtolivebetter.md)<br>• Skill: [`sk-howtolivebetter`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-howtolivebetter/SKILL.md)<br>• Script: [`fetch_cam_nang_entry.py`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-howtolivebetter/scripts/fetch_cam_nang_entry.py) | Số thứ tự mục sách (`#001`..`#785`) từ trang Ebook `https://duongbirken.deta.vn/cam-nang` | **1.** Chạy `fetch_cam_nang_entry.py` lấy nội dung & nguồn pháp lý/y khoa ghi vào `facts.json`.<br>**2.** Gọi `image-generator` vẽ **3–4 tranh vector Editorial 16:9** (không chứa chữ) lưu vào `public/img/<NNN-id>/`.<br>**3.** Khởi tạo `<NNN>-cam-nang-<slug>`, viết Hook **Phương án A**, tổng hợp giọng nam **`Exim`** (`tempo: 1`), kiểm duyệt `0` từ khóa nhạy cảm FYP/OCR.<br>**4.** Gắn khung `EditorialPolaroid` (`top = 950`) lên Ảnh bìa + gắn tranh vào 3–5 cảnh video, mở kiểm tra từng file `still-*.png`, xuất `-upload.mp4` (`-13 LUFS`). |
| **`/create-news`** | • Workflow: [`create-news.md`](file:///Users/detaunisex/create-video-v2.0/.agents/workflows/create-news.md)<br>• Skill: [`sk-article`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-article/SKILL.md)<br>• Script: [`fetch_article_images.py`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-article/scripts/fetch_article_images.py) | Bài viết phân tích sẵn có (Facebook post, bài nhận định) + Danh sách link báo nguồn (*VnExpress*, *CafeF*, *Tuổi Trẻ*, *The Investor*...) | **1.** Chạy `fetch_article_images.py` tải toàn bộ ảnh báo gốc độ phân giải cao (vượt chống hotlink `vnecdn.net`).<br>**2.** Ghép 5 tấm bằng chứng chuẩn tỷ lệ khung chứa (`cover-news-collage.jpg`, `scene1-dossier-news.jpg`, `scene2-housing-news.jpg`, `scene3-export-news.jpg`, `scene5-rd-news.jpg`) chừa lề an toàn `48–52px` chống cắt chữ khi zoom.<br>**3.** Lắp ghép 6 cảnh **Combo Mix Nhóm A** (`archive-doc` -> `compare-bars` -> `split-compare` -> `globe-network`/`vietnam-map` -> `vertical-timeline` -> `outro-follow`), đặt logo `duongbirken` góc trên trái (`top: 174`) và giọng **`Exim`**.<br>**4.** Mở kiểm tra đủ 6 ảnh tĩnh + Ảnh bìa trước khi xuất `-upload.mp4` (`-13.2 LUFS`). |

---

### II. Giải Thích Chi Tiết 12 Skill Sản Xuất Video (Trong [`.claude/skills/`](file:///Users/detaunisex/create-video-v2.0/.claude/skills))

Mỗi skill đảm nhận đúng một mắt xích chuyên môn và tuân thủ bộ luật gốc tại [`SOUL.md`](file:///Users/detaunisex/create-video-v2.0/SOUL.md):

| STT | Tên Skill | File `SKILL.md` | Quy tắc `SOUL.md` áp dụng | Chức năng chi tiết & Khi nào kích hoạt |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **`sk-howtolivebetter`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-howtolivebetter/SKILL.md) | `§1c`, `§1d`, `§4`, `§5`, `§10`, `§13` | **Skill chủ lực cho Series *Cẩm nang Sống Đáng Giá (`001`..`785`)*:** Quản lý đặt tên 3 chữ số (`NNN-cam-nang-<slug>`), Hook 2 nhịp Phương án A, giọng `Exim`, bộ 3–4 tranh minh họa vector Editorial trên Ảnh bìa Polaroid và trong video. |
| **2** | **`sk-article`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-article/SKILL.md) | `§1d`, `§4`, `§5`, `§7`, `§10` | **Skill chủ lực cho Video Bài Viết + Nguồn Báo Chí:** Tự động tải ảnh thật từ link báo, đóng khung 5 tấm bằng chứng chống cắt chữ khi zoom, dàn dựng 6 cảnh Combo Mix Nhóm A và gắn thương hiệu `duongbirken` góc trên trái. |
| **3** | **`sk-pipeline`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-pipeline/SKILL.md) | Toàn bộ `§1`..`§13` | **Nhạc trưởng điều phối 14 bước chuẩn của `shorts-kit`:** Dùng khi làm một video kiến thức độc lập từ ý tưởng mới hoặc cắt dựng từ file video/ghi âm quay sẵn (`bun run from <file>`). |
| **4** | **`sk-promo`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-promo/SKILL.md) | [`docs/promo/`](file:///Users/detaunisex/create-video-v2.0/docs/promo/README.md) | **Sản xuất TVC Quảng cáo, Ra mắt sản phẩm & Video ngang `16:9`:** Dựng nhịp theo nhạc (`bun run beats`), giao diện Knowns UI hoặc trưng bày sản phẩm (như bộ 4 góc truyền thông giày y khoa Tidu). |
| **5** | **`sk-brief`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-brief/SKILL.md) | `§1`, `§2`, `§5` | **Lập đề cương (`briefs/<id>.md`) & Chọn cấu trúc kể chuyện (`flow A..T`):** Chốt câu hỏi trung tâm, chọn loại hình ảnh minh họa và kiểm tra bản quyền ảnh trước khi viết kịch bản. |
| **6** | **`sk-facts`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-facts/SKILL.md) | `§9` ([`07-facts.md`](file:///Users/detaunisex/create-video-v2.0/docs/soul/07-facts.md)) | **Kiểm chứng dữ kiện & Quản trị Sổ cái (`facts.json`, `sources.json`):** Mọi con số đọc lên hoặc hiện trên màn hình đều phải có bản ghi `verified` kèm nguồn gốc rõ ràng; kiểm tra bằng `bun run facts`. |
| **7** | **`sk-narration`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-narration/SKILL.md) | `§1c`, `§1d`, `§3`, `§4` | **Viết lời bình (`narration.json`), Tổng hợp TTS & Kiểm duyệt `lint`:** Chuyển số thành chữ tiếng Việt để TTS đọc mượt, ánh xạ lại thành chữ số gọn trên phụ đề qua `spelling`, chỉnh phát âm tên riêng qua `pronounce`, chạy `bun run tts` và `bun run lint`. |
| **8** | **`sk-style`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-style/SKILL.md) | `§3b`, `§3c`, `§3d` | **Biên tập & Chuốt sắc văn phong nói:** Cắt câu dài quá 45 từ, loại bỏ từ sáo rỗng kiểu AI, đặt chủ ngữ lên đầu mỗi cảnh mới và giữ lực căng (*tension*) xuyên suốt giữa các cảnh. |
| **9** | **`sk-scene`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-scene/SKILL.md) | `§5`, `§6`, `§7`, `§12` | **Dựng cảnh Remotion & Kiểm tra khung hình tĩnh (`still`):** Căn thời lượng tự động từ `voice.json`, giữ toàn bộ chữ nằm gọn trong vùng an toàn (`SafeZones`), kết xuất ảnh tĩnh `bun run still` và mở xem trực tiếp từng ảnh trước khi render. |
| **10** | **`sk-render`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-render/SKILL.md) | `§8`, `§11` | **Kết xuất MP4, Chuẩn hóa âm lượng & Encode chuẩn nền tảng:** Chạy `bun run render` -> `bun run normalize` (`-13 LUFS`, đỉnh `-1.5 dBFS`) -> `bun run encode` (`yuv420p`, dải màu `tv`, BT.709, `48 kHz`, `faststart`) và hậu kiểm bằng `ffprobe`. |
| **11** | **`sk-handoff`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-handoff/SKILL.md) | `§10`, `§11` | **Đóng gói bàn giao xuất bản (`out/<id>/`):** Xuất ảnh bìa `Cover.tsx` (kiểm tra độ rõ ở kích thước lưới hồ sơ `200px`), tạo `caption.txt` (nêu trước lưu ý dữ liệu) và `pinned-comment.txt` (ghi nguồn trích dẫn). |
| **12** | **`sk-improve`** | [`SKILL.md`](file:///Users/detaunisex/create-video-v2.0/.claude/skills/sk-improve/SKILL.md) | `SOUL.md` & `thresholds.json` | **Cập nhật & Tối ưu quy tắc kênh:** Khi sếp muốn thay đổi quy chuẩn chung của kênh (như đổi giọng mặc định, thêm quy tắc đặt tên, chỉnh ngưỡng độ dài câu/hook), skill này sẽ cập nhật đồng bộ `SOUL.md`, `thresholds.json` và ghi vào bảng `Change log`. |

---

### III. Bộ 4 Skill Kỹ Thuật Phần Mềm Toàn Cục (Trong [`~/.gemini/config/skills/`](file:///Users/detaunisex/.gemini/config/skills))

Bên cạnh bộ skill sản xuất video, máy của sếp còn có sẵn 4 skill toàn cục phục vụ phát triển ứng dụng Desktop/Web:
1. **[`desktop-ux-and-architecture-lessons`](file:///Users/detaunisex/.gemini/config/skills/desktop-ux-and-architecture-lessons/SKILL.md):** Sổ tay kiến trúc UX, cập nhật ngầm OTA, mã hóa phần cứng `enc:v1:` và giao diện song ngữ Việt/Anh.
2. **[`performance-and-security-audit`](file:///Users/detaunisex/.gemini/config/skills/performance-and-security-audit/SKILL.md):** Quy trình kiểm toán hiệu năng & bảo mật 5 vòng trước khi phát hành phần mềm.
3. **[`project-introduce-generator`](file:///Users/detaunisex/.gemini/config/skills/project-introduce-generator/SKILL.md):** Tự động quét mã nguồn và viết sách trắng giới thiệu dự án 10 chương (`info/Introduce_<ProjectName>.md`).
4. **[`release-and-media-pipeline`](file:///Users/detaunisex/.gemini/config/skills/release-and-media-pipeline/SKILL.md):** Tự động đóng gói bản cài đặt đa nền tảng (`.dmg`/`.exe`), chụp ảnh/quay video demo tự động và dựng Landing Page.

---

## ⚡ BẢNG LỆNH TERMINAL NHANH & TRẠNG THÁI PHIÊN BẢN 2.0

* **Phiên bản lõi `shorts-kit`:** Đã cập nhật 100% lên bản mới nhất **`v2.0.0`** (commit [`828e12000cdedf2eb3518e4328a0dacaaa3a3099`](https://github.com/howznguyen/shorts-kit/commit/828e12000cdedf2eb3518e4328a0dacaaa3a3099)) bao gồm:
  * Pipeline `sk-promo` (`bun run beats`, `bun run voice`, cutdowns 16:9 / 9:16).
  * Thư viện **161 thẻ chuyển động (`docs/shots/`)** + hiệu ứng âm thanh SFX (`docs/shots/sfx/`).
  * Bộ công cụ **3D (`src/shared/three/`, `src/shared/motion/iso.tsx`)** và trình dựng mô hình Blender (`bun run model`).
  * Giao diện **Preview Dashboard (`http://127.0.0.1:7788/`)** viết trên nền Knowns UI hỗ trợ xem trên điện thoại qua Wi-Fi (`bun run preview --lan`).

Luôn chạy dòng kích hoạt đường dẫn `bun` trước nếu Terminal mới mở:
```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:$PATH"
```

| Thao tác | Câu lệnh |
| :--- | :--- |
| **Mở bảng Preview Dashboard (Web UI)** | `bun run preview` *(mở `http://127.0.0.1:7788`)* |
| **Chạy trọn gói A–Z cho cả lô tin tức** | `bun scripts/news-batch.ts briefs/tiktok-shopee-groupA-and-mix.json --build` |
| **Chỉ tạo/cập nhật giọng đọc TTS** | `bun run tts tiktok-shopee-mix --force` |
| **Kiểm tra lỗi kịch bản & vùng an toàn** | `bun run lint tiktok-shopee-mix` |
| **Xuất ảnh chụp thử 1 khung hình** | `bun run still tiktok-shopee-mix --frame=580` |
| **Render riêng file MP4** | `bun run render tiktok-shopee-mix` |
| **Render riêng ảnh bìa Cover** | `bun run cover tiktok-shopee-mix` |
| **Chuẩn hóa âm lượng (-13.2 LUFS) & Encode** | `bun run normalize tiktok-shopee-mix && bun run encode tiktok-shopee-mix` |
