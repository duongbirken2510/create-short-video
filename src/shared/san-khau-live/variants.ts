import type {Palette} from "../theme";

/**
 * Cinema Dark-Mode Palette for 9:16 Full-Bleed Gameplay (`PortraitHub.tsx`):
 * Activates thick black-stroked white captions with Golden Yellow `#FACC15` active-word highlight in `Captions.tsx`.
 */
export const HUB_DARK_PALETTE: Palette = {
  bg: "#090D1A",
  deep: "#111827",
  surface: "#1E293B",
  accent: "#FACC15",
  accentSoft: "#E2E8F0",
  warn: "#F59E0B",
  bad: "#EF4444",
  good: "#10B981",
  text: "#FFFFFF",
  muted: "#CBD5E1",
};

/**
 * Clean Studio Palette for 16:9 Widescreen YouTube (`LandscapeHub.tsx`):
 * Activates crisp white-stroked captions with Live Crimson `#E11D48` active-word highlight.
 */
export const HUB_PALETTE: Palette = {
  bg: "#F4F7F5",
  deep: "#FFE4E6",
  surface: "#0F172A",
  accent: "#E11D48",
  accentSoft: "#475569",
  warn: "#D97706",
  bad: "#DC2626",
  good: "#0D9488",
  text: "#111827",
  muted: "#64748B",
};

export interface SanKhauHookVariant {
  id: "p1" | "p2" | "p3" | "p4" | "p5";
  kicker: string;
  painLines916: [string, string];
  turnLines916: [string, string];
  painPill916: string;
  turnPill916: string;
  lines169: [string, string];
  beforeTag: string;
  beforeTitle: string;
  beforeBody: string;
  afterTag: string;
  afterTitle: string;
  afterBody: string;
  coverBadge: string;
  coverLines: [string, string, string];
}

