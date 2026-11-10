# 001-cam-nang-day-an-toan: Ngồi ghế sau ô tô có cần cài dây an toàn? (Mục #1 — Sống Đáng Giá)

## The idea in one sentence

After watching, the viewer can say: "Ngồi ghế sau ô tô hay taxi mà không cài dây vẫn chiếm tới 60% ca không qua khỏi ở hàng ghế thứ hai, trong khi chỉ mất 2 giây và 0 đồng để giảm 45–60% rủi ro nguy hiểm tính mạng và tránh mức phạt tới 1 triệu đồng."

The question the hook asks (and the payoff answers): Ngồi hàng ghế sau đã có ghế trước che chắn thì bỏ qua dây an toàn có thực sự vô hại không?

## Flow

- **Chosen:** `D` (*Side by side*). Why this fact has this shape: Đặt niềm tin chủ quan phổ biến ("ngồi ghế sau không cần thắt dây") đối diện trực tiếp với số liệu đo lường tai nạn thực tế, khung xử phạt pháp luật Việt Nam và phép tính ROI 0 đồng · 2 giây.
- **Rejected shape:** `A` (*Three reasons*). Why it lost: Đếm "Lý do số 1, 2, 3 hãy thắt dây an toàn" nghe giống bài tuyên truyền sách giáo khoa, làm người xem vuốt qua ngay từ 3 giây đầu.
- What replaces spoken numbering: Cặp đối chiếu niềm tin vs thực chứng qua từng tầng (Mỹ → Hiệu quả bảo vệ → Quy mô Việt Nam → Luật hiện hành → Bàn cân ROI).
- The moment: Hành khách bước lên hàng ghế sau taxi/ô tô và bỏ qua thao tác kéo dây chỉ mất 2 giây (`f-0022`, `f-0026`).

## Visuals per scene

`visual` in `narration.json`: `["text-as-image", "archive-plate"]`

| Scene | What the voice says (gist) | On screen | Visual type | On-frame text (data only) | Answers which question |
| --- | --- | --- | --- | --- | --- |
| `hook` | Ngồi ghế sau tưởng an toàn nhưng chiếm 60% ca không qua khỏi bỏ cài dây | Đại tự dập con số 60% trên nền giấy báo + badge `@duongbirken · #howtolivebetter` | `text-as-image` | `60%` | Hàng ghế sau không cài dây rủi ro cỡ nào? |
| `impact-bars` | Mức giảm rủi ro nguy hiểm tính mạng trên xe con và xe bán tải | Biểu đồ 3 thanh ngang NHTSA & WHO | `text-as-image` | `45% · 50% · 60%` | Dây an toàn bảo vệ thực tế bao nhiêu phần trăm? |
| `vietnam-scale` | Quy mô va chạm giao thông tại Việt Nam năm 2025 | Trục đối chiếu 3 tầng thống kê Bộ Công an & WHO/WB | `text-as-image` | `18.615 vụ · 10.527 ca · GẤP ~3×` | Rủi ro giao thông tại Việt Nam lớn đến mức nào? |
| `law-archive` | Luật TTATGT 2024 và mức phạt Nghị định 168 cho ghế sau | Tờ hồ sơ pháp luật kèm con dấu đỏ | `archive-plate` | `Khoản 2 Điều 10 · 800K–1TR` | Không cài dây ghế sau ở Việt Nam bị phạt bao nhiêu? |
| `payoff` | Phép tính ROI Sống Đáng Giá: 0 đồng và 2 giây | Gạch bỏ thói quen cũ, bật sáng tỷ suất ROI | `text-as-image` | `2 GIÂY · 0 ĐỒNG` | Cái giá phải bỏ ra để đổi lấy sự an toàn này là gì? |
| `share` | Gửi cho người thân hay đi taxi/ngồi ghế sau quên cài dây | Avatar kênh `@duongbirken` + thẻ `#howtolivebetter` · Mục #01 / 785 | `text-as-image` | `@DUONGBIRKEN · #HOWTOLIVEBETTER` | Ai cần xem video này và theo dõi chuỗi video ở đâu? |

## Facts

| Fact id | Claim (short) | Status | Scene | Caveat / must pre-empt |
| --- | --- | --- | --- | --- |
| `f-0022` | Tỷ lệ tử vong hàng ghế thứ 2 không thắt dây tại Mỹ | `verified` | `hook`, `share` | Tính trên nhóm xác định được tình trạng dây an toàn |
| `f-0023` | Mức giảm nguy cơ thương tích chí mạng (NHTSA & WHO) | `verified` | `impact-bars` | Ước tính từ CSDL tai nạn (Kahane 2015), không phải RCT |
| `f-0024` | Số vụ và số người mất do TNGT tại Việt Nam năm 2025 | `verified` | `vietnam-scale` | Số sơ bộ Bộ Công an; ước tính WHO/WB cao gấp ~3 lần do tính 30 ngày |
| `f-0025` | Nghĩa vụ thắt dây và mức phạt theo Luật TTATGT 2024 & NĐ 168 | `verified` | `law-archive` | Áp dụng tại những vị trí có trang bị dây đai an toàn |
| `f-0026` | Chi phí tài chính và thời gian thao tác cài dây | `verified` | `payoff` | Khoảng 2 giây mỗi lần lên xe |

## Images, footage, music

| Asset | Source id | Licence | Attribution required? | On-frame provenance | Status |
| --- | --- | --- | --- | --- | --- |
| Vector editorial graphics | `s-0012` | First-party vector UI | No | Source cited per scene | checked |
| `public/img/brand/duong-birken-logo.jpg` | `s-0013` | First-party channel logo/avatar (`@duongbirken`), all rights owned by user | No | `@duongbirken · #howtolivebetter` badge | checked |

## Voice

- Engine: `vieneu` (`v3turbo`, 48 kHz)
- Voice: `Dương Birken` (cloned & neural-denoised from `@giaykechuyen25`, own voice of Dương Birken)
- Tempo: `1.0`, pauses: `line 0.4s`, `scene 0.75s`, `outroHold 3s`
- Strong words used: `0`

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
| | | | | |
