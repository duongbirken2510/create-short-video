import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import type {SceneComponent, SceneProps} from "../../shared/frame/ShortsTemplate";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, H, W, type Palette} from "../../shared/theme";

/**
 * Festive Metropolis Violet-Indigo & Crown Amber Palette:
 * `bg === "#F4F7F5"` & `text === "#111827"` activates crisp white-stroked captions in Captions.tsx,
 * with Royal Indigo `#4F46E5` highlighting the spoken word.
 */
export const CITY_PALETTE: Palette = {
  bg: "#F4F7F5",
  deep: "#ECE9FE",
  surface: "#312E81",
  accent: "#4F46E5",
  accentSoft: "#475569",
  warn: "#D97706",
  bad: "#DC2626",
  good: "#059669",
  text: "#111827",
  muted: "#64748B",
};

const LEFT = 84;
/** Strictly clear of TikTok right button rail (x = 927): 84 + 816 = 900. */
const STAGE_W = 816;
const DECKLE_Y = 1298;

const buildWavePath = (closeBottom: boolean): string => {
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= W; x += 20) {
    const wave = Math.sin(x * 0.06) * 2.5 + Math.cos(x * 0.17) * 1.5;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  if (closeBottom) pts.push(`L ${W} ${H} L 0 ${H} Z`);
  return pts.join(" ");
};

const WAVE_FILL = buildWavePath(true);
const WAVE_LINE = buildWavePath(false);

/** Soft studio ivory-lavender backdrop with subtle dot pattern and lower caption band. */
export const CityStudioBackdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: CITY_PALETTE.bg}}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 92% 68% at 50% 34%, rgba(255,255,255,0.96) 0%, rgba(242,240,255,0.78) 58%, rgba(226,222,252,0.82) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(79,70,229,0.08) 1.5px, transparent 1.5px)",
        backgroundSize: "34px 34px",
        opacity: 0.72,
      }}
    />
    <svg width={W} height={H} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
      <path d={WAVE_FILL} fill="#EAE7FC" opacity={0.94} />
      <path d={WAVE_LINE} fill="none" stroke="rgba(79,70,229,0.22)" strokeWidth={2.5} />
    </svg>
  </AbsoluteFill>
);

/** Persistent top-left brand pill sitting safely below SAFE_TOP (212px). */
export const CityTopHeader: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: LEFT,
      top: 218,
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "7px 20px 7px 9px",
      borderRadius: 999,
      backgroundColor: "#FFFFFF",
      border: "2px solid rgba(79,70,229,0.26)",
      boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/thanh-pho-tri-thuc/app-icon.png")}
      style={{width: 42, height: 42, borderRadius: 11, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 22, color: "#0F172A"}}>
      Thành Phố Tri Thức
    </span>
    <span style={{color: "#94A3B8", fontWeight: 700, fontSize: 20}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 20, color: "#4F46E5"}}>
      @duongbirken
    </span>
  </div>
);

/** Scene Kicker + 2-line Display Headline inside safe top band (y = 290..480, zero wrap). */
const SceneHeader: React.FC<{
  kicker: string;
  kickerBg?: string;
  lines: [string, string] | [string];
  accentLine?: number;
}> = ({kicker, kickerBg = "#4F46E5", lines, accentLine = 1}) => {
  const frame = useCurrentFrame();
  const kIn = interpolate(frame, [0, 10], [0, 1], {...clamp, easing: easeOut});
  const hIn = interpolate(frame, [3, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 290,
          padding: "8px 18px",
          borderRadius: 8,
          backgroundColor: kickerBg,
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 25,
          letterSpacing: 1.1,
          textTransform: "uppercase",
          opacity: kIn,
          transform: `translateY(${(1 - kIn) * 10}px)`,
          boxShadow: "0 4px 12px rgba(79,70,229,0.20)",
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 356,
          width: STAGE_W,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          opacity: hIn,
          transform: `translateY(${(1 - hIn) * 14}px)`,
        }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: lines.length === 1 ? 56 : 55,
              lineHeight: 1.08,
              letterSpacing: -0.3,
              whiteSpace: "nowrap",
              textTransform: "uppercase",
              color: i === accentLine ? "#4F46E5" : "#0F172A",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </>
  );
};

