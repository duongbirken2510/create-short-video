import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import type {SceneComponent, SceneProps} from "../../shared/frame/ShortsTemplate";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, H, W, type Palette} from "../../shared/theme";

/**
 * Custom EdTech Promo Palette (light studio ivory + Royal Sapphire Blue + Gold):
 * triggers light-theme caption styling in Captions.tsx (`bg === "#F4F7F5"`, `text === "#111827"`).
 */
export const PROMO_PALETTE: Palette = {
  bg: "#F4F7F5",
  deep: "#E6EEF8",
  surface: "#1E3A8A",
  accent: "#1D4ED8",
  accentSoft: "#475569",
  warn: "#D97706",
  bad: "#DC2626",
  good: "#059669",
  text: "#111827",
  muted: "#64748B",
};

const LEFT = 84;
/** Strictly clear of TikTok/Reels right button rail (x = 927): 84 + 816 = 900. */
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

/** Soft studio ivory-blue backdrop with lower caption band separator at y = 1298. */
export const PromoStudioBackdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PROMO_PALETTE.bg}}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 92% 68% at 50% 34%, rgba(255,255,255,0.95) 0%, rgba(235,243,255,0.72) 56%, rgba(214,228,247,0.78) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(29,78,216,0.08) 1.5px, transparent 1.5px)",
        backgroundSize: "34px 34px",
        opacity: 0.7,
      }}
    />
    <svg width={W} height={H} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
      <path d={WAVE_FILL} fill="#E8F0FC" opacity={0.95} />
      <path d={WAVE_LINE} fill="none" stroke="rgba(29,78,216,0.22)" strokeWidth={2.5} />
    </svg>
  </AbsoluteFill>
);

/** Persistent top-left brand pill sitting safely below SAFE_TOP (212px). */
export const PromoTopHeader: React.FC = () => (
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
      border: "2px solid rgba(29,78,216,0.24)",
      boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/vua-tu-vung/app-icon.png")}
      style={{width: 42, height: 42, borderRadius: 11, objectFit: "cover"}}
    />
    <span
      style={{
        fontFamily: FONT.sans,
        fontWeight: 800,
        fontSize: 22,
        color: "#0F172A",
        letterSpacing: -0.2,
      }}
    >
      Vua Từ Vựng
    </span>
    <span style={{color: "#94A3B8", fontWeight: 700, fontSize: 20}}>·</span>
    <span
      style={{
        fontFamily: FONT.sans,
        fontWeight: 700,
        fontSize: 20,
        color: "#1D4ED8",
      }}
    >
      @duongbirken
    </span>
  </div>
);

/** Scene Kicker + 2-line Display Headline inside safe top band (y = 290..525). */
const SceneHeader: React.FC<{
  kicker: string;
  kickerBg?: string;
  lines: [string, string] | [string];
  accentLine?: number;
}> = ({kicker, kickerBg = "#1D4ED8", lines, accentLine = 1}) => {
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
          boxShadow: "0 4px 12px rgba(29,78,216,0.18)",
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 348,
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
              fontSize: lines.length === 1 ? 64 : 58,
              lineHeight: 1.08,
              letterSpacing: -0.3,
              whiteSpace: "nowrap",
              textTransform: "uppercase",
              color: i === accentLine ? "#1D4ED8" : "#0F172A",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </>
  );
};

/**
 * Framed showcase of the active 9:16 game stage (y = 3.5%..69.5% of the 9:16 capture),
 * keeping 100% of the game board (header -> keycaps -> leaderboard -> MC ticker) uncropped.
 */
