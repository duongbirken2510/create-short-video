import React from "react";
import {AbsoluteFill, registerRoot, Still} from "remotion";
import {EditorialCoverCard, EditorialPaperBackdrop} from "../src/shared/editorial/EditorialNews";
import {SafeCheck} from "../src/shared/frame/SafeCheck";
import {loadFont} from "../src/shared/font";
import {EDITORIAL_PALETTE, H, W} from "../src/shared/theme";

loadFont();

const p = EDITORIAL_PALETTE;
const badgeCamNang = {
  logoSrc: "img/brand/duong-birken-logo.jpg",
  handle: "@duongbirken",
  hashtag: "#howtolivebetter",
};
const badgeNews = {
  logoSrc: "img/brand/duong-birken-logo.jpg",
  handle: "@duongbirken",
  hashtag: "#dagiay",
};

const CoverC1: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialCoverCard
        style="polaroid"
        kicker="CẨM NANG SỐNG ĐÁNG GIÁ · #004"
        headline={["NGỬI THẤY MÙI GAS", "ĐỪNG BẬT CÔNG TẮC!"]}
        stat="0 TIA LỬA"
        stamp="KHÓA VAN · MỞ CỬA · BỌT XÀ PHÒNG"
        polaroid={{
          src: "img/004-cam-nang-an-toan-bep-gas/hook-gas-spark.jpg",
          caption: "TUYỆT ĐỐI KHÔNG BẬT CÔNG TẮC ĐIỆN KHI RÒ RỈ GAS",
        }}
        channelBadge={badgeCamNang}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);

const CoverC2: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialCoverCard
        style="split-vs"
        kicker="CẨM NANG SỐNG ĐÁNG GIÁ · #002"
        headline={["MŨ THỜI TRANG 30K", "HAY MŨ HỢP QUY CR?"]}
        stat="-69%"
        stamp="WHO · NGHỊ ĐỊNH 168/2024"
        mediaSrc="img/002-cam-nang-mu-bao-hiem/shell-vs-eps-foam.jpg"
        splitVs={{
          leftLabel: "MŨ THỜI TRANG RỖNG",
          leftPoints: [
            "Vỏ nhựa mỏng không lõi xốp",
            "Vỡ vụn ngay khi va chạm",
          ],
          rightLabel: "MŨ HỢP QUY TEM CR",
          rightPoints: [
            "Lõi xốp EPS đặc hấp thụ lực",
            "Giảm 69% chấn thương đầu",
          ],
        }}
        channelBadge={badgeCamNang}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);

const CoverC3: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialCoverCard
        style="dossier-stamp"
        kicker="CẨM NANG SỐNG ĐÁNG GIÁ · #003"
        headline={["ĐẦU BÁO KHÓI &", "KHÍ CO TRONG ĐÊM"]}
        stat="-60% RỦI RO"
        stamp="KIỂM CHỨNG"
        mediaSrc="img/003-cam-nang-bao-khoi-khi-co/charcoal-closed-room.jpg"
        dossier={{
          code: "HỒ SƠ AN TOÀN · NFPA & US CDC",
          quote:
            "Đầu báo khói đang hoạt động giảm 60% rủi ro khi cháy đêm; tuyệt đối không đốt than tổ ong hay chạy máy phát điện trong phòng kín.",
          source: "NFPA (Mỹ) & US CDC Carbon Monoxide Guidelines",
        }}
        channelBadge={badgeCamNang}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);

const CoverC4: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialCoverCard
        style="hero-bleed"
        kicker="GIẢI MÃ BÁO CÁO TÀI CHÍNH & CHUỖI CUNG ỨNG"
        headline={["POUYUEN CHI 1.300 TỶ", "XÂY NHÀ TRỌ CÔNG NHÂN"]}
        stat="29 TỶ USD"
        stamp="BÀN CỜ DA GIÀY CHÂU Á · 56.000 LAO ĐỘNG"
        mediaSrc="img/pouyuen-xay-nha-tro/vnexpress-pouyuen-0.jpg"
        channelBadge={badgeNews}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);

const CoverC5: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialCoverCard
        style="stat-spotlight"
        kicker="CẨM NANG SỐNG ĐÁNG GIÁ · #002"
        headline={["3 GIÂY CÀI QUAI MŨ", "BẢO VỆ CẢ HÀNH TRÌNH"]}
        stat="-69%"
        stamp="CHUẨN QCVN 2 · NGHỊ ĐỊNH 168/2024"
        mediaSrc="img/002-cam-nang-mu-bao-hiem/hook-helmet-strap.jpg"
        spotlight={{
          percent: 69,
          statLabel: "GIẢM CHẤN THƯƠNG ĐẦU",
          points: [
            "Đủ 3 lớp: Vỏ ABS + Lõi xốp EPS + Quai cài",
            "Không cài quai = Phạt 400.000đ – 600.000đ",
            "Cài quai vừa khít 2 ngón tay dưới cằm",
          ],
        }}
        channelBadge={badgeCamNang}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Still id="CoverC1" component={CoverC1} width={W} height={H} defaultProps={{safe: false}} />
    <Still id="CoverC2" component={CoverC2} width={W} height={H} defaultProps={{safe: false}} />
    <Still id="CoverC3" component={CoverC3} width={W} height={H} defaultProps={{safe: false}} />
    <Still id="CoverC4" component={CoverC4} width={W} height={H} defaultProps={{safe: false}} />
    <Still id="CoverC5" component={CoverC5} width={W} height={H} defaultProps={{safe: false}} />
  </>
);

registerRoot(RemotionRoot);