export const SAN_KHAU_VARIANTS: Record<SanKhauHookVariant["id"], SanKhauHookVariant> = {
  p1: {
    id: "p1",
    kicker: "GIẢI PHÁP GIỮ MẮT XEM CHO SELLER",
    painLines916: ["LIVE BÁN HÀNG", "KHUNG CHAT IM LẶNG?"],
    turnLines916: ["MỞ NGAY KHO GAME LIVE", "GIỮ KHÁCH XEM GIỎ HÀNG!"],
    painPill916: "✕ Khách ghé 2 giây thấy vắng là lướt đi ngay",
    turnPill916: "🔥 Cả phòng đua Top giữ khách ở lại xem Shop!",
    lines169: ["LIVE BÁN HÀNG CHAT IM LẶNG?", "KHO GAME GIỮ KHÁCH XEM SHOP"],
    beforeTag: "PHÒNG LIVE VẮNG KHÁCH",
    beforeTitle: "Khung chat đứng im",
    beforeBody: "Khách ghé 2 giây thấy vắng là lướt qua giỏ hàng",
    afterTag: "SÂN KHẤU LIVE TỰ ĐỘNG",
    afterTitle: "Giữ khách ở lại xem Shop",
    afterBody: "Kho game mở rộng liên tục đẩy đề xuất phiên bán",
    coverBadge: "GIẢI PHÁP KÉO MẮT XEM CHO SELLER",
    coverLines: ["KHUNG CHAT IM LẶNG?", "KHO GAME TƯƠNG TÁC", "GIỮ KHÁCH XEM SHOP"],
  },
  p2: {
    id: "p2",
    kicker: "XÂY KÊNH MỞ GIỎ HÀNG TỰ ĐỘNG",
    painLines916: ["CHƯA ĐỦ 1.000 FOLLOW", "ĐỂ MỞ GIỎ HÀNG SHOP?"],
    turnLines916: ["KÉO TƯƠNG TÁC TỰ ĐỘNG", "KHÔNG CẦN LỘ MẶT!"],
    painPill916: "✕ Ngồi không trước ống kính chẳng biết nói gì",
    turnPill916: "🔥 Kéo bình luận & lượt theo dõi tự nhiên mỗi ngày!",
    lines169: ["CHƯA ĐỦ 1.000 FOLLOW MỞ SHOP?", "KÉO TƯƠNG TÁC KHÔNG LỘ MẶT"],
    beforeTag: "KÊNH AFFILIATE MỚI",
    beforeTitle: "Chưa đủ Follow mở Shop",
    beforeBody: "Ngồi không trước ống kính chẳng biết nói gì giữ khách",
    afterTag: "SÂN KHẤU LIVE TỰ ĐỘNG",
    afterTitle: "Tăng Follow & Bình luận",
    afterBody: "Không cần lộ mặt vẫn hút người xem theo dõi mỗi ngày",
    coverBadge: "BÍ QUYẾT CÁN MỐC 1.000 FOLLOW",
    coverLines: ["KÉO ĐỦ 1.000 FOLLOW", "MỞ GIỎ HÀNG NHANH", "KHÔNG CẦN LỘ MẶT"],
  },
  p3: {
    id: "p3",
    kicker: "GIỮ NHIỆT KÊNH BÁN HÀNG CẢ NGÀY ĐÊM",
    painLines916: ["BẬN ĐÓNG ĐƠN HÀNG", "NGẠI NÓI SUỐT 8 TIẾNG?"],
    turnLines916: ["KHO GAME TỰ CHẠY 24/7", "GIỮ PHÒNG LUÔN SÁNG ĐÈN!"],
    painPill916: "✕ Tắt live nghỉ ngơi là kênh tụt mắt xem ngay",
    turnPill916: "🔥 Hết ván tự sang ván mới giữ nhiệt suốt 24/7!",
    lines169: ["BẬN ĐÓNG ĐƠN · NGẠI NÓI DÀI?", "KHO GAME TỰ CHẠY SUỐT 24/7"],
    beforeTag: "TẮT LIVE TỤT ĐỀ XUẤT",
    beforeTitle: "Không thể nói suốt 8 tiếng",
    beforeBody: "Affiliate ngại lên hình hoặc chủ shop bận đóng hàng",
    afterTag: "TỰ VẬN HÀNH 24/7",
    afterTitle: "Giữ phòng sáng đèn cả ngày",
    afterBody: "Kho game tự chuyển ván giữ nhiệt kênh cả lúc nghỉ",
    coverBadge: "GIỮ NHIỆT KÊNH BÁN HÀNG 24/7",
    coverLines: ["NGẠI NÓI LIÊN TỤC?", "KHO GAME TỰ CHẠY", "GIỮ MẮT XEM 24/7"],
  },
  p4: {
    id: "p4",
    kicker: "ĐỔI MÓN MỖI TỐI CHO KÊNH BÁN HÀNG",
    painLines916: ["PHÁT MÃI MỘT TRÒ CŨ", "KHÁCH QUEN CŨNG CHÁN?"],
    turnLines916: ["ĐỔI SÂN CHƠI MỖI TỐI", "LIÊN TỤC RA GAME MỚI!"],
    painPill916: "✕ Lặp lại 1 kịch bản vài hôm là rớt mắt xem",
    turnPill916: "🔥 Kho game cập nhật liên tục giữ chân khách ruột!",
    lines169: ["PHÁT MÃI 1 TRÒ KHÁCH CHÁN?", "XOAY TUA KHO GAME MỖI TỐI"],
    beforeTag: "LẶP LẠI NHÀM CHÁN",
    beforeTitle: "1 trò cũ khách quen lướt bỏ",
    beforeBody: "Vài buổi đầu còn đông, sang tuần sau rớt tương tác",
    afterTag: "XOAY TUA MỖI TỐI",
    afterTitle: "Liên tục cập nhật trò mới",
    afterBody: "Khách ruột hào hứng quay lại phòng live săn đơn hoài",
    coverBadge: "XOAY TUA KHO GAME MỖI TỐI",
    coverLines: ["ĐỔI MÓN MỖI TỐI", "KHÔNG LO KHÁCH CHÁN", "LIÊN TỤC GAME MỚI"],
  },
  p5: {
    id: "p5",
    kicker: "KÉO MẮT XEM TỰ NHIÊN · 0Đ QUẢNG CÁO",
    painLines916: ["AFFILIATE LÃI MỎNG", "SỢ TỐN TIỀN QUẢNG CÁO?"],
    turnLines916: ["KHO GAME CUỐN KHÁCH", "BÌNH LUẬN TỰ NHIÊN!"],
    painPill916: "✕ Chạy quảng cáo dễ lỗ vốn · Kêu gọi suông vắng khách",
    turnPill916: "🔥 Cuốn khách bình luận & thả tim thật từ 3 giây đầu!",
    lines169: ["AFFILIATE SỢ TỐN QUẢNG CÁO?", "KHO GAME HÚT BÌNH LUẬN THẬT"],
    beforeTag: "HOA HỒNG MỎNG",
    beforeTitle: "Chạy quảng cáo dễ lỗ vốn",
    beforeBody: "Kêu gọi gõ số suông vừa vắng vừa sợ giảm hiển thị",
    afterTag: "TƯƠNG TÁC TỰ NHIÊN",
    afterTitle: "Cuốn khách ngay 3 giây đầu",
    afterBody: "Kho game mở rộng kéo bình luận và thả tim thật",
    coverBadge: "KÉO MẮT XEM 0Đ QUẢNG CÁO",
    coverLines: ["0Đ TIỀN QUẢNG CÁO", "KHO GAME KÉO KHÁCH", "BÌNH LUẬN TỰ NHIÊN"],
  },
};

export interface MontageClip {
  badge: string;
  badgeColor: string;
  name: string;
  videoSrc?: string;
  imgSrc?: string;
  startFrom?: number;
  loopFrames?: number;
}