const ActiveStageWindow: React.FC<{
  width: number;
  height: number;
  imgSrc?: string;
  videoSrc?: string;
  videoStartFrom?: number;
  secondVideoSrc?: string;
  secondVideoStartFrom?: number;
  crossfadeAtFrame?: number;
  badgeText?: string;
  badgeColor?: string;
  darkBezel?: boolean;
  duration: number;
}> = ({
  width,
  height,
  imgSrc,
  videoSrc,
  videoStartFrom = 0,
  secondVideoSrc,
  secondVideoStartFrom = 0,
  crossfadeAtFrame,
  badgeText,
  badgeColor = "#059669",
  darkBezel = false,
  duration,
}) => {
  const frame = useCurrentFrame();
  const cardIn = interpolate(frame, [2, 14], [0, 1], {...clamp, easing: easeOut});
  const zoom = interpolate(frame, [0, Math.max(45, duration)], [1.0, 1.035], clamp);
  const floatY = Math.sin(frame * 0.05) * 3;
  const fullMediaH = Math.round((width * 16) / 9);
  const offsetTop = -Math.round(fullMediaH * 0.033);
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
        padding: 8,
        backgroundColor: darkBezel ? "#0F172A" : "#FFFFFF",
        border: `3px solid ${darkBezel ? "#38BDF8" : "#1D4ED8"}`,
        boxShadow: "0 22px 46px rgba(15,23,42,0.20)",
        opacity: cardIn,
        transform: `translateY(${(1 - cardIn) * 20 + floatY}px)`,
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
          backgroundColor: "#0B1938",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: offsetTop,
            width: "100%",
            height: fullMediaH,
            transform: `scale(${zoom})`,
            transformOrigin: "50% 34%",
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

        {secondVideoSrc && crossfadeAtFrame !== undefined && frame >= crossfadeAtFrame - 2 ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: offsetTop,
              width: "100%",
              height: fullMediaH,
              opacity: xfade,
              transform: `scale(${zoom})`,
              transformOrigin: "50% 34%",
            }}
          >
            <OffthreadVideo
              src={staticFile(secondVideoSrc)}
              startFrom={secondVideoStartFrom}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        ) : null}

        {badgeText ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 10,
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              padding: "5px 16px",
              borderRadius: 999,
              backgroundColor: badgeColor,
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 18,
              boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
            }}
          >
            {badgeText}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** Side callout card with crisp icon/pill title + concise readable description. */
const CalloutCard: React.FC<{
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
        backgroundColor: highlight ? "#EFF6FF" : "#FFFFFF",
        borderRadius: 18,
        padding: "16px 18px",
        border: `2.5px solid ${highlight ? tagColor : "rgba(15,23,42,0.12)"}`,
        boxShadow: highlight ? "0 12px 28px rgba(29,78,216,0.15)" : "0 8px 20px rgba(15,23,42,0.07)",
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
          padding: "4px 11px",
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
      <div
        style={{
          fontFamily: FONT.sans,
          fontWeight: 800,
          fontSize: 24,
          lineHeight: 1.2,
          color: "#0F172A",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: FONT.sans,
          fontWeight: 600,
          fontSize: 20,
          lineHeight: 1.3,
          color: "#475569",
        }}
      >
        {body}
      </div>
    </div>
  );
};

const lineTwoStart = (words: SceneProps["words"], fallbackFrame: number): number => {
  const idx = words.findIndex((w, i) => i > 4 && words[i - 1]?.brk === "sentence");
  return idx >= 0 ? Math.max(24, words[idx].from) : fallbackFrame;
};

/** SCENE 1: Hook — Pain of silent English live vs vibrant live word game (`vuatuvung_demo_live.mp4`). */
const HookScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="DÀNH CHO KÊNH & TRUNG TÂM TIẾNG ANH"
        lines={["PHÒNG LIVE VẮNG BÌNH LUẬN?", "MỞ SÂN CHƠI ĐỐ TỪ SÔI ĐỘNG"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 528,
          width: STAGE_W,
          display: "flex",
          alignItems: "stretch",
          gap: 18,
        }}
      >
        <ActiveStageWindow
          width={530}
          height={672}
          videoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
          videoStartFrom={0}
          badgeText="● MÀN HÌNH LIVE THẬT"
          badgeColor="#059669"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18}}>
          <CalloutCard
            tag="TRƯỚC ĐÂY"
            tagColor="#DC2626"
            title="Giảng bài một chiều"
            body="Người xem nghe thụ động dễ lướt qua sau vài giây"
            at={6}
          />
          <CalloutCard
            tag="VUA TỪ VỰNG"
            tagColor="#059669"
            title="Đố chữ đua Top"
            body="Học viên thi nhau gõ đáp án sôi động suốt buổi"
            at={Math.max(16, secondBeat - 6)}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 2: Gameplay — 1,200+ words across 8 topics + progressive gold hints (`01` + live video hints). */
const GameplayScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.45));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="HƠN 1.200 TỪ · 8 CHỦ ĐỀ GẦN GŨI"
        lines={["Ô CHỮ TỰ MỞ GỢI Ý DẦN", "NHẦM 1 CHỮ BÁO ĐOÁN LẠI"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 528,
          width: STAGE_W,
          display: "flex",
          alignItems: "stretch",
          gap: 18,
        }}
      >
        <ActiveStageWindow
          width={530}
          height={672}
          imgSrc="img/vua-tu-vung/01-stage-sapphire-916.jpg"
          secondVideoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
          secondVideoStartFrom={210}
          crossfadeAtFrame={secondBeat}
          badgeText="TỰ MỞ CHỮ GỢI Ý VÀNG"
          badgeColor="#D97706"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <CalloutCard
            tag="8 CHỦ ĐỀ"
            tagColor="#1D4ED8"
            title="Từ vựng thiết thực"
            body="Đời sống, Du lịch, Công sở, Sức khỏe, Học thuật"
            at={5}
          />
          <CalloutCard
            tag="DỄ THAM GIA"
            tagColor="#059669"
            title="Gõ thiếu dấu vẫn nhận"
            body="Không phân biệt hoa thường trên khung chat"
            at={Math.max(16, secondBeat - 4)}
          />
          <CalloutCard
            tag="GIỮ NHỊP LỚP"
            tagColor="#D97706"
            title="Báo khi nhầm 1 chữ"
            body="Thúc đẩy học viên gõ lại đáp án ngay lập tức"
            at={secondBeat + 14}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 3: Reveal — Native US pronunciation, phonetics, example sentence & auto-MC (`02` + live reveal). */
const RevealScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="VỪA ĐỐ VUI VỪA HỌC PHÁT ÂM BẢN XỨ"
        kickerBg="#059669"
        lines={["PHÁT ÂM CHUẨN ANH - MỸ", "MC TỰ KHEN TÊN TOP ĐẦU"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 528,
          width: STAGE_W,
          display: "flex",
          alignItems: "stretch",
          gap: 18,
        }}
      >
        <ActiveStageWindow
          width={530}
          height={672}
          imgSrc="img/vua-tu-vung/02-stage-reveal-ipa-916.jpg"
          secondVideoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
          secondVideoStartFrom={645}
          crossfadeAtFrame={secondBeat}
          badgeText="🔊 ĐỌC VANG PHÁT ÂM CHUẨN"
          badgeColor="#059669"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <CalloutCard
            tag="NHỚ TỪ SÂU"
            tagColor="#059669"
            title="Đọc chuẩn Anh - Mỹ"
            body="Hiện rõ phiên âm cùng câu ví dụ dễ áp dụng"
            at={5}
            highlight
          />
          <CalloutCard
            tag="VINH DANH"
            tagColor="#D97706"
            title="MC tự gọi tên Top"
            body="Hơn 90 câu khen thưởng người giải nhanh nhất"
            at={secondBeat}
          />
          <CalloutCard
            tag="NHÀN CHO THẦY CÔ"
            tagColor="#1D4ED8"
            title="Không lo khản cổ"
            body="Sân khấu tự dẫn dắt trọn vẹn từng câu đố"
            at={secondBeat + 14}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 4: Engagement — Evening dark theme, English -> Vietnamese mode & 2x points (`03-stage-midnight-916.jpg`). */
const EngagementScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="LỚP HỌC BUỔI TỐI LUÔN NÁO NHIỆT"
        kickerBg="#312E81"
        lines={["ĐẢO CHIỀU ANH ⇄ VIỆT", "THẢ TIM NHÂN ĐÔI ĐIỂM SỐ"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 528,
          width: STAGE_W,
          display: "flex",
          alignItems: "stretch",
          gap: 18,
        }}
      >
        <ActiveStageWindow
          width={530}
          height={672}
          imgSrc="img/vua-tu-vung/03-stage-midnight-916.jpg"
          badgeText="🌙 GIAO DIỆN ĐÊM · ĐANG ×2 ĐIỂM"
          badgeColor="#4F46E5"
          darkBezel
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <CalloutCard
            tag="CA LIVE TỐI"
            tagColor="#312E81"
            title="Giao diện trầm dịu mắt"
            body="Học viên theo dõi lâu buổi tối vẫn dễ chịu"
            at={5}
          />
          <CalloutCard
            tag="HAI CHIỀU"
            tagColor="#0F766E"
            title="Đảo chiều Anh ⇄ Việt"
            body="Đổi mới phản xạ nhớ nghĩa tiếng Việt & tiếng Anh"
            at={16}
          />
          <CalloutCard
            tag="GẮN KẾT LỚP"
            tagColor="#E11D48"
            title="Thả tim ×2 điểm số"
            body="Chia sẻ buổi live để cùng mở thêm chữ gợi ý"
            at={secondBeat}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 5: Convenience — Teachers & English centers, runs on PC or a single phone (`04-mobile-android-916.jpg`). */
const ConvenienceScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.55));
  const phoneIn = interpolate(frame, [2, 15], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="DÀNH CHO GIÁO VIÊN & TRUNG TÂM"
        lines={["LÊN SÓNG ĐỀU ĐẶN MỖI TỐI", "TRÊN MÁY TÍNH & ĐIỆN THOẠI"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 526,
          width: STAGE_W,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        {/* Full uncropped 9:16 mobile view showing both game board and bottom @username -> Kết Nối bar */}
        <div
          style={{
            width: 372,
            height: 656,
            borderRadius: 28,
            padding: 7,
            backgroundColor: "#0F172A",
            border: "3px solid #1D4ED8",
            boxShadow: "0 22px 44px rgba(15,23,42,0.22)",
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 20 + floatY}px)`,
            flexShrink: 0,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 21, overflow: "hidden"}}>
            <Img
              src={staticFile("img/vua-tu-vung/04-mobile-android-916.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>

        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          <CalloutCard
            tag="KÊNH CÁ NHÂN"
            tagColor="#1D4ED8"
            title="Giáo viên & Người xây kênh"
            body="Tự tin lên sóng mỗi tối ngay cả khi không lộ mặt"
            at={5}
          />
          <CalloutCard
            tag="TRUNG TÂM TIẾNG ANH"
            tagColor="#059669"
            title="Giữ nhiệt & Lưu bảng tuần"
            body="Tự lưu điểm học viên chăm chỉ qua từng buổi học"
            at={16}
          />
          <CalloutCard
            tag="LINH HOẠT"
            tagColor="#D97706"
            title="Máy tính hoặc Điện thoại"
            body="Mở trên máy tính hoặc phát gọn bằng 1 chiếc điện thoại"
            at={secondBeat}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 6: Simple, warm CTA — Free trial invitation (`vua-tu-vung-cover.jpg` + `app-icon.png`), zero price talk. */
const CtaScene: React.FC<SceneProps> = ({duration}) => {
  const frame = useCurrentFrame();
  const settleEnd = Math.min(45, Math.max(24, duration - 96));
  const bannerIn = interpolate(frame, [0, 14], [0, 1], {...clamp, easing: easeOut});
  const bannerZoom = interpolate(frame, [0, settleEnd], [1.04, 1.0], {...clamp, easing: easeOut});
  const ctaIn = interpolate(frame, [8, 22], [0, 1], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="BIẾN KÊNH THÀNH LỚP HỌC ĐÔNG VUI"
        kickerBg="#059669"
        lines={["DÙNG THỬ MIỄN PHÍ HÔM NAY"]}
        accentLine={0}
      />

      {/* 16:9 Spotlight Crown & Keyboard Banner (816 × 459) */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 454,
          width: STAGE_W,
          height: 459,
          borderRadius: 26,
          overflow: "hidden",
          border: "3.5px solid #1D4ED8",
          boxShadow: "0 24px 48px rgba(15,23,42,0.22)",
          opacity: bannerIn,
          transform: `translateY(${(1 - bannerIn) * 18}px)`,
        }}
      >
        <Img
          src={staticFile("img/vua-tu-vung/vua-tu-vung-cover.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${bannerZoom})`,
          }}
        />
      </div>

      {/* Simple, clean Free Trial Card — holds completely steady through the 3.2s outro hold (R1) */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 938,
          width: STAGE_W,
          borderRadius: 24,
          padding: "24px 28px",
          backgroundColor: "#FFFFFF",
          border: "3px solid #1D4ED8",
          boxShadow: "0 18px 40px rgba(29,78,216,0.16)",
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
            src={staticFile("img/vua-tu-vung/app-icon.png")}
            style={{width: 96, height: 96, borderRadius: 22, flexShrink: 0}}
          />
          <div style={{display: "flex", flexDirection: "column", gap: 8, flex: 1}}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 23,
                color: "#059669",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              ★ Trải nghiệm miễn phí cho kênh tiếng Anh
            </div>
            <div
              style={{
                padding: "12px 20px",
                borderRadius: 14,
                backgroundColor: "#1D4ED8",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 33,
                letterSpacing: -0.3,
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(29,78,216,0.28)",
              }}
            >
              duongbirken.deta.vn/vua-tu-vung
            </div>
          </div>
        </div>

        <div style={{display: "flex", justifyContent: "space-between", gap: 12}}>
          {[
            "✓ Hơn 1.200 từ thông dụng",
            "✓ Phát âm chuẩn Anh - Mỹ",
            "✓ Máy tính & Điện thoại",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "10px 10px",
                borderRadius: 12,
                backgroundColor: "#F0FDF4",
                border: "1.5px solid rgba(5,150,105,0.28)",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 20,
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
  gameplay: GameplayScene,
  reveal: RevealScene,
  engagement: EngagementScene,
  convenience: ConvenienceScene,
  cta: CtaScene,
};