/** Full 9:16 City Stage Phone (408 × 725 — preserves 100% of game board + 3D street scene below). */
const FullCityPhone: React.FC<{
  imgSrc?: string;
  secondImgSrc?: string;
  videoSrc?: string;
  videoStartFrom?: number;
  crossfadeAtFrame?: number;
  badgeText?: string;
  badgeColor?: string;
  duration: number;
}> = ({
  imgSrc,
  secondImgSrc,
  videoSrc,
  videoStartFrom = 0,
  crossfadeAtFrame,
  badgeText,
  badgeColor = "#4F46E5",
  duration,
}) => {
  const frame = useCurrentFrame();
  const width = 408;
  const height = 725;
  const cardIn = interpolate(frame, [2, 14], [0, 1], {...clamp, easing: easeOut});
  const zoom = interpolate(frame, [0, Math.max(45, duration)], [1.0, 1.028], clamp);
  const floatY = Math.sin(frame * 0.05) * 3;
  const xfade =
    crossfadeAtFrame !== undefined
      ? interpolate(frame, [crossfadeAtFrame, crossfadeAtFrame + 14], [0, 1], {...clamp, easing: easeOut})
      : 0;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 26,
        padding: 7,
        backgroundColor: "#1E1B4B",
        border: "3px solid #D97706",
        boxShadow: "0 22px 46px rgba(30,27,75,0.24)",
        opacity: cardIn,
        transform: `translateY(${(1 - cardIn) * 20 + floatY}px)`,
        flexShrink: 0,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 19,
          overflow: "hidden",
          backgroundColor: "#1E1B4B",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${zoom})`,
            transformOrigin: "50% 42%",
          }}
        >
          {videoSrc ? (
            <OffthreadVideo
              src={staticFile(videoSrc)}
              startFrom={videoStartFrom}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          ) : imgSrc ? (
            <Img src={staticFile(imgSrc)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
          ) : null}
        </div>

        {secondImgSrc && crossfadeAtFrame !== undefined && frame >= crossfadeAtFrame - 2 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: xfade,
              transform: `scale(${zoom})`,
              transformOrigin: "50% 42%",
            }}
          >
            <Img src={staticFile(secondImgSrc)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
          </div>
        ) : null}

        {badgeText ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 8,
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              padding: "5px 15px",
              borderRadius: 999,
              backgroundColor: badgeColor,
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 17,
              boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
            }}
          >
            {badgeText}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** Right-side Feature Card (~390px wide). */
const CityCard: React.FC<{
  tag: string;
  tagColor: string;
  title: string;
  body: string;
  at: number;
  highlight?: boolean;
}> = ({tag, tagColor, title, body, at, highlight = false}) => {
  const frame = useCurrentFrame();
  const show = interpolate(frame, [at, at + 12], [0, 1], {...clamp, easing: easeOut});
  return (
    <div
      style={{
        backgroundColor: highlight ? "#EEF2FF" : "#FFFFFF",
        borderRadius: 18,
        padding: "17px 19px",
        border: `2.5px solid ${highlight ? tagColor : "rgba(15,23,42,0.12)"}`,
        boxShadow: highlight ? "0 12px 26px rgba(79,70,229,0.16)" : "0 8px 18px rgba(15,23,42,0.07)",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity: show,
        transform: `translateX(${(1 - show) * 22}px)`,
      }}
    >
      <div
        style={{
          alignSelf: "flex-start",
          padding: "4px 12px",
          borderRadius: 999,
          backgroundColor: tagColor,
          color: "#FFFFFF",
          fontFamily: FONT.sans,
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: 0.3,
        }}
      >
        {tag}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 25, lineHeight: 1.2, color: "#0F172A"}}>
        {title}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 20, lineHeight: 1.32, color: "#475569"}}>
        {body}
      </div>
    </div>
  );
};

const lineTwoStart = (words: SceneProps["words"], fallbackFrame: number): number => {
  const idx = words.findIndex((w, i) => i > 4 && words[i - 1]?.brk === "sentence");
  return idx >= 0 ? Math.max(24, words[idx].from) : fallbackFrame;
};

/** SCENE 1: Hook — Faceless live room engagement via 1-letter A/B/C/D (`trithuc_demo_live.mp4`). */
const HookScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="ĐẤU TRƯỜNG ĐỐ VUI KÉO BÌNH LUẬN"
        lines={["MUỐN PHÒNG LIVE ĐÔNG VUI?", "GÕ A · B · C · D LÀ CUỐN NGAY"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 522,
          width: STAGE_W,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <FullCityPhone
          videoSrc="img/thanh-pho-tri-thuc/trithuc_demo_live.mp4"
          videoStartFrom={240}
          badgeText="● MÀN HÌNH LIVE THẬT"
          badgeColor="#059669"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 18}}>
          <CityCard
            tag="NGẠI LỘ MẶT"
            tagColor="#DC2626"
            title="Khó giữ khách ở lại"
            body="Phòng live tĩnh hoặc ít tương tác khiến người xem lướt đi nhanh"
            at={5}
          />
          <CityCard
            tag="THÀNH PHỐ TRI THỨC"
            tagColor="#4F46E5"
            title="Sân đố vui tự động"
            body="Khách chỉ gõ 1 chữ A, B, C, D là cuốn vào đua điểm rôm rả"
            at={Math.max(15, secondBeat - 6)}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 2: Easy Play — 9-Topic Spinner (`02`) -> Big-type Question & 50/50 Lifeline (`01`). */
const EasyPlayScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="HƠN 2.000 CÂU HỎI · 9 CHỦ ĐỀ"
        lines={["VÒNG QUAY CHỌN 9 CHỦ ĐỀ", "THẢ TIM MỞ TRỢ GIÚP 50/50"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 522,
          width: STAGE_W,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <FullCityPhone
          imgSrc="img/thanh-pho-tri-thuc/02-stage-spinner-916.jpg"
          secondImgSrc="img/thanh-pho-tri-thuc/01-stage-question-916.jpg"
          crossfadeAtFrame={secondBeat}
          badgeText="CHỮ TO RÕ · DỄ NHÌN"
          badgeColor="#D97706"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          <CityCard
            tag="9 CHỦ ĐỀ GẦN GŨI"
            tagColor="#4F46E5"
            title="Hơn 2.000 câu đố vui"
            body="Ẩm thực Việt, Phim nhạc, Ca dao, Địa lý, Đố mẹo thú vị"
            at={5}
          />
          <CityCard
            tag="SIÊU NHANH"
            tagColor="#059669"
            title="Gõ 1 chữ A · B · C · D"
            body="Chữ hiển thị to gọn, không bị dòng bình luận che khuất"
            at={secondBeat - 4}
          />
          <CityCard
            tag="CẢ PHÒNG HỢP SỨC"
            tagColor="#E11D48"
            title="Thả tim mở 50/50"
            body="Đủ tim tự động loại bỏ 2 phương án sai ngay trên sóng"
            at={secondBeat + 12}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 3: Fair Score & City Level 5 — Answer Reveal (`03`) -> Leaderboard & City Upgrade (`04`). */
const FairScoreScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="GIỮ CHÂN CẢ NGƯỜI MỚI VÀO PHÒNG"
        kickerBg="#059669"
        lines={["AI CHỌN ĐÚNG ĐỀU NHẬN ĐIỂM", "HỢP SỨC XÂY ĐÔ THỊ CẤP 5"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 522,
          width: STAGE_W,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <FullCityPhone
          imgSrc="img/thanh-pho-tri-thuc/03-stage-reveal-916.jpg"
          secondImgSrc="img/thanh-pho-tri-thuc/04-stage-leaderboard-916.jpg"
          crossfadeAtFrame={secondBeat}
          badgeText="ĐÔ THỊ THĂNG CẤP 1 ➔ 5"
          badgeColor="#059669"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          <CityCard
            tag="KHÔNG LO MẤT LƯỢT"
            tagColor="#059669"
            title="Ai đúng cũng có điểm"
            body="Khách vào sau vẫn hào hứng đua danh hiệu Thị Trưởng"
            at={5}
            highlight
          />
          <CityCard
            tag="THÊM KIẾN THỨC"
            tagColor="#4F46E5"
            title="Giải mã tri thức hay"
            body="Hiện tỷ lệ bình chọn và giải thích thú vị sau mỗi câu"
            at={secondBeat}
          />
          <CityCard
            tag="MỤC TIÊU CHUNG"
            tagColor="#D97706"
            title="Nâng cấp Thành Phố"
            body="Cả phòng chung tay mở khóa đô thị từ Cấp 1 lên Cấp 5"
            at={secondBeat + 12}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 4: 4 Festive Backgrounds & Duo MC Banter (`06-admin-dashboard.jpg` + `05-stage-christmas-916.jpg`). */
const SeasonsMcScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  const topIn = interpolate(frame, [2, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="SÂN KHẤU LUÔN MỚI MẺ & RỘN RÀNG"
        lines={["4 KHUNG CẢNH LỄ HỘI RỰC RỠ", "SONG CA MC TUNG HỨNG VUI NHỘN"]}
      />

      {/* Top wide crop of Admin Dashboard showing 4 Seasonal Video Cards & Song Ca VieNeu selector */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 516,
          width: STAGE_W,
          height: 296,
          borderRadius: 22,
          padding: 7,
          backgroundColor: "#1E1B4B",
          border: "3px solid #4F46E5",
          boxShadow: "0 18px 38px rgba(30,27,75,0.20)",
          opacity: topIn,
          transform: `translateY(${(1 - topIn) * 16}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{width: "100%", height: "100%", borderRadius: 15, overflow: "hidden", position: "relative"}}>
          <Img
            src={staticFile("img/thanh-pho-tri-thuc/06-admin-dashboard.jpg")}
            style={{
              width: 1320,
              height: 744,
              objectFit: "cover",
              marginLeft: -136,
              marginTop: -132,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 12,
              bottom: 10,
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: "#4F46E5",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            🎬 4 cảnh nền lễ hội · 25 giọng đọc & Song ca MC
          </div>
        </div>
      </div>

      {/* Bottom row: Snowy Christmas Stage + 2 Callout Cards */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 830,
          width: STAGE_W,
          height: 424,
          display: "flex",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 356,
            height: 424,
            borderRadius: 22,
            padding: 6,
            backgroundColor: "#1E1B4B",
            border: "2.5px solid #D97706",
            boxShadow: "0 16px 34px rgba(30,27,75,0.18)",
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 16, overflow: "hidden"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/05-stage-christmas-916.jpg")}
              style={{width: "100%", height: 590, objectFit: "cover", marginTop: -24}}
            />
          </div>
        </div>

        <div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <CityCard
            tag="ĐỔI CẢNH TỨC THÌ"
            tagColor="#D97706"
            title="Tết · Xuân · Giáng Sinh"
            body="Phố phường chuyển động lung linh theo từng mùa lễ hội"
            at={8}
          />
          <CityCard
            tag="140+ CÂU TUNG HỨNG"
            tagColor="#4F46E5"
            title="Song ca MC hài hước"
            body="Đối đáp duyên dáng và tự động cảm ơn khách bấm Follow"
            at={secondBeat}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 5: Any Device — Desktop or Standalone Mobile + Weekly Leaderboard (`trithuc_demo_live.mp4` spinner). */
const AnyDeviceScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="PHÙ HỢP CẢ KÊNH MỚI & CHỦ SHOP"
        kickerBg="#D97706"
        lines={["TỰ VẬN HÀNH NHÀN TÊNH", "MỞ TRÊN MÁY TÍNH & ĐIỆN THOẠI"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 522,
          width: STAGE_W,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <FullCityPhone
          videoSrc="img/thanh-pho-tri-thuc/trithuc_demo_live.mp4"
          videoStartFrom={0}
          badgeText="📱 MÁY TÍNH HOẶC ĐIỆN THOẠI"
          badgeColor="#D97706"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          <CityCard
            tag="KÊNH MỚI XÂY"
            tagColor="#4F46E5"
            title="Chưa lộ mặt vẫn đông vui"
            body="Tự động dẫn dắt trọn vẹn từng chặng đấu 20 câu"
            at={5}
          />
          <CityCard
            tag="GỌN NHẸ"
            tagColor="#D97706"
            title="Máy tính hoặc Điện thoại"
            body="Phát mượt trên máy tính hoặc độc lập ngay trên điện thoại"
            at={16}
            highlight
          />
          <CityCard
            tag="GIỮ KHÁCH QUEN"
            tagColor="#059669"
            title="Lưu Bảng Vàng hàng tuần"
            body="Tự lưu điểm tích lũy để cư dân quay lại đua Top mỗi tối"
            at={secondBeat}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 6: CTA — Free trial invitation (`thanh-pho-tri-thuc-cover.jpg` + `app-icon.png`), zero price talk. */
const CtaScene: React.FC<SceneProps> = ({duration}) => {
  const frame = useCurrentFrame();
  const settleEnd = Math.min(45, Math.max(24, duration - 96));
  const bannerIn = interpolate(frame, [0, 14], [0, 1], {...clamp, easing: easeOut});
  const bannerZoom = interpolate(frame, [0, settleEnd], [1.04, 1.0], {...clamp, easing: easeOut});
  const ctaIn = interpolate(frame, [8, 22], [0, 1], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="KHUẤY ĐỘNG PHÒNG LIVE TỐI NAY"
        kickerBg="#059669"
        lines={["DÙNG THỬ MIỄN PHÍ TỪ TỐI NAY"]}
        accentLine={0}
      />

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 446,
          width: STAGE_W,
          height: 459,
          borderRadius: 26,
          overflow: "hidden",
          border: "3.5px solid #4F46E5",
          boxShadow: "0 24px 48px rgba(30,27,75,0.24)",
          opacity: bannerIn,
          transform: `translateY(${(1 - bannerIn) * 18}px)`,
        }}
      >
        <Img
          src={staticFile("img/thanh-pho-tri-thuc/thanh-pho-tri-thuc-cover.jpg")}
          style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${bannerZoom})`}}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 930,
          width: STAGE_W,
          borderRadius: 24,
          padding: "24px 28px",
          backgroundColor: "#FFFFFF",
          border: "3px solid #4F46E5",
          boxShadow: "0 18px 40px rgba(79,70,229,0.16)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 18}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 20}}>
          <Img
            src={staticFile("img/thanh-pho-tri-thuc/app-icon.png")}
            style={{width: 96, height: 96, borderRadius: 22, flexShrink: 0}}
          />
          <div style={{display: "flex", flexDirection: "column", gap: 8, flex: 1}}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 22,
                color: "#059669",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              ★ Trải nghiệm miễn phí cho kênh của bạn
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                backgroundColor: "#4F46E5",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 25,
                letterSpacing: -0.3,
                whiteSpace: "nowrap",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(79,70,229,0.28)",
              }}
            >
              duongbirken.deta.vn/thanh-pho-tri-thuc
            </div>
          </div>
        </div>

        <div style={{display: "flex", justifyContent: "space-between", gap: 12}}>
          {[
            "✓ 2.000+ câu đố 9 chủ đề",
            "✓ Song ca MC hài hước",
            "✓ Máy tính & Điện thoại",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "10px 10px",
                borderRadius: 12,
                backgroundColor: "#EEF2FF",
                border: "1.5px solid rgba(79,70,229,0.28)",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 19,
                color: "#0F172A",
                textAlign: "center",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const scenes: Record<string, SceneComponent> = {
  hook: HookScene,
  "easy-play": EasyPlayScene,
  "fair-score": FairScoreScene,
  "seasons-mc": SeasonsMcScene,
  "any-device": AnyDeviceScene,
  cta: CtaScene,
};