export const MONTAGE_HOT_CLIPS: readonly MontageClip[] = [
  {
    badge: "🔥 GAME #01",
    badgeColor: "#FACC15",
    name: "🎣 Đại Hội Câu Cá 3D",
    videoSrc: "img/san-khau-live/videos/cauca_demo_live.mp4",
    startFrom: 120,
  },
  {
    badge: "🔥 GAME #02",
    badgeColor: "#FACC15",
    name: "🏎️ Đấu Trường Siêu Xe 3D",
    videoSrc: "img/san-khau-live/videos/duaxe_demo_live.mp4",
    loopFrames: 110,
  },
  {
    badge: "🔥 GAME #03",
    badgeColor: "#FACC15",
    name: "✈️ Chuyến Bay Quốc Tế",
    videoSrc: "img/san-khau-live/videos/sanbay_demo_live.mp4",
    startFrom: 60,
  },
  {
    badge: "🔥 GAME #04",
    badgeColor: "#FACC15",
    name: "🎨 Hoạ Sĩ Vẽ Avatar LIVE",
    videoSrc: "img/san-khau-live/videos/hoasi_demo_live.mp4",
    startFrom: 60,
  },
  {
    badge: "🔥 GAME #05",
    badgeColor: "#FACC15",
    name: "🍲 Lẩu Siêu To · Gắn Món Shop",
    imgSrc: "img/san-khau-live/stages/lausieuto-916.png",
  },
  {
    badge: "🔥 GAME #06",
    badgeColor: "#FACC15",
    name: "🎙️ MC Lém Lỉnh Hỏi Xoáy",
    imgSrc: "img/san-khau-live/stages/mctalkshow-916.jpg",
  },
];

export const MONTAGE_KEEP_CLIPS: readonly MontageClip[] = [
  {
    badge: "🔥 GAME #07",
    badgeColor: "#FACC15",
    name: "🏙️ Thành Phố Tri Thức 3D",
    videoSrc: "img/thanh-pho-tri-thuc/trithuc_demo_live.mp4",
    startFrom: 240,
  },
  {
    badge: "🔥 GAME #08",
    badgeColor: "#FACC15",
    name: "🏮 Kỳ Tài Chữ Việt · Tên Shop",
    videoSrc: "img/live-chu-viet/kytaichuviet_demo_15s.mp4",
    startFrom: 60,
  },
  {
    badge: "🔥 GAME #09",
    badgeColor: "#FACC15",
    name: "📖 Vua Từ Vựng Song Ngữ",
    videoSrc: "img/vua-tu-vung/vuatuvung_demo_live.mp4",
    loopFrames: 300,
  },
  {
    badge: "🔥 GAME #10",
    badgeColor: "#FACC15",
    name: "👑 Đại Sứ Bình Chọn Quê Hương",
    imgSrc: "img/san-khau-live/stages/daisuvn-916.jpg",
  },
  {
    badge: "🔥 GAME #11",
    badgeColor: "#FACC15",
    name: "🕯️ Đêm Kể Chuyện Ma Sân Đình",
    videoSrc: "img/san-khau-live/videos/truyenma_demo_live.mp4",
    startFrom: 45,
  },
  {
    badge: "🚀 + GAME MỚI LIÊN TỤC",
    badgeColor: "#10B981",
    name: "🌍 Địa Cầu 3D & Kho Game Mở Rộng",
    videoSrc: "img/san-khau-live/videos/live_worldmap_demo_live.mp4",
    startFrom: 120,
  },
];

export const ALL_BANNERS: readonly string[] = [
  "img/san-khau-live/banners/dai-hoi-cau-ca-3d.jpg",
  "img/san-khau-live/banners/san-bay-quoc-te.jpg",
  "img/san-khau-live/banners/thanh-pho-tri-thuc.jpg",
  "img/san-khau-live/banners/dua-xe-tri-thuc.jpg",
  "img/san-khau-live/banners/hoa-si-duong-pho.jpg",
  "img/san-khau-live/banners/live-lau-sieu-to.jpg",
  "img/san-khau-live/banners/vua-tu-vung.jpg",
  "img/san-khau-live/banners/ky-tai-chu-viet.jpg",
  "img/san-khau-live/banners/dai-su-viet-nam.jpg",
  "img/san-khau-live/banners/mc-ai-talkshow.jpg",
  "img/san-khau-live/banners/dem-ke-chuyen-ma.jpg",
  "img/san-khau-live/banners/live-worldmap-3d.jpg",
  "img/san-khau-live/banners/live-trang-nguyen.jpg",
  "img/san-khau-live/banners/pho-co-ba-3d.jpg",
  "img/san-khau-live/banners/vua-chinh-ta.jpg",
  "img/san-khau-live/banners/live-ban-do.jpg",
  "img/san-khau-live/banners/live-boat-racing.jpg",
  "img/san-khau-live/banners/live-class.jpg",
];
