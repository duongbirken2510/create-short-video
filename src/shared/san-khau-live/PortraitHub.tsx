import React from "react";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {SafeCheck} from "../frame/SafeCheck";
import {COVER_BAND} from "../frame/SafeZones";
import type {SceneComponent, SceneProps} from "../frame/ShortsTemplate";
import {clamp, easeOut} from "../motion/anim";
import {FONT} from "../theme";
import {
  ALL_BANNERS,
  HUB_DARK_PALETTE,
  MONTAGE_HOT_CLIPS,
  MONTAGE_KEEP_CLIPS,
  type MontageClip,
  type SanKhauHookVariant,
} from "./variants";

const LEFT = 84;
/** Strictly left of TikTok right button rail (x = 927): 84 + 816 = 900. */
const STAGE_W = 816;

const lineTwoStart = (words: SceneProps["words"], fallback: number): number => {
  for (let i = 1; i < words.length; i++) {
    if (words[i].from - words[i - 1].to >= 8) {
      return Math.max(12, words[i].from - 2);
    }
  }
  return fallback;
};

/** Dark cinema base backdrop for full-bleed 9:16 gameplay. */
export const HubPortraitBackdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: HUB_DARK_PALETTE.bg}} />
);

/** Persistent top-left dark-glass brand pill sitting safely below SAFE_TOP (212px). */
export const HubPortraitTopHeader: React.FC = () => (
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
      backgroundColor: "rgba(15,23,42,0.88)",
      border: "2px solid rgba(250,204,21,0.55)",
      boxShadow: "0 8px 22px rgba(0,0,0,0.45)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/san-khau-live/avatar-duong.jpg")}
      style={{width: 42, height: 42, borderRadius: 999, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 22, color: "#FFFFFF"}}>
      Sân Khấu Live
    </span>
    <span style={{color: "#94A3B8", fontWeight: 700, fontSize: 20}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 20, color: "#FACC15"}}>
      @duongbirken
    </span>
  </div>
);

/** Top & bottom dark cinema gradients so headlines, game counter pills, and captions stay 100% crisp. */
const CinemaVignette: React.FC<{dimMiddle?: number}> = ({dimMiddle = 0}) => (
  <>
    {dimMiddle > 0 ? (
      <AbsoluteFill style={{backgroundColor: `rgba(7,10,22,${dimMiddle})`}} />
    ) : null}
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "100%",
        height: 565,
        background:
          "linear-gradient(180deg, rgba(7,10,22,0.97) 0%, rgba(7,10,22,0.91) 68%, rgba(7,10,22,0.46) 88%, rgba(7,10,22,0) 100%)",
        pointerEvents: "none",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 1080,
        width: "100%",
        height: 840,
        background:
          "linear-gradient(180deg, rgba(7,10,22,0) 0%, rgba(7,10,22,0.80) 24%, rgba(7,10,22,0.92) 52%, rgba(7,10,22,0.97) 100%)",
        pointerEvents: "none",
      }}
    />
  </>
);

/** Full-bleed 1080x1920 gameplay layer (video or crisp 9:16 stage image). */
const FullBleedStage: React.FC<{
  videoSrc?: string;
  imgSrc?: string;
  startFrom?: number;
  loopFrames?: number;
  zoomEnd?: number;
}> = ({videoSrc, imgSrc, startFrom = 0, loopFrames, zoomEnd = 60}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, zoomEnd], [1.0, 1.04], {...clamp, easing: easeOut});

  if (videoSrc) {
    const vid = (
      <OffthreadVideo
        src={staticFile(videoSrc)}
        startFrom={startFrom}
        muted
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />
    );
    return <AbsoluteFill>{loopFrames ? <Loop durationInFrames={loopFrames}>{vid}</Loop> : vid}</AbsoluteFill>;
  }

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <Img
        src={staticFile(imgSrc ?? "img/san-khau-live/stages/cauca-916.jpg")}
        style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})`}}
      />
    </AbsoluteFill>
  );
};

/** Giant Silent-Scroll Headline over top cinema vignette (y = 290..486, zero wrap). */
const CinemaHeader: React.FC<{
  kicker: string;
  kickerBg?: string;
  kickerText?: string;
  lines: [string, string] | [string];
  accentColor?: string;
}> = ({kicker, kickerBg = "#E11D48", kickerText = "#FFFFFF", lines, accentColor = "#FACC15"}) => {
  const frame = useCurrentFrame();
  const kIn = interpolate(frame, [0, 8], [0, 1], {...clamp, easing: easeOut});
  const hIn = interpolate(frame, [2, 12], [0, 1], {...clamp, easing: easeOut});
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
          color: kickerText,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 25,
          letterSpacing: 1.1,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          opacity: kIn,
          transform: `translateY(${(1 - kIn) * 8}px)`,
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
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
          gap: 2,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.07,
          letterSpacing: -0.4,
          textTransform: "uppercase",
          opacity: hIn,
          transform: `translateY(${(1 - hIn) * 10}px)`,
          textShadow: "0 6px 24px rgba(0,0,0,0.92)",
        }}
      >
        {lines.map((ln, idx) => (
          <div
            key={idx}
            style={{
              color: idx === lines.length - 1 ? accentColor : "#FFFFFF",
              whiteSpace: "nowrap",
              WebkitTextStroke: "6px rgba(7,10,22,0.95)",
              paintOrder: "stroke fill",
            }}
          >
            {ln}
          </div>
        ))}
      </div>
    </>
  );
};

/** Bottom Montage Counter & Game Name Bar (sits at y = 1152..1238, cleanly above Captions y >= 1330). */
const MontageCounterPill: React.FC<{clip: MontageClip}> = ({clip}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 8], [0.9, 1], {...clamp, easing: easeOut});
  const isEmerald = clip.badgeColor === "#10B981";
  return (
    <div
      style={{
        position: "absolute",
        left: LEFT,
        top: 1154,
        width: STAGE_W,
        display: "flex",
        alignItems: "center",
        gap: 12,
        transform: `scale(${pop})`,
        transformOrigin: "left center",
      }}
    >
      <div
        style={{
          padding: "12px 20px",
          borderRadius: 999,
          backgroundColor: clip.badgeColor,
          color: isEmerald ? "#FFFFFF" : "#0F172A",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 0.6,
          whiteSpace: "nowrap",
          boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
          flexShrink: 0,
        }}
      >
        {clip.badge}
      </div>
      <div
        style={{
          flex: 1,
          padding: "13px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(15,23,42,0.92)",
          border: `2.5px solid ${clip.badgeColor}`,
          color: "#FFFFFF",
          fontFamily: FONT.sans,
          fontWeight: 800,
          fontSize: 24,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
        }}
      >
        {clip.name}
      </div>
    </div>
  );
};

/** High-contrast dark-glass feature card for Scenes 4 & 5. */
const CinemaFeatureCard: React.FC<{
  tag: string;
  tagBg: string;
  tagText?: string;
  title: string;
  body: string;
  at: number;
  highlight?: boolean;
}> = ({tag, tagBg, tagText = "#FFFFFF", title, body, at, highlight = false}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 11], [0, 1], {...clamp, easing: easeOut});
  return (
    <div
      style={{
        width: STAGE_W,
        padding: "20px 24px",
        borderRadius: 22,
        backgroundColor: highlight ? "rgba(15,23,42,0.94)" : "rgba(15,23,42,0.86)",
        border: highlight ? `3px solid ${tagBg}` : "2px solid rgba(255,255,255,0.22)",
        boxShadow: "0 18px 40px rgba(0,0,0,0.48)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          alignSelf: "flex-start",
          padding: "5px 14px",
          borderRadius: 999,
          backgroundColor: tagBg,
          color: tagText,
          fontFamily: FONT.sans,
          fontWeight: 900,
          fontSize: 17,
          letterSpacing: 0.5,
          textTransform: "uppercase",
        }}
      >
        {tag}
      </div>
      <div
        style={{
          fontFamily: FONT.sans,
          fontWeight: 900,
          fontSize: 28,
          lineHeight: 1.2,
          color: "#FFFFFF",
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: FONT.sans,
          fontWeight: 600,
          fontSize: 21,
          lineHeight: 1.32,
          color: "#E2E8F0",
        }}
      >
        {body}
      </div>
    </div>
  );
};

/** Helper rendering a 6-shot rapid full-screen montage evenly across `duration`. */
const RapidMontageSequence: React.FC<{
  clips: readonly MontageClip[];
  duration: number;
}> = ({clips, duration}) => {
  const n = clips.length;
  return (
    <>
      {clips.map((clip, idx) => {
        const from = Math.round((idx * duration) / n);
        const nextFrom = idx === n - 1 ? duration : Math.round(((idx + 1) * duration) / n);
        const len = Math.max(1, nextFrom - from);
        return (
          <Sequence key={idx} from={from} durationInFrames={len}>
            <FullBleedStage
              videoSrc={clip.videoSrc}
              imgSrc={clip.imgSrc}
              startFrom={clip.startFrom}
              loopFrames={clip.loopFrames}
              zoomEnd={len}
            />
            <CinemaVignette />
            <MontageCounterPill clip={clip} />
          </Sequence>
        );
      })}
    </>
  );
};

export const createHubPortraitScenes = (
  variant: SanKhauHookVariant,
): Record<string, SceneComponent> => {
  /** SCENE 1: 2-Beat Full-Screen Hook — Seller Pain -> Sân Khấu Live Solution Turn. */
  const HookScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.5));
    const beat1Len = Math.max(18, Math.min(duration - 18, secondBeat));
    const beat2Len = Math.max(1, duration - beat1Len);

    return (
      <AbsoluteFill>
        <Sequence from={0} durationInFrames={beat1Len}>
          <FullBleedStage videoSrc="img/san-khau-live/videos/cauca_demo_live.mp4" startFrom={30} />
          <CinemaVignette dimMiddle={0.32} />
          <CinemaHeader
            kicker={variant.kicker}
            kickerBg="#E11D48"
            lines={variant.painLines916}
            accentColor="#FB7185"
          />
          <div
            style={{
              position: "absolute",
              left: LEFT,
              top: 1156,
              width: STAGE_W,
              padding: "14px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(127,29,29,0.92)",
              border: "2.5px solid #F87171",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 23,
              textAlign: "center",
              whiteSpace: "nowrap",
              boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
              boxSizing: "border-box",
            }}
          >
            {variant.painPill916}
          </div>
        </Sequence>

        <Sequence from={beat1Len} durationInFrames={beat2Len}>
          <FullBleedStage videoSrc="img/san-khau-live/videos/sanbay_demo_live.mp4" startFrom={30} />
          <CinemaVignette />
          <CinemaHeader
            kicker="KHO GAME TƯƠNG TÁC SÂN KHẤU LIVE"
            kickerBg="#FACC15"
            kickerText="#0F172A"
            lines={variant.turnLines916}
            accentColor="#FACC15"
          />
          <div
            style={{
              position: "absolute",
              left: LEFT,
              top: 1156,
              width: STAGE_W,
              padding: "14px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(6,78,59,0.94)",
              border: "2.5px solid #34D399",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 23,
              textAlign: "center",
              whiteSpace: "nowrap",
              boxShadow: "0 10px 26px rgba(0,0,0,0.55)",
              boxSizing: "border-box",
            }}
          >
            {variant.turnPill916}
          </div>
        </Sequence>
      </AbsoluteFill>
    );
  };

  /** SCENE 2: Rapid Full-Screen Prime-Time Montage (#01 -> #06). */
  const MontageHotScene: React.FC<SceneProps> = ({duration}) => (
    <AbsoluteFill>
      <RapidMontageSequence clips={MONTAGE_HOT_CLIPS} duration={duration} />
      <CinemaHeader
        kicker="KHUNG GIỜ VÀNG BÙNG NỔ TƯƠNG TÁC"
        kickerBg="#FACC15"
        kickerText="#0F172A"
        lines={["KHO GAME LIVE SIÊU CUỐN", "ĐỔI MÓN MỖI TỐI!"]}
        accentColor="#FACC15"
      />
    </AbsoluteFill>
  );

  /** SCENE 3: Rapid Full-Screen Retention & Overnight Montage (#07 -> #11 -> + GAME MỚI LIÊN TỤC). */
  const MontageKeepScene: React.FC<SceneProps> = ({duration}) => (
    <AbsoluteFill>
      <RapidMontageSequence clips={MONTAGE_KEEP_CLIPS} duration={duration} />
      <CinemaHeader
        kicker="GIỮ KHÁCH SĂN ĐƠN & TREO ĐÊM 24/7"
        kickerBg="#10B981"
        lines={["ĐA DẠNG CHỦ ĐỀ CUỐN KHÁCH", "LIÊN TỤC RA GAME MỚI!"]}
        accentColor="#34D399"
      />
    </AbsoluteFill>
  );

  /** SCENE 4: How Viewers Interact (Silent-Scroll Visual Triggers + Auto MC). */
  const HowItWorksScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
    return (
      <AbsoluteFill>
        <FullBleedStage videoSrc="img/thanh-pho-tri-thuc/trithuc_demo_live.mp4" startFrom={180} />
        <CinemaVignette dimMiddle={0.62} />
        <CinemaHeader
          kicker="TƯƠNG TÁC THẬT · ĐẨY ĐỀ XUẤT MẠNH"
          kickerBg="#E11D48"
          lines={["KHÁCH GÕ CHỮ · THẢ TIM", "LÊN MÀN HÌNH ĐUA TOP!"]}
          accentColor="#FACC15"
        />

        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 528,
            width: STAGE_W,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <CinemaFeatureCard
            tag="3 CHẠM KÍCH HOẠT TỨC THÌ"
            tagBg="#FACC15"
            tagText="#0F172A"
            title="💬 Bình luận · ❤️ Thả tim · 🔁 Chia sẻ"
            body="Mọi thao tác của khách biến thành hành động trực tiếp trong game"
            at={3}
            highlight
          />
          <CinemaFeatureCard
            tag="GIỮ CHÂN NGƯỜI MUA"
            tagBg="#E11D48"
            title="➡️ Ảnh đại diện khách lên sân khấu"
            body="Hào hứng đua Bảng Vàng nên ở lại phòng live xem giỏ hàng lâu hơn"
            at={12}
          />
          <CinemaFeatureCard
            tag="KHÔNG CẦN NÓI KHẢN CỔ"
            tagBg="#10B981"
            title="🎙️ MC tự xướng tên & cảm ơn Follow"
            body="Tự động gọi tên người chơi và chào đón khách mới theo dõi kênh"
            at={secondBeat}
            highlight
          />
        </div>
      </AbsoluteFill>
    );
  };

  /** SCENE 5: Killer Advantage — 1 Android Phone (<1K Follow) + Windows & MacBook + 1-Minute @username. */
  const AnyDeviceScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
    return (
      <AbsoluteFill>
        <FullBleedStage videoSrc="img/san-khau-live/videos/hoasi_demo_live.mp4" startFrom={90} />
        <CinemaVignette dimMiddle={0.64} />
        <CinemaHeader
          kicker="KÊNH DƯỚI 1.000 FOLLOW VẪN MỞ ĐƯỢC"
          kickerBg="#10B981"
          lines={["CHƯA CÓ PC VẪN LIVE ĐƯỢC!", "ĐIỆN THOẠI · WIN & MACBOOK"]}
          accentColor="#FACC15"
        />

        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 528,
            width: STAGE_W,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <CinemaFeatureCard
            tag="LỢI THẾ CHO KÊNH MỚI"
            tagBg="#10B981"
            title="📱 Dùng thẳng trên 1 Điện thoại Android"
            body="Chưa đủ 1.000 follow hay chưa có máy tính vẫn lên sóng chuyên nghiệp"
            at={3}
            highlight
          />
          <CinemaFeatureCard
            tag="ĐẦY ĐỦ HỆ ĐIỀU HÀNH"
            tagBg="#FACC15"
            tagText="#0F172A"
            title="💻 Hỗ trợ cả Windows & MacBook"
            body="Nhẹ máy, vận hành êm ái suốt nhiều giờ bán hàng liên tục"
            at={12}
          />
          <CinemaFeatureCard
            tag="KẾT NỐI 1 PHÚT · AN TOÀN 100%"
            tagBg="#E11D48"
            title="✓ Chỉ điền @tên_kênh · Nhạc sạch"
            body="Không cần đăng nhập tài khoản · Nhạc nền tự tạo an toàn bản quyền"
            at={secondBeat}
            highlight
          />
        </div>
      </AbsoluteFill>
    );
  };

  /** SCENE 6: Evergreen CTA — Free Games + Free Trial on Sân Khấu Live + 3.2s Steady Hold. */
  const CtaScene: React.FC<SceneProps> = ({duration}) => {
    const frame = useCurrentFrame();
    const settleEnd = Math.min(45, Math.max(24, duration - 96));
    const wallIn = interpolate(frame, [0, 14], [0, 1], {...clamp, easing: easeOut});
    const wallScale = interpolate(frame, [0, settleEnd], [1.03, 1.0], {...clamp, easing: easeOut});
    const ctaIn = interpolate(frame, [8, 22], [0, 1], {...clamp, easing: easeOut});

    return (
      <AbsoluteFill>
        <FullBleedStage videoSrc="img/san-khau-live/videos/live_worldmap_demo_live.mp4" startFrom={60} />
        <CinemaVignette dimMiddle={0.68} />

        <CinemaHeader
          kicker="CÓ SẴN GAME MIỄN PHÍ & DÙNG THỬ NGAY"
          kickerBg="#FACC15"
          kickerText="#0F172A"
          lines={["CHỌN GAME DÙNG THỬ TỐI NAY"]}
          accentColor="#FACC15"
        />

        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 444,
            width: STAGE_W,
            height: 462,
            borderRadius: 26,
            padding: 12,
            backgroundColor: "rgba(15,23,42,0.95)",
            border: "3.5px solid #FACC15",
            boxShadow: "0 24px 52px rgba(0,0,0,0.55)",
            opacity: wallIn,
            transform: `translateY(${(1 - wallIn) * 16}px)`,
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "repeat(3, 1fr)",
              gap: 10,
              transform: `scale(${wallScale})`,
            }}
          >
            {ALL_BANNERS.slice(0, 9).map((src, i) => (
              <div
                key={i}
                style={{borderRadius: 12, overflow: "hidden", border: "1.5px solid rgba(255,255,255,0.22)"}}
              >
                <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 926,
            width: STAGE_W,
            borderRadius: 24,
            padding: "22px 26px",
            backgroundColor: "#FFFFFF",
            border: "3.5px solid #FACC15",
            boxShadow: "0 22px 48px rgba(0,0,0,0.55)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: ctaIn,
            transform: `translateY(${(1 - ctaIn) * 16}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{display: "flex", alignItems: "center", gap: 18}}>
            <Img
              src={staticFile("img/san-khau-live/avatar-duong.jpg")}
              style={{width: 92, height: 92, borderRadius: 22, objectFit: "cover", flexShrink: 0}}
            />
            <div style={{display: "flex", flexDirection: "column", gap: 8, flex: 1, minWidth: 0}}>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontWeight: 800,
                  fontSize: 20.5,
                  color: "#0D9488",
                  textTransform: "uppercase",
                  letterSpacing: 0.4,
                  whiteSpace: "nowrap",
                }}
              >
                ★ Có sẵn loạt Game miễn phí · Dùng thử ngay
              </div>
              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 14,
                  backgroundColor: "#E11D48",
                  color: "#FFFFFF",
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 27,
                  letterSpacing: -0.2,
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  boxShadow: "0 8px 20px rgba(225,29,72,0.28)",
                }}
              >
                duongbirken.deta.vn/san-khau-live
              </div>
            </div>
          </div>

          <div style={{display: "flex", justifyContent: "space-between", gap: 12}}>
            {[
              "✓ Liên tục ra game mới",
              "✓ ĐT Android · Win · Mac",
              "✓ Chỉ điền @tên_kênh",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "10px 8px",
                  borderRadius: 12,
                  backgroundColor: "#FFF1F2",
                  border: "1.5px solid rgba(225,29,72,0.26)",
                  fontFamily: FONT.sans,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#0F172A",
                  textAlign: "center",
                  whiteSpace: "nowrap",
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

  return {
    hook: HookScene,
    "montage-hot": MontageHotScene,
    "montage-keep": MontageKeepScene,
    "how-it-works": HowItWorksScene,
    "any-device": AnyDeviceScene,
    cta: CtaScene,
  };
};

export const HubPortraitCover: React.FC<{safe: boolean; variant: SanKhauHookVariant}> = ({
  safe,
  variant,
}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <FullBleedStage imgSrc="img/san-khau-live/stages/cauca-916.jpg" zoomEnd={1} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,10,22,0.92) 0%, rgba(7,10,22,0.82) 48%, rgba(7,10,22,0.88) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 38,
          padding: "10px 22px",
          borderRadius: 10,
          backgroundColor: "#E11D48",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 29,
          letterSpacing: 1.1,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        }}
      >
        {variant.coverBadge}
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 114,
          width: 860,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 88,
          lineHeight: 1.04,
          letterSpacing: -0.6,
          textTransform: "uppercase",
          textShadow: "0 8px 26px rgba(0,0,0,0.85)",
        }}
      >
        <div style={{color: "#FFFFFF", whiteSpace: "nowrap"}}>{variant.coverLines[0]}</div>
        <div style={{color: "#FACC15", whiteSpace: "nowrap"}}>{variant.coverLines[1]}</div>
        <div style={{color: "#34D399", whiteSpace: "nowrap"}}>{variant.coverLines[2]}</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 436,
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "10px 26px 10px 12px",
          borderRadius: 999,
          backgroundColor: "rgba(15,23,42,0.92)",
          border: "3px solid #FACC15",
          boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
        }}
      >
        <Img
          src={staticFile("img/san-khau-live/avatar-duong.jpg")}
          style={{width: 66, height: 66, borderRadius: 999, objectFit: "cover"}}
        />
        <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 32, color: "#FFFFFF"}}>
          Sân Khấu Live
        </span>
        <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 26, color: "#FACC15"}}>
          · @duongbirken
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 84,
          top: 848,
          width: 832,
          height: 540,
          borderRadius: 28,
          padding: 12,
          backgroundColor: "#0F172A",
          border: "4px solid #FACC15",
          boxShadow: "0 24px 56px rgba(0,0,0,0.55)",
          transform: "rotate(-1deg)",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(3, 1fr)",
            gap: 9,
            borderRadius: 18,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {ALL_BANNERS.slice(0, 9).map((src, i) => (
            <div key={i} style={{overflow: "hidden", borderRadius: 10}}>
              <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              right: 14,
              bottom: 14,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#10B981",
              color: "#FFFFFF",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 29,
              letterSpacing: 0.8,
              boxShadow: "0 8px 22px rgba(0,0,0,0.55)",
            }}
          >
            CÓ SẴN GAME MIỄN PHÍ · MỞ RỘNG LIÊN TỤC
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
