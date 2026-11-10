import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SlotWord } from "../caption/SlotWord";
import { StrikeReplace } from "../caption/StrikeReplace";
import { Typewriter } from "../caption/Typewriter";
import { WordSlam } from "../caption/WordSlam";
import { CompareBars, type Bar } from "../chart/CompareBars";
import { Odometer } from "../chart/Odometer";
import { ProgressRing } from "../chart/ProgressRing";
import { UnitGrid } from "../chart/UnitGrid";
import { COVER_BAND, PANEL_LEFT, PANEL_MAX_W } from "../frame/SafeZones";
import type { SceneComponent, SceneProps } from "../frame/ShortsTemplate";
import {
  at as mapAt,
  boxAround,
  move as mapMove,
  NEIGHBOURS,
  Pin,
  Ping,
  Region,
  Route,
  VIETNAM_VIEWS,
  VietnamMap,
} from "../map";
import {
  CLOSE,
  FIT,
  Globe,
  GlobePin,
  spaceBackground,
  viewTrack,
  type GlobeLonLat,
} from "../map/globe";
import { GlobeBorders, GlobeLine, GlobeTravel, graticule } from "../map/globe-line";
import { ArrowMark } from "../marks/ArrowMark";
import { CircleMark } from "../marks/CircleMark";
import { Stamp } from "../marks/Stamp";
import { Underline } from "../marks/Underline";
import { clamp, ease, easeOut, fade, ramp } from "../motion/anim";
import { Stars } from "../nature";
import { DARK_PALETTE, EDITORIAL_PALETTE, FONT, H, MEDICAL_PALETTE, W, type Palette } from "../theme";

const GLOBE_GRID = graticule(30);

/**
 * Deckle / torn-paper SVG path at y ≈ 1305 px separating the visual stage
 * from the TikTok-safe caption band (y = 1320..1455 px, clear of bottom UI).
 */
const DECKLE_Y = 1305;

const buildDecklePath = (): string => {
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= W; x += 18) {
    const wave = Math.sin(x * 0.07) * 2.5 + Math.cos(x * 0.19) * 1.8;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  pts.push(`L ${W} ${H} L 0 ${H} Z`);
  return pts.join(" ");
};

const DECKLE_FILL_PATH = buildDecklePath();

const buildDeckleLinePath = (): string => {
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= W; x += 18) {
    const wave = Math.sin(x * 0.07) * 2.5 + Math.cos(x * 0.19) * 1.8;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  return pts.join(" ");
};

const DECKLE_LINE_PATH = buildDeckleLinePath();

/**
 * Warm editorial newsprint background (#EAE3D2) with subtle vignette and
 * a torn-paper deckle edge separating the lower caption zone.
 */
export const EditorialPaperBackdrop: React.FC<{ palette?: Palette }> = ({ palette = EDITORIAL_PALETTE }) => (
  <AbsoluteFill style={{ backgroundColor: palette.bg }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 90% 75% at 50% 42%, rgba(255,252,245,0.45) 0%, rgba(234,227,210,0.2) 60%, rgba(196,186,164,0.38) 100%)",
      }}
    />
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <path d={DECKLE_FILL_PATH} fill={palette.deep} opacity={0.65} />
      <path d={DECKLE_LINE_PATH} fill="none" stroke="rgba(120,110,95,0.22)" strokeWidth={3} />
      <path d={DECKLE_LINE_PATH} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.5} transform="translate(0, 2)" />
    </svg>
  </AbsoluteFill>
);

/**
 * Dark Data Documentary Backdrop (#0B1016) with subtle engineering grid,
 * cyan/amber radial glow, and lower caption deckle divider.
 */
export const DarkDataBackdrop: React.FC<{ palette?: Palette }> = ({ palette = DARK_PALETTE }) => (
  <AbsoluteFill style={{ backgroundColor: palette.bg }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 85% 65% at 50% 34%, rgba(63,208,255,0.16) 0%, rgba(255,200,61,0.06) 48%, rgba(11,16,22,0.95) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(63,208,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(63,208,255,0.06) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        opacity: 0.75,
      }}
    />
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <path d={DECKLE_FILL_PATH} fill={palette.deep} opacity={0.92} />
      <path d={DECKLE_LINE_PATH} fill="none" stroke="rgba(63,208,255,0.35)" strokeWidth={2.5} />
    </svg>
  </AbsoluteFill>
);

/**
 * Medical Warm Clean Backdrop (#F4F7F5) for healthcare & diabetic footwear videos:
 * soft clinical ivory-mint gradient, subtle dot matrix, and soothing teal divider.
 */
export const MedicalBackdrop: React.FC<{ palette?: Palette }> = ({ palette = MEDICAL_PALETTE }) => (
  <AbsoluteFill style={{ backgroundColor: palette.bg }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 35%, rgba(255,255,255,0.85) 0%, rgba(244,247,245,0.4) 60%, rgba(210,228,223,0.45) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(15,118,110,0.09) 1.5px, transparent 1.5px)",
        backgroundSize: "36px 36px",
        opacity: 0.65,
      }}
    />
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <path d={DECKLE_FILL_PATH} fill={palette.deep} opacity={0.85} />
      <path d={DECKLE_LINE_PATH} fill="none" stroke="rgba(15,118,110,0.28)" strokeWidth={2.5} />
    </svg>
  </AbsoluteFill>
);

/**
 * Top 1/3 photo or video B-roll header with slow Ken Burns push-in and
 * soft gradient dissolve into the warm cream paper or dark background.
 */
export const TopMediaHeader: React.FC<{
  src: string;
  durationInFrames: number;
  height?: number;
  zoomFrom?: number;
  zoomTo?: number;
  darkScrim?: boolean;
  paperColor?: string;
}> = ({
  src,
  durationInFrames,
  height = 760,
  zoomFrom = 1.0,
  zoomTo = 1.1,
  darkScrim = false,
  paperColor = EDITORIAL_PALETTE.bg,
}) => {
    const frame = useCurrentFrame();
    const scale = interpolate(frame, [0, Math.max(30, durationInFrames)], [zoomFrom, zoomTo], clamp);
    const isVideo = /\.(mp4|webm|mov)$/i.test(src);
    const resolved = src.startsWith("http") ? src : staticFile(src);
    const isDarkBg = paperColor === "#0B1016" || paperColor.startsWith("#0");
    const isMedicalBg = paperColor.toUpperCase() === "#F4F7F5";
    const rgbFade = isDarkBg ? "11,16,22" : isMedicalBg ? "244,247,245" : "234,227,210";

    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height, overflow: "hidden" }}>
        <div style={{ width: "100%", height: "100%", transform: `scale(${scale})`, transformOrigin: "50% 40%" }}>
          {isVideo ? (
            <OffthreadVideo src={resolved} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <Img src={resolved} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          )}
        </div>
        {darkScrim ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(10,14,20,0.42) 0%, rgba(10,14,20,0.18) 55%, transparent 100%)",
            }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, rgba(${rgbFade},0.06) 0%, rgba(${rgbFade},0.34) 52%, rgba(${rgbFade},0.9) 84%, ${paperColor} 100%)`,
          }}
        />
      </div>
    );
  };

/**
 * Rectangular ink-black kicker pill: e.g. "GIÀY DÉP · THỊ TRƯỜNG HOA KỲ", "BÀI HỌC".
 */
export const EditorialKicker: React.FC<{
  text: string;
  left?: number;
  top?: number;
  at?: number;
  bg?: string;
  color?: string;
}> = ({ text, left = 84, top = 265, at = 0, bg = "#141414", color = "#FFFFFF" }) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 10], [0, 1], { ...clamp, easing: easeOut });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        display: "inline-block",
        padding: "10px 20px",
        backgroundColor: bg,
        color,
        fontFamily: FONT.display,
        fontWeight: 700,
        fontSize: 28,
        letterSpacing: 1.4,
        textTransform: "uppercase",
        lineHeight: 1.1,
        opacity: k,
        transform: `translateY(${(1 - k) * 14}px)`,
        boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
      }}
    >
      {text}
    </div>
  );
};

/**
 * Bold condensed uppercase headline ("GIÀY VIỆT VƯỢT TRUNG QUỐC", "CẢ NƯỚC LẠI TĂNG RẤT CHẬM").
 */
export const EditorialHeadline: React.FC<{
  lines: string[];
  left?: number;
  top?: number;
  at?: number;
  tone?: "light" | "dark" | "red";
  size?: number;
}> = ({ lines, left = 84, top = 345, at = 4, tone = "dark", size = 96 }) => {
  const frame = useCurrentFrame();
  const color = tone === "light" ? "#FFFFFF" : tone === "red" ? "#D94126" : "#141414";
  const shadow =
    tone === "light"
      ? "0 6px 24px rgba(0,0,0,0.55), 0 2px 6px rgba(0,0,0,0.45)"
      : "0 2px 10px rgba(234,227,210,0.65)";
  const availW = W - left * 2;
  const maxChars = Math.max(1, ...lines.map((l) => l.length));
  const fittedSize = Math.max(46, Math.min(size, Math.floor(availW / (maxChars * 0.53))));

  return (
    <div style={{ position: "absolute", left, top, width: availW }}>
      {lines.map((line, i) => {
        const start = at + i * 5;
        const k = interpolate(frame, [start, start + 12], [0, 1], { ...clamp, easing: easeOut });
        return (
          <div
            key={`${i}-${line}`}
            style={{
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: fittedSize,
              lineHeight: 1.08,
              letterSpacing: -0.5,
              textTransform: "uppercase",
              color,
              textShadow: shadow,
              opacity: k,
              transform: `translateY(${(1 - k) * 22}px)`,
              marginBottom: 6,
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Tilted terracotta red ribbon stamp ("3 THÁNG ĐẦU NĂM 2026", "MỘT THỊ TRƯỜNG CHƯA LÀ TẤT CẢ").
 */
export const EditorialRibbonStamp: React.FC<{
  text: string;
  left?: number;
  top?: number;
  at?: number;
  rotate?: number;
  bg?: string;
  size?: number;
}> = ({ text, left = 84, top = 660, at = 12, rotate = -2.2, bg = "#D94126", size = 44 }) => {
  const frame = useCurrentFrame();
  const hit = interpolate(frame, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const scale = interpolate(hit, [0, 1], [1.35, 1]);
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        padding: "12px 26px",
        backgroundColor: bg,
        color: "#FFFFFF",
        fontFamily: FONT.display,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: 1,
        textTransform: "uppercase",
        lineHeight: 1.1,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        transformOrigin: "0% 50%",
        opacity: interpolate(frame, [at, at + 5], [0, 1], clamp),
        boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
      }}
    >
      {text}
    </div>
  );
};

/**
 * Large terracotta red animated statistic ("40,24%", "18,27%", "20,24 TỶ USD")
 * with Vietnamese comma decimals and a bold sub-caption underneath.
 */
export const EditorialBigStat: React.FC<{
  value: number;
  fromValue?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  subtitle?: string;
  subtitleColor?: string;
  left?: number;
  top?: number;
  at?: number;
  frames?: number;
  color?: string;
  size?: number;
}> = ({
  value,
  fromValue = 0,
  decimals = 2,
  prefix = "",
  suffix = "%",
  subtitle,
  subtitleColor = "#141414",
  left = 84,
  top = 345,
  at = 4,
  frames = 26,
  color = "#D94126",
  size = 138,
}) => {
    const frame = useCurrentFrame();
    const show = interpolate(frame, [at - 2, at + 8], [0, 1], { ...clamp, easing: easeOut });
    const k = interpolate(frame, [at, at + frames], [0, 1], { ...clamp, easing: ease });
    const cur = fromValue + (value - fromValue) * k;
    const formatted = cur.toFixed(decimals).replace(".", ",");

    return (
      <div
        style={{
          position: "absolute",
          left,
          top,
          width: W - left * 2,
          opacity: show,
          transform: `translateY(${(1 - show) * 18}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: size,
            lineHeight: 1.02,
            color,
            letterSpacing: -2,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {prefix}
          {formatted}
          {suffix}
        </div>
        {subtitle ? (
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 34,
              lineHeight: 1.3,
              color: subtitleColor,
            }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    );
  };

/**
 * Tilted Polaroid evidence card with caption and provenance source line underneath.
 */
export const EditorialPolaroid: React.FC<{
  src: string;
  caption: string;
  source?: string;
  sourceColor?: string;
  left?: number;
  top?: number;
  width?: number;
  imageHeight?: number;
  at?: number;
  rotate?: number;
}> = ({
  src,
  caption,
  source,
  sourceColor = "#2C2925",
  left = 84,
  top = 650,
  width = 430,
  imageHeight = 250,
  at = 14,
  rotate = -2.2,
}) => {
    const frame = useCurrentFrame();
    const k = interpolate(frame, [at, at + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
    const resolved = src.startsWith("http") ? src : staticFile(src);

    return (
      <div style={{ position: "absolute", left, top, opacity: k, transform: `translateY(${(1 - k) * 24}px)` }}>
        <div
          style={{
            width,
            backgroundColor: "#FFFFFF",
            border: "3px solid #141414",
            padding: "16px 16px 22px 16px",
            boxShadow: "0 14px 28px rgba(0,0,0,0.14)",
            transform: `rotate(${rotate}deg)`,
            transformOrigin: "50% 50%",
          }}
        >
          <div style={{ width: "100%", height: imageHeight, backgroundColor: "#141414", overflow: "hidden" }}>
            <Img src={resolved} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 25,
              color: "#141414",
              textTransform: "uppercase",
              letterSpacing: 0.6,
            }}
          >
            {caption}
          </div>
        </div>
        {source ? (
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT.sans,
              fontWeight: 700,
              fontSize: 25,
              color: sourceColor,
            }}
          >
            {source}
          </div>
        ) : null}
      </div>
    );
  };

/**
 * Editorial Channel Outro ("THEO DÕI KÊNH") with hand-drawn red CircleMark,
 * curved ArrowMark, channel badge and tagline.
 */
export const EditorialChannelBadge: React.FC<{
  logoSrc: string;
  handle: string;
  hashtag?: string;
  palette?: Palette;
  variant?: "video" | "cover";
  position?: "top-left" | "bottom";
  top?: number;
}> = ({ logoSrc, handle, hashtag, palette = EDITORIAL_PALETTE, variant = "video", position = "bottom", top }) => {
  const isDark = palette.bg === "#0B1016";
  const resolved = logoSrc.startsWith("http") ? logoSrc : staticFile(logoSrc);
  const isCover = variant === "cover";
  const isTopLeft = position === "top-left";
  const resolvedTop = top ?? (isCover ? 1030 : isTopLeft ? 174 : 1555);

  if (isCover) {
    return (
      <div
        style={{
          position: "absolute",
          left: 84,
          top: resolvedTop,
          display: "inline-flex",
          alignItems: "center",
          gap: 20,
          padding: "12px 28px 12px 14px",
          borderRadius: 999,
          backgroundColor: isDark ? "rgba(18,26,35,0.94)" : "rgba(255,255,255,0.94)",
          border: `3.5px solid ${isDark ? "rgba(63,208,255,0.65)" : "#141414"}`,
          boxShadow: "0 10px 26px rgba(0,0,0,0.18)",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 999,
            overflow: "hidden",
            border: `3px solid ${isDark ? "#3FD0FF" : "#D94126"}`,
            flexShrink: 0,
            backgroundColor: "#FFFFFF",
          }}
        >
          <Img
            src={resolved}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
          <span
            style={{
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 34,
              lineHeight: 1.05,
              color: isDark ? "#FFFFFF" : "#141414",
              letterSpacing: -0.3,
              whiteSpace: "nowrap",
            }}
          >
            {handle}
          </span>
          {hashtag ? (
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: isDark ? "#3FD0FF" : "#D94126",
                color: isDark ? "#0B1016" : "#FFFFFF",
                fontFamily: FONT.display,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 0.8,
                whiteSpace: "nowrap",
              }}
            >
              {hashtag}
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: isTopLeft ? 84 : 105,
        width: isTopLeft ? "auto" : 740,
        top: resolvedTop,
        display: "flex",
        justifyContent: isTopLeft ? "flex-start" : "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "7px 20px 7px 8px",
          borderRadius: 999,
          backgroundColor: isDark ? "rgba(18,26,35,0.92)" : "rgba(255,255,255,0.95)",
          border: `2.5px solid ${isDark ? "rgba(63,208,255,0.55)" : "#141414"}`,
          boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
        }}
      >
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: 999,
            overflow: "hidden",
            border: `2.5px solid ${isDark ? "#3FD0FF" : "#D94126"}`,
            flexShrink: 0,
            backgroundColor: "#FFFFFF",
          }}
        >
          <Img
            src={resolved}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
          />
        </div>
        <span
          style={{
            fontFamily: FONT.sans,
            fontWeight: 800,
            fontSize: 25,
            color: isDark ? "#FFFFFF" : "#141414",
            letterSpacing: -0.2,
            whiteSpace: "nowrap",
          }}
        >
          {handle}
        </span>
        {hashtag ? (
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: isDark ? "#3FD0FF" : "#D94126",
              color: isDark ? "#0B1016" : "#FFFFFF",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: 0.6,
              whiteSpace: "nowrap",
            }}
          >
            {hashtag}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export type EditorialCoverStyle =
  | "polaroid"
  | "split-vs"
  | "dossier-stamp"
  | "hero-bleed"
  | "stat-spotlight";

export type EditorialCoverProps = {
  style?: EditorialCoverStyle;
  kicker: string;
  headline: string[];
  stat: string;
  stamp: string;
  mediaSrc?: string;
  polaroid?: {
    src: string;
    caption: string;
  };
  splitVs?: {
    leftLabel: string;
    leftPoints: string[];
    rightLabel: string;
    rightPoints: string[];
  };
  dossier?: {
    code?: string;
    quote: string;
    source: string;
  };
  spotlight?: {
    percent?: number;
    statLabel: string;
    points: string[];
  };
  channelBadge?: {
    logoSrc: string;
    handle: string;
    hashtag?: string;
  };
  palette?: Palette;
};

/**
 * Multi-style Cover Renderer (5 distinct layouts inside the 1:1.29 COVER_BAND = 263..1657,
 * keeping y > 1420 clear for TikTok's bottom-left view-count overlay).
 */
export const EditorialCoverCard: React.FC<EditorialCoverProps> = ({
  style = "polaroid",
  kicker,
  headline,
  stat,
  stamp,
  mediaSrc,
  polaroid,
  splitVs,
  dossier,
  spotlight,
  channelBadge,
  palette = EDITORIAL_PALETTE,
}) => {
  const isDark = palette.bg === "#0B1016";
  const isMedical = palette.bg.toUpperCase() === "#F4F7F5";
  const kickerBg = isDark ? "#3FD0FF" : isMedical ? "#0F766E" : "#141414";
  const kickerColor = isDark ? "#0B1016" : "#FFFFFF";
  const visualSrc = polaroid?.src ?? mediaSrc;
  const resolvedVisual = visualSrc ? (visualSrc.startsWith("http") ? visualSrc : staticFile(visualSrc)) : null;

  if (style === "split-vs") {
    const leftLabel = splitVs?.leftLabel ?? "SAI LẦM PHỔ BIẾN";
    const leftPoints = splitVs?.leftPoints ?? [
      "Mũ vỏ nhựa mỏng rỗng ruột",
      "Đội đối phó không cài quai",
    ];
    const rightLabel = splitVs?.rightLabel ?? "CHUẨN SỐNG ĐÁNG GIÁ";
    const rightPoints = splitVs?.rightPoints ?? [
      "Lõi xốp đặc hợp quy tem CR",
      "Giảm 69% chấn thương vùng đầu",
    ];
    return (
      <AbsoluteFill>
        <EditorialKicker text={kicker} left={84} top={COVER_BAND.top + 15} at={-30} bg={kickerBg} color={kickerColor} />
        <EditorialHeadline lines={headline} left={84} top={COVER_BAND.top + 82} at={-30} tone={isDark ? "light" : "dark"} size={84} />
        {channelBadge ? (
          <EditorialChannelBadge
            logoSrc={channelBadge.logoSrc}
            handle={channelBadge.handle}
            hashtag={channelBadge.hashtag}
            palette={palette}
            variant="cover"
            top={COVER_BAND.top + 275}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            right: 84,
            top: COVER_BAND.top + 286,
            padding: "14px 26px",
            borderRadius: 16,
            backgroundColor: "#D94126",
            border: "4px solid #141414",
            fontFamily: FONT.display,
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1,
            color: "#FFFFFF",
            boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
          }}
        >
          {stat}
        </div>
        {resolvedVisual ? (
          <div
            style={{
              position: "absolute",
              left: 84,
              top: 682,
              width: 912,
              height: 290,
              borderRadius: 18,
              border: "4px solid #141414",
              backgroundColor: "#F4EFE2",
              overflow: "hidden",
              boxShadow: "0 14px 32px rgba(0,0,0,0.16)",
            }}
          >
            <Img src={resolvedVisual} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        ) : null}
        {/* Center VS Medallion */}
        <div
          style={{
            position: "absolute",
            left: W / 2 - 44,
            top: 930,
            width: 88,
            height: 88,
            borderRadius: 999,
            backgroundColor: "#141414",
            border: "5px solid #FAF6EC",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT.display,
            fontSize: 40,
            fontWeight: 700,
            color: "#FFC83D",
            boxShadow: "0 10px 24px rgba(0,0,0,0.28)",
            zIndex: 5,
          }}
        >
          VS
        </div>
        {/* Two comparison cards */}
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 995,
            width: 912,
            display: "flex",
            gap: 24,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFF5F5",
              border: "4px solid #D94126",
              borderRadius: 18,
              padding: "22px 22px 24px 22px",
              boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                borderRadius: 8,
                backgroundColor: "#D94126",
                color: "#FFFFFF",
                fontFamily: FONT.display,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 0.8,
                marginBottom: 14,
              }}
            >
              ✕ {leftLabel}
            </div>
            {leftPoints.map((pt, i) => (
              <div
                key={i}
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 800,
                  lineHeight: 1.28,
                  color: "#141414",
                  marginBottom: i < leftPoints.length - 1 ? 10 : 0,
                }}
              >
                • {pt}
              </div>
            ))}
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#F0FDF4",
              border: "4px solid #1E5B53",
              borderRadius: 18,
              padding: "22px 22px 24px 22px",
              boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                borderRadius: 8,
                backgroundColor: "#1E5B53",
                color: "#FFFFFF",
                fontFamily: FONT.display,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 0.8,
                marginBottom: 14,
              }}
            >
              ✓ {rightLabel}
            </div>
            {rightPoints.map((pt, i) => (
              <div
                key={i}
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 800,
                  lineHeight: 1.28,
                  color: "#141414",
                  marginBottom: i < rightPoints.length - 1 ? 10 : 0,
                }}
              >
                • {pt}
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (style === "dossier-stamp") {
    const docCode = dossier?.code ?? "HỒ SƠ KIỂM CHỨNG · VERIFIED RECORD";
    const docQuote =
      dossier?.quote ??
       polaroid?.caption ??
      "Đầu báo khói đang hoạt động giảm 60% rủi ro khi cháy đêm; tuyệt đối không đốt than củi hay chạy máy phát điện trong phòng kín.";
    const docSource = dossier?.source ?? stamp;
    return (
      <AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: 72,
            top: COVER_BAND.top + 18,
            width: 936,
            backgroundColor: "#FAF6EC",
            border: "5px solid #141414",
            borderRadius: 18,
            padding: "28px 34px 32px 34px",
            boxShadow: "0 24px 52px rgba(0,0,0,0.22)",
            transform: "rotate(-0.5deg)",
          }}
        >
          {/* Top Dossier Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "3.5px solid #141414",
              paddingBottom: 14,
              marginBottom: 18,
            }}
          >
            <span
              style={{
                padding: "8px 18px",
                backgroundColor: "#141414",
                color: "#FFFFFF",
                fontFamily: FONT.display,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1.2,
              }}
            >
              {kicker}
            </span>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 22,
                fontWeight: 700,
                color: "#D94126",
                letterSpacing: 1,
              }}
            >
              {docCode}
            </span>
          </div>

          {/* Headline inside Dossier */}
          <div style={{ marginBottom: 18 }}>
            {headline.map((ln, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT.display,
                  fontSize: 76,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  color: "#141414",
                  textTransform: "uppercase",
                }}
              >
                {ln}
              </div>
            ))}
          </div>

          {/* Framed Evidence Illustration */}
          {resolvedVisual ? (
            <div
              style={{
                width: "100%",
                height: 350,
                border: "3.5px solid #141414",
                borderRadius: 12,
                backgroundColor: "#F4EFE2",
                overflow: "hidden",
                marginBottom: 20,
              }}
            >
              <Img src={resolvedVisual} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          ) : null}

          {/* Quote + Stat Row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 22 }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 30,
                  fontWeight: 700,
                  lineHeight: 1.32,
                  color: "#141414",
                }}
              >
                “{docQuote}”
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: FONT.sans,
                  fontSize: 23,
                  fontWeight: 800,
                  color: "#5A5349",
                }}
              >
                — {docSource}
              </div>
            </div>
            <div
              style={{
                padding: "16px 24px",
                border: "5px solid #D94126",
                borderRadius: 12,
                transform: "rotate(-6deg)",
                textAlign: "center",
                backgroundColor: "rgba(217,65,38,0.08)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontFamily: FONT.display,
                  fontSize: 92,
                  fontWeight: 700,
                  lineHeight: 0.95,
                  color: "#D94126",
                }}
              >
                {stat}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONT.display,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#D94126",
                  letterSpacing: 1,
                }}
              >
                KIỂM CHỨNG
              </div>
            </div>
          </div>

          {/* Channel Footer inside Dossier */}
          {channelBadge ? (
            <div
              style={{
                marginTop: 22,
                paddingTop: 16,
                borderTop: "2.5px dashed rgba(20,20,20,0.28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 999,
                    overflow: "hidden",
                    border: "3px solid #D94126",
                  }}
                >
                  <Img
                    src={channelBadge.logoSrc.startsWith("http") ? channelBadge.logoSrc : staticFile(channelBadge.logoSrc)}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                  />
                </div>
                <div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 800, color: "#141414" }}>
                    {channelBadge.handle}
                  </div>
                  <div style={{ fontFamily: FONT.display, fontSize: 22, fontWeight: 700, color: "#D94126" }}>
                    {channelBadge.hashtag ?? "#howtolivebetter"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#D94126",
                  color: "#FFFFFF",
                  fontFamily: FONT.display,
                  fontSize: 26,
                  fontWeight: 700,
                  borderRadius: 8,
                }}
              >
                {stamp}
              </div>
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (style === "hero-bleed") {
    return (
      <AbsoluteFill>
        {/* Top Framed Photo / Illustration Stage */}
        <div
          style={{
            position: "absolute",
            left: 64,
            top: COVER_BAND.top + 12,
            width: 952,
            height: 720,
            borderRadius: 24,
            border: "5px solid #141414",
            backgroundColor: "#141414",
            overflow: "hidden",
            boxShadow: "0 22px 48px rgba(0,0,0,0.28)",
          }}
        >
          {resolvedVisual ? (
            <Img src={resolvedVisual} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : null}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(10,14,20,0.45) 0%, rgba(10,14,20,0.05) 45%, rgba(10,14,20,0.75) 100%)",
            }}
          />
          {/* Top-left Kicker over photo */}
          <div
            style={{
              position: "absolute",
              left: 28,
              top: 26,
              padding: "10px 22px",
              backgroundColor: "#D94126",
              color: "#FFFFFF",
              fontFamily: FONT.display,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 1.2,
              borderRadius: 8,
              boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
            }}
          >
            {kicker}
          </div>
          {/* Bottom-right Stat Pill over photo (above the lower-third card) */}
          <div
            style={{
              position: "absolute",
              right: 28,
              bottom: 135,
              padding: "14px 28px",
              backgroundColor: "#FFC83D",
              color: "#141414",
              border: "4px solid #141414",
              fontFamily: FONT.display,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1,
              borderRadius: 16,
              boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
            }}
          >
            {stat}
          </div>
        </div>

        {/* Overlapping Lower-Third High-Contrast News Card */}
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 880,
            width: 912,
            backgroundColor: "#141414",
            border: "5px solid #D94126",
            borderRadius: 24,
            padding: "30px 36px 32px 36px",
            boxShadow: "0 24px 56px rgba(0,0,0,0.38)",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "8px 18px",
              backgroundColor: "#D94126",
              color: "#FFFFFF",
              fontFamily: FONT.display,
              fontSize: 27,
              fontWeight: 700,
              letterSpacing: 1,
              marginBottom: 16,
              borderRadius: 6,
            }}
          >
            {stamp}
          </div>
          {headline.map((ln, idx) => (
            <div
              key={idx}
              style={{
                fontFamily: FONT.display,
                fontSize: 70,
                fontWeight: 700,
                lineHeight: 1.08,
                color: idx === 0 ? "#FFFFFF" : "#FFC83D",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              {ln}
            </div>
          ))}
          {polaroid?.caption ? (
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT.sans,
                fontSize: 26,
                fontWeight: 700,
                color: "rgba(255,255,255,0.86)",
              }}
            >
              {polaroid.caption}
            </div>
          ) : null}
          {channelBadge ? (
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: "2px solid rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 999,
                    overflow: "hidden",
                    border: "3px solid #FFC83D",
                  }}
                >
                  <Img
                    src={channelBadge.logoSrc.startsWith("http") ? channelBadge.logoSrc : staticFile(channelBadge.logoSrc)}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }}
                  />
                </div>
                <div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 800, color: "#FFFFFF" }}>
                    {channelBadge.handle}
                  </div>
                  <div style={{ fontFamily: FONT.display, fontSize: 22, fontWeight: 700, color: "#FFC83D" }}>
                    {channelBadge.hashtag ?? "#duongbirken"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONT.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#FFC83D",
                }}
              >
                BẢN TIN PHÂN TÍCH
              </div>
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  if (style === "stat-spotlight") {
    const pct = spotlight?.percent ?? 60;
    const statLabel = spotlight?.statLabel ?? "GIẢM RỦI RO NGHIÊM TRỌNG";
    const points = spotlight?.points ?? [
      "Không cài dây ghế sau: Lao về trước khi va chạm",
      "Nghị định 168/2024: Phạt 800K – 1.000.000đ",
      "Chỉ mất 3 giây cài dây mỗi chuyến xe",
    ];
    const r = 122;
    const c = 2 * Math.PI * r;
    const dash = (Math.min(100, Math.max(0, pct)) / 100) * c;

    return (
      <AbsoluteFill>
        <EditorialKicker text={kicker} left={84} top={COVER_BAND.top + 18} at={-30} bg={kickerBg} color={kickerColor} />
        <EditorialHeadline lines={headline} left={84} top={COVER_BAND.top + 85} at={-30} tone={isDark ? "light" : "dark"} size={84} />

        {/* Central Spotlight Card */}
        <div
          style={{
            position: "absolute",
            left: 76,
            top: 562,
            width: 928,
            backgroundColor: "#FAF6EC",
            border: "4.5px solid #141414",
            borderRadius: 22,
            padding: "28px 30px",
            boxShadow: "0 20px 46px rgba(0,0,0,0.18)",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {/* Circular Progress Gauge */}
            <div style={{ width: 290, height: 290, position: "relative", flexShrink: 0 }}>
              <svg width={290} height={290} viewBox="0 0 290 290">
                <circle cx={145} cy={145} r={r} fill="#F4EFE2" stroke="rgba(20,20,20,0.14)" strokeWidth={24} />
                <circle
                  cx={145}
                  cy={145}
                  r={r}
                  fill="none"
                  stroke="#D94126"
                  strokeWidth={24}
                  strokeLinecap="round"
                  strokeDasharray={`${dash} ${c}`}
                  transform="rotate(-90 145 145)"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 78,
                    fontWeight: 700,
                    lineHeight: 0.95,
                    color: "#D94126",
                  }}
                >
                  {stat}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    maxWidth: 185,
                    fontFamily: FONT.display,
                    fontSize: 18,
                    lineHeight: 1.15,
                    fontWeight: 700,
                    color: "#141414",
                  }}
                >
                  {statLabel}
                </div>
              </div>
            </div>

            {/* Right Illustration or Bullet Points */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
              {resolvedVisual ? (
                <div
                  style={{
                    width: "100%",
                    height: 270,
                    borderRadius: 14,
                    border: "3.5px solid #141414",
                    backgroundColor: "#F4EFE2",
                    overflow: "hidden",
                  }}
                >
                  <Img src={resolvedVisual} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
              ) : null}
            </div>
          </div>

          {/* Key Takeaways Strip */}
          <div
            style={{
              backgroundColor: "#F4EFE2",
              border: "3px solid #141414",
              borderRadius: 14,
              padding: "18px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {points.map((pt, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 27,
                  fontWeight: 800,
                  color: "#141414",
                  lineHeight: 1.28,
                }}
              >
                ✓ {pt}
              </div>
            ))}
          </div>
        </div>

        <EditorialRibbonStamp text={stamp} left={84} top={1175} at={-30} bg="#D94126" size={38} />
        {channelBadge ? (
          <EditorialChannelBadge
            logoSrc={channelBadge.logoSrc}
            handle={channelBadge.handle}
            hashtag={channelBadge.hashtag}
            palette={palette}
            variant="cover"
            top={1270}
          />
        ) : null}
      </AbsoluteFill>
    );
  }

  // Default C1: "polaroid"
  const hasPolaroid = Boolean(polaroid?.src);
  return (
    <AbsoluteFill>
      {mediaSrc ? <TopMediaHeader src={mediaSrc} durationInFrames={90} darkScrim paperColor={palette.bg} /> : null}
      <EditorialKicker
        text={kicker}
        left={84}
        top={COVER_BAND.top + (hasPolaroid ? 18 : 40)}
        at={-30}
        bg={kickerBg}
        color={kickerColor}
      />
      <EditorialHeadline
        lines={headline}
        left={84}
        top={COVER_BAND.top + (hasPolaroid ? 85 : 120)}
        at={-30}
        tone={mediaSrc || isDark ? "light" : "dark"}
        size={hasPolaroid ? 88 : 96}
      />
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + (hasPolaroid ? 300 : 420),
          fontFamily: FONT.display,
          fontSize: hasPolaroid ? 132 : 168,
          fontWeight: 700,
          lineHeight: 1,
          color: palette.warn,
        }}
      >
        {stat}
      </div>
      <EditorialRibbonStamp
        text={stamp}
        left={84}
        top={COVER_BAND.top + (hasPolaroid ? 450 : 630)}
        at={-30}
        bg={isDark ? "#FF4D4D" : "#D94126"}
        size={hasPolaroid ? 38 : 44}
      />
      {channelBadge ? (
        <EditorialChannelBadge
          logoSrc={channelBadge.logoSrc}
          handle={channelBadge.handle}
          hashtag={channelBadge.hashtag}
          palette={palette}
          variant="cover"
          top={hasPolaroid ? 810 : 1030}
        />
      ) : null}
      {polaroid ? (
        <EditorialPolaroid
          src={polaroid.src}
          caption={polaroid.caption}
          left={84}
          top={950}
          width={832}
          imageHeight={380}
          at={-30}
          rotate={-1.1}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const EditorialOutroFollow: React.FC<{
  channelKicker?: string;
  title?: string;
  subtitle?: string;
  tag?: string;
  badgeText?: string;
  logoSrc?: string;
  darkMode?: boolean;
}> = ({
  channelKicker = "CHUYỆN XUẤT KHẨU",
  title = "THEO DÕI KÊNH",
  subtitle = "Mỗi ngày một câu chuyện xuất nhập khẩu bằng số liệu thật",
  tag = "KIẾN THỨC",
  badgeText = "XNK",
  logoSrc,
  darkMode = false,
}) => {
    const frame = useCurrentFrame();
    const show = interpolate(frame, [0, 12], [0, 1], { ...clamp, easing: easeOut });
    const markColor = darkMode ? "#3FD0FF" : "#D94126";
    const resolvedLogo = logoSrc ? (logoSrc.startsWith("http") ? logoSrc : staticFile(logoSrc)) : null;
    const isPhotoLogo = Boolean(logoSrc && /\.(jpe?g|webp)$/i.test(logoSrc));

    return (
      <AbsoluteFill style={{ opacity: show }}>
        <EditorialKicker
          text={channelKicker}
          left={84}
          top={265}
          at={0}
          bg={darkMode ? "#3FD0FF" : "#141414"}
          color={darkMode ? "#0B1016" : "#FFFFFF"}
        />
        {/* Channel circular emblem */}
        <div
          style={{
            position: "absolute",
            left: 112,
            top: 365,
            width: 176,
            height: 176,
            borderRadius: 999,
            backgroundColor: darkMode ? "#121A23" : "#FFFFFF",
            border: `5px solid ${darkMode ? "#3FD0FF" : "#1C355E"}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            boxShadow: "0 10px 26px rgba(0,0,0,0.22)",
          }}
        >
          {resolvedLogo ? (
            <Img
              src={resolvedLogo}
              style={
                isPhotoLogo
                  ? { width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 18%" }
                  : { width: "86%", height: "86%", objectFit: "contain" }
              }
            />
          ) : (
            <>
              <div
                style={{
                  fontFamily: FONT.display,
                  fontWeight: 700,
                  fontSize: 44,
                  color: darkMode ? "#FFFFFF" : "#1C355E",
                  letterSpacing: 1,
                }}
              >
                {badgeText}
              </div>
              <div
                style={{
                  marginTop: 4,
                  padding: "2px 12px",
                  backgroundColor: markColor,
                  color: darkMode ? "#0B1016" : "#FFFFFF",
                  fontFamily: FONT.display,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                NEWS
              </div>
            </>
          )}
        </div>

        {/* Hand-drawn loop & arrow */}
        <CircleMark x={200} y={453} rx={118} ry={108} color={markColor} at={4} frames={16} width={8} />
        <ArrowMark from={[355, 395]} to={[685, 590]} color={markColor} at={10} frames={16} bend={-0.28} width={8} />

        {/* Auto-flowing Flexbox stack so subtitle NEVER overlaps tag */}
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 610,
            width: 780,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 80,
              color: darkMode ? "#FFC83D" : "#D94126",
              textTransform: "uppercase",
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
          <div
            style={{
              maxWidth: 740,
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 34,
              lineHeight: 1.35,
              color: darkMode ? "#FFFFFF" : "#141414",
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              padding: "10px 22px",
              backgroundColor: darkMode ? "#1B2733" : "#141414",
              color: darkMode ? "#3FD0FF" : "#FFFFFF",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: 1.4,
              textTransform: "uppercase",
              borderRadius: 4,
              boxShadow: "0 4px 12px rgba(0,0,0,0.16)",
            }}
          >
            {tag}
          </div>
        </div>
      </AbsoluteFill>
    );
  };

/**
 * Declarative specification for a scene in a Data-Driven Editorial or Dark-Data News video.
 * Allows batch-generating diverse news videos without writing custom React code per video.
 */
export type EditorialSceneSpec =
  | {
    kind: "hero-headline";
    mediaSrc: string;
    darkScrim?: boolean;
    kicker: string;
    headline: string[];
    headlineTone?: "light" | "dark" | "red";
    stamp?: string;
    stampTop?: number;
  }
  | {
    kind: "big-stat";
    mediaSrc?: string;
    kicker: string;
    value: number;
    fromValue?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    subtitle: string;
    stamp?: string;
    polaroid?: { src: string; caption: string; source?: string };
  }
  | {
    kind: "compare-bars";
    mediaSrc?: string;
    illustrationSrc?: string;
    kicker: string;
    headline?: string[];
    bars: Bar[];
    unit?: string;
    focus?: number;
    source?: string;
  }
  | {
    kind: "strike-replace";
    mediaSrc?: string;
    illustrationSrc?: string;
    kicker: string;
    headline?: string[];
    from: string;
    to: string;
    source?: string;
  }
  | {
    kind: "unit-grid";
    mediaSrc?: string;
    kicker: string;
    headline?: string[];
    total: number;
    count: number;
    shape?: "person" | "dot";
    label?: string;
    source?: string;
  }
  | {
    kind: "progress-ring";
    mediaSrc?: string;
    kicker: string;
    headline?: string[];
    value: number;
    decimals?: number;
    label?: string;
    source?: string;
  }
  | {
    kind: "globe-network";
    kicker: string;
    headline?: string[];
    fromLonLat: GlobeLonLat;
    toLonLat: GlobeLonLat;
    pins: Array<{ at: GlobeLonLat; label: string; sub?: string; haloKm?: number }>;
    statBadge?: string;
    source?: string;
  }
  | {
    kind: "vietnam-map";
    kicker: string;
    headline?: string[];
    routeCities?: string[];
    pins?: Array<{ city: string; label: string; sub?: string; side?: "left" | "right" | "top" | "bottom" }>;
    highlightNeighbours?: string[];
    statBadge?: string;
    source?: string;
  }
  | {
    kind: "vertical-timeline";
    mediaSrc?: string;
    illustrationSrc?: string;
    kicker: string;
    headline?: string[];
    events: Array<{ date: string; title: string; detail: string; stat: string; highlight?: boolean }>;
    source?: string;
  }
  | {
    kind: "archive-doc";
    mediaSrc?: string;
    kicker: string;
    headline?: string[];
    docTitle: string;
    quote: string;
    docSource: string;
    chartSrc?: string;
    stampText?: string;
  }
  | {
    kind: "kinetic-type";
    mediaSrc?: string;
    illustrationSrc?: string;
    kicker: string;
    headline?: string[];
    mode: "slot" | "slam" | "odometer";
    slotWords?: string[];
    slotLead?: string;
    slamWord?: string;
    odometerFrom?: number;
    odometerTo?: number;
    subtitle?: string;
    source?: string;
  }
  | {
    kind: "split-compare";
    mediaSrc?: string;
    kicker: string;
    headline?: string[];
    compareImgSrc?: string;
    leftTitle: string;
    leftPoints: string[];
    rightTitle: string;
    rightPoints: string[];
    source?: string;
  }
  | {
    kind: "product-showcase";
    mediaSrc?: string;
    kicker: string;
    headline?: string[];
    productImgSrc: string;
    productName: string;
    price: string;
    oldPrice?: string;
    features: string[];
    offerBadge?: string;
    source?: string;
  }
  | {
    kind: "outro-follow";
    channelKicker?: string;
    title?: string;
    subtitle?: string;
    tag?: string;
    badgeText?: string;
    logoSrc?: string;
  };

export const createEditorialScene = (spec: EditorialSceneSpec): SceneComponent => {
  const Component: React.FC<SceneProps> = ({ duration, palette }) => {
    const frame = useCurrentFrame();
    const isDark = palette.bg === "#0B1016";
    const isMedical = palette.bg.toUpperCase() === "#F4F7F5";
    const kickerBg = isDark ? "#3FD0FF" : isMedical ? "#0F766E" : "#141414";
    const kickerColor = isDark ? "#0B1016" : "#FFFFFF";
    const defaultHeadlineTone = isDark ? "light" : "dark";
    const sourceTextColor = isDark ? "#A7B4C2" : "#5A5349";

    switch (spec.kind) {
      case "hero-headline":
        return (
          <AbsoluteFill>
            <TopMediaHeader
              src={spec.mediaSrc}
              durationInFrames={duration}
              darkScrim={spec.darkScrim}
              paperColor={palette.bg}
            />
            <EditorialKicker text={spec.kicker} left={84} top={265} at={0} bg={kickerBg} color={kickerColor} />
            <EditorialHeadline
              lines={spec.headline}
              left={84}
              top={340}
              at={4}
              tone={spec.headlineTone ?? "light"}
            />
            {spec.stamp ? (
              <EditorialRibbonStamp
                text={spec.stamp}
                left={84}
                top={spec.stampTop ?? 695}
                at={14}
                bg={isDark ? "#FF4D4D" : "#D94126"}
              />
            ) : null}
          </AbsoluteFill>
        );

      case "big-stat":
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={265} at={0} bg={kickerBg} color={kickerColor} />
            <EditorialBigStat
              value={spec.value}
              fromValue={spec.fromValue ?? 0}
              decimals={spec.decimals ?? 2}
              prefix={spec.prefix ?? ""}
              suffix={spec.suffix ?? "%"}
              subtitle={spec.subtitle}
              subtitleColor={isDark ? "#FFFFFF" : "#141414"}
              color={isDark ? "#FFC83D" : "#D94126"}
              left={84}
              top={338}
              at={3}
            />
            {spec.stamp ? (
              <EditorialRibbonStamp
                text={spec.stamp}
                left={84}
                top={spec.polaroid ? 610 : 640}
                at={10}
                bg={isDark ? "#FF4D4D" : "#D94126"}
              />
            ) : null}
            {spec.polaroid ? (
              <EditorialPolaroid
                src={spec.polaroid.src}
                caption={spec.polaroid.caption}
                source={spec.polaroid.source}
                sourceColor={isDark ? "#A7B4C2" : "#2C2925"}
                left={84}
                top={spec.stamp ? 685 : 620}
                at={14}
              />
            ) : null}
          </AbsoluteFill>
        );

      case "compare-bars": {
        const resolvedBarIllus = spec.illustrationSrc
          ? spec.illustrationSrc.startsWith("http")
            ? spec.illustrationSrc
            : staticFile(spec.illustrationSrc)
          : null;
        const barIllusZoom = interpolate(frame, [0, Math.max(45, duration)], [1.0, 1.06], clamp);
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={265} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline
                lines={spec.headline}
                left={84}
                top={340}
                at={3}
                tone={defaultHeadlineTone}
                size={78}
              />
            ) : null}
            <CompareBars
              bars={spec.bars}
              palette={palette}
              at={8}
              unit={spec.unit ?? "%"}
              focus={spec.focus ?? 0}
              top={spec.headline?.length ? 565 : 380}
            />
            {resolvedBarIllus ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  top: 830,
                  width: 832,
                  height: 315,
                  borderRadius: 14,
                  border: "3.5px solid #141414",
                  backgroundColor: "#FAF6EC",
                  overflow: "hidden",
                  boxShadow: "0 14px 32px rgba(0,0,0,0.18)",
                }}
              >
                <Img
                  src={resolvedBarIllus}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${barIllusZoom})`,
                  }}
                />
              </div>
            ) : null}
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: PANEL_LEFT,
                  width: PANEL_MAX_W,
                  top: 1180,
                  fontFamily: FONT.sans,
                  fontWeight: 700,
                  fontSize: 26,
                  color: sourceTextColor,
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );
      }

      case "strike-replace": {
        const strikeMaxLen = Math.max(spec.from.length, spec.to.length);
        const strikeFontSize = strikeMaxLen > 16 ? 72 : strikeMaxLen > 11 ? 88 : 112;
        const resolvedIllus = spec.illustrationSrc
          ? spec.illustrationSrc.startsWith("http")
            ? spec.illustrationSrc
            : staticFile(spec.illustrationSrc)
          : null;
        const illusZoom = interpolate(frame, [0, Math.max(45, duration)], [1.0, 1.07], clamp);
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={255} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline
                lines={spec.headline}
                left={84}
                top={325}
                at={3}
                tone={defaultHeadlineTone}
                size={74}
              />
            ) : null}
            <StrikeReplace
              from={spec.from}
              to={spec.to}
              palette={palette}
              at={10}
              size={resolvedIllus ? Math.min(strikeFontSize, 88) : strikeFontSize}
              top={resolvedIllus ? 515 : spec.headline?.length ? 600 : 450}
            />
            {resolvedIllus ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  top: 790,
                  width: 832,
                  height: 340,
                  borderRadius: 16,
                  border: "4px solid #141414",
                  backgroundColor: "#F4EFE2",
                  overflow: "hidden",
                  boxShadow: "0 16px 36px rgba(0,0,0,0.18)",
                }}
              >
                <Img
                  src={resolvedIllus}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    transform: `scale(${illusZoom})`,
                  }}
                />
              </div>
            ) : null}
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: PANEL_LEFT,
                  width: PANEL_MAX_W,
                  top: 1185,
                  fontFamily: FONT.sans,
                  fontWeight: 700,
                  fontSize: 26,
                  color: sourceTextColor,
                  textAlign: "center",
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );
      }

      case "unit-grid":
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={265} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline
                lines={spec.headline}
                left={84}
                top={340}
                at={3}
                tone={defaultHeadlineTone}
                size={74}
              />
            ) : null}
            <UnitGrid
              total={spec.total}
              count={spec.count}
              cols={spec.total === 10 ? 5 : spec.total > 50 ? 20 : undefined}
              shape={spec.shape ?? "dot"}
              label={spec.label}
              palette={palette}
              at={6}
              top={spec.headline?.length ? 550 : 410}
            />
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: PANEL_LEFT,
                  width: PANEL_MAX_W,
                  top: 1205,
                  fontFamily: FONT.sans,
                  fontWeight: 700,
                  fontSize: 26,
                  color: sourceTextColor,
                  textAlign: "center",
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );

      case "progress-ring":
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={265} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline
                lines={spec.headline}
                left={84}
                top={340}
                at={3}
                tone={defaultHeadlineTone}
                size={74}
              />
            ) : null}
            <ProgressRing
              value={spec.value}
              decimals={spec.decimals ?? 0}
              label={spec.label}
              palette={palette}
              at={8}
              size={430}
              top={spec.headline?.length ? 560 : 400}
            />
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: PANEL_LEFT,
                  width: PANEL_MAX_W,
                  top: 1235,
                  fontFamily: FONT.sans,
                  fontWeight: 700,
                  fontSize: 26,
                  color: sourceTextColor,
                  textAlign: "center",
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );

      case "globe-network": {
        const midLon = (spec.fromLonLat[0] + spec.toLonLat[0]) / 2;
        const midLat = (spec.fromLonLat[1] + spec.toLonLat[1]) / 2;
        const view = viewTrack(frame, [
          { at: 0, view: { lon: midLon - 5, lat: midLat - 8, scale: CLOSE * 0.88 } },
          { at: Math.max(60, duration - 10), view: { lon: midLon + 3, lat: midLat - 10, scale: FIT * 1.15 } },
        ]);
        const draw = ease(interpolate(frame, [10, Math.min(90, Math.max(40, duration - 15))], [0, 1], clamp));
        return (
          <AbsoluteFill style={{ background: spaceBackground(DARK_PALETTE) }}>
            <Stars horizon={H} count={140} on={0.8} />
            <Globe view={view} />
            <GlobeBorders lines={GLOBE_GRID} view={view} opacity={0.22} strokeWidth={1.5} tone="#A6E9FF" />
            <GlobeLine points={[spec.fromLonLat, spec.toLonLat]} view={view} progress={draw} tone="#FFC83D" strokeWidth={6} />
            <GlobeTravel
              points={[spec.fromLonLat, spec.toLonLat]}
              view={view}
              t={draw}
              opacity={draw > 0 && draw < 0.999 ? 1 : 0}
              tone="#FFFFFF"
              size={10}
            />
            {spec.pins.map((p, i) => (
              <GlobePin
                key={p.label}
                at={p.at}
                view={view}
                label={p.label}
                sub={p.sub}
                haloKm={p.haloKm}
                tone={p.haloKm ? "#FFC83D" : "#3FD0FF"}
                on={ramp(frame, 8 + i * 14, 12)}
              />
            ))}
            <EditorialKicker text={spec.kicker} left={84} top={250} at={0} bg="#3FD0FF" color="#0B1016" />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={325} at={3} tone="light" size={72} />
            ) : null}
            {spec.statBadge ? (
              <EditorialRibbonStamp text={spec.statBadge} left={84} top={1135} at={12} bg="#D94126" size={38} />
            ) : null}
            <div
              style={{
                position: "absolute",
                left: 84,
                width: 834,
                top: 1225,
                fontFamily: FONT.sans,
                fontSize: 22,
                fontWeight: 600,
                color: "rgba(255,255,255,0.78)",
                textShadow: "0 1px 6px #000",
              }}
            >
              {spec.source ?? "Globe texture: NASA Blue Marble (public domain)"}
            </div>
            {!isDark ? (
              <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                <path d={DECKLE_FILL_PATH} fill={palette.bg} />
                <path d={DECKLE_FILL_PATH} fill={palette.deep} opacity={0.65} />
                <path d={DECKLE_LINE_PATH} fill="none" stroke="rgba(120,110,95,0.35)" strokeWidth={3} />
              </svg>
            ) : null}
          </AbsoluteFill>
        );
      }

      case "vietnam-map": {
        const routePts = (spec.routeCities ?? ["Hà Nội", "Đà Nẵng", "TP. Hồ Chí Minh"]).map((c) => mapAt(c));
        const box = mapMove(frame, {
          from: VIETNAM_VIEWS.wide,
          to: boxAround(106.0, 15.2, 11.2),
          frames: [0, Math.max(60, duration - 10)],
        });
        const k = ramp(frame, 14, Math.min(85, Math.max(40, duration - 20)));
        const neighbours = (spec.highlightNeighbours ?? [])
          .map((iso) => NEIGHBOURS.find((n) => n.iso === iso))
          .filter(Boolean);
        return (
          <AbsoluteFill style={{ backgroundColor: "#0D151F" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: "translateY(85px) scale(0.84)",
                transformOrigin: "50% 50%",
              }}
            >
              <VietnamMap box={box} countryLabels={["LAO", "KHM", "THA", "VNM"]} archipelagos={fade(frame, 4, 16)} rivers={0.85}>
                {neighbours.map((n, idx) =>
                  n ? (
                    <Region
                      key={n.iso}
                      d={n.d}
                      opacity={fade(frame, 10 + idx * 16, 20)}
                      color={idx % 2 === 0 ? "#FFC83D" : "#3FD0FF"}
                    />
                  ) : null,
                )}
                {routePts.length >= 2 ? <Route points={routePts} progress={k} head width={6} /> : null}
                {(spec.pins ?? []).map((p, idx) => {
                  const coord = mapAt(p.city);
                  return (
                    <React.Fragment key={p.city}>
                      <Ping at={coord} phase={((frame + idx * 15) % 40) / 40} color="#3FD0FF" />
                      <Pin
                        at={coord}
                        label={p.label}
                        sub={p.sub}
                        size={32}
                        side={p.side ?? "left"}
                        opacity={fade(frame, 12 + idx * 14, 12)}
                      />
                    </React.Fragment>
                  );
                })}
              </VietnamMap>
            </div>
            <EditorialKicker text={spec.kicker} left={84} top={250} at={0} bg="#3FD0FF" color="#0B1016" />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={325} at={3} tone="light" size={70} />
            ) : null}
            {spec.statBadge ? (
              <EditorialRibbonStamp text={spec.statBadge} left={84} top={1205} at={12} bg="#D94126" size={38} />
            ) : null}
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  top: 1295,
                  fontFamily: FONT.sans,
                  fontSize: 23,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.8)",
                  textShadow: "0 2px 8px rgba(0,0,0,0.9)",
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );
      }

      case "vertical-timeline": {
        const lineK = interpolate(frame, [6, Math.min(65, Math.max(30, duration - 15))], [0, 1], { ...clamp, easing: easeOut });
        const resolvedTlIllus = spec.illustrationSrc
          ? spec.illustrationSrc.startsWith("http")
            ? spec.illustrationSrc
            : staticFile(spec.illustrationSrc)
          : null;
        const tlIllusZoom = interpolate(frame, [0, Math.max(45, duration)], [1.0, 1.06], clamp);
        const topStart = spec.headline?.length ? (resolvedTlIllus ? 505 : 545) : 410;
        const rowH = resolvedTlIllus ? 136 : 165;
        const totalLineH = Math.max(120, (spec.events.length - 1) * rowH);
        const accentColor = isDark ? "#3FD0FF" : isMedical ? "#0F766E" : "#D94126";
        const cardBg = isDark ? "rgba(27,39,51,0.92)" : "#FFFFFF";
        const cardBorder = isDark ? "rgba(63,208,255,0.35)" : isMedical ? "rgba(15,118,110,0.35)" : "#141414";
        const textColor = isDark ? "#FFFFFF" : "#141414";
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={255} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={330} at={3} tone={defaultHeadlineTone} size={74} />
            ) : null}
            {/* Vertical timeline spine */}
            <div
              style={{
                position: "absolute",
                left: 108,
                top: topStart + 28,
                width: 6,
                height: totalLineH * lineK,
                backgroundColor: accentColor,
                borderRadius: 99,
                boxShadow: isDark ? `0 0 18px ${accentColor}` : "none",
              }}
            />
            {spec.events.map((ev, i) => {
              const appear = interpolate(frame, [6 + i * 12, 18 + i * 12], [0, 1], { ...clamp, easing: easeOut });
              const y = topStart + i * rowH;
              const badgeBg = ev.highlight ? (isDark ? "#FFC83D" : "#D94126") : isDark ? "#121A23" : "#141414";
              const badgeText = ev.highlight && isDark ? "#0B1016" : "#FFFFFF";
              return (
                <div
                  key={`${ev.date}-${i}`}
                  style={{
                    position: "absolute",
                    left: 84,
                    top: y,
                    width: 834,
                    display: "flex",
                    alignItems: "center",
                    opacity: appear,
                    transform: `translateX(${(1 - appear) * 26}px)`,
                  }}
                >
                  {/* Node dot */}
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 999,
                      backgroundColor: ev.highlight ? (isDark ? "#FFC83D" : "#D94126") : accentColor,
                      border: `5px solid ${isDark ? "#0B1016" : palette.bg}`,
                      boxShadow: "0 4px 14px rgba(0,0,0,0.28)",
                      flexShrink: 0,
                    }}
                  />
                  {/* Event card */}
                  <div
                    style={{
                      marginLeft: 28,
                      flex: 1,
                      backgroundColor: cardBg,
                      border: `3px solid ${ev.highlight ? (isDark ? "#FFC83D" : "#D94126") : cardBorder}`,
                      borderRadius: 16,
                      padding: resolvedTlIllus ? "14px 22px" : "18px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.16)",
                    }}
                  >
                    <div style={{ paddingRight: 16 }}>
                      <div
                        style={{
                          fontFamily: FONT.display,
                          fontSize: 25,
                          fontWeight: 700,
                          color: ev.highlight ? (isDark ? "#FFC83D" : "#D94126") : accentColor,
                          letterSpacing: 1,
                          textTransform: "uppercase",
                        }}
                      >
                        {ev.date} · {ev.title}
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontFamily: FONT.sans,
                          fontSize: resolvedTlIllus ? 24 : 26,
                          fontWeight: 700,
                          color: textColor,
                          lineHeight: 1.25,
                        }}
                      >
                        {ev.detail}
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "10px 18px",
                        borderRadius: 10,
                        backgroundColor: badgeBg,
                        color: badgeText,
                        fontFamily: FONT.display,
                        fontSize: 36,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {ev.stat}
                    </div>
                  </div>
                </div>
              );
            })}
            {resolvedTlIllus ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  top: 930,
                  width: 834,
                  height: 255,
                  borderRadius: 14,
                  border: "3.5px solid #141414",
                  backgroundColor: "#FAF6EC",
                  overflow: "hidden",
                  boxShadow: "0 14px 32px rgba(0,0,0,0.18)",
                }}
              >
                <Img
                  src={resolvedTlIllus}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${tlIllusZoom})`,
                  }}
                />
              </div>
            ) : null}
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  top: 1220,
                  fontFamily: FONT.sans,
                  fontWeight: 700,
                  fontSize: 25,
                  color: sourceTextColor,
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );
      }

      case "archive-doc": {
        const docAppear = interpolate(frame, [2, 14], [0, 1], { ...clamp, easing: easeOut });
        const cardTop = spec.headline?.length ? 525 : 380;
        const resolvedChart = spec.chartSrc ? (spec.chartSrc.startsWith("http") ? spec.chartSrc : staticFile(spec.chartSrc)) : null;
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={255} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={330} at={3} tone={defaultHeadlineTone} size={74} />
            ) : null}
            {/* Archive Dossier Plate */}
            <div
              style={{
                position: "absolute",
                left: 76,
                top: cardTop,
                width: 842,
                backgroundColor: "#FAF6EC",
                border: "4px solid #141414",
                borderRadius: 12,
                padding: "26px 30px",
                boxShadow: "0 22px 50px rgba(0,0,0,0.28)",
                opacity: docAppear,
                transform: `translateY(${(1 - docAppear) * 20}px) rotate(-0.6deg)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "3px solid #141414",
                  paddingBottom: 12,
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT.display,
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#D94126",
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                  }}
                >
                  HỒ SƠ BÁO CHÍ · {spec.docTitle}
                </span>
                <span style={{ fontFamily: FONT.mono, fontSize: 22, fontWeight: 700, color: "#5A5349" }}>
                  VERIFIED RECORD
                </span>
              </div>
              {resolvedChart ? (
                <div
                  style={{
                    width: "100%",
                    height: 295,
                    marginBottom: 18,
                    border: "3px solid #141414",
                    borderRadius: 8,
                    overflow: "hidden",
                    backgroundColor: "#F4EFE2",
                  }}
                >
                  <Img src={resolvedChart} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
              ) : null}
              <div
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 33,
                  fontWeight: 700,
                  lineHeight: 1.36,
                  color: "#141414",
                }}
              >
                “{spec.quote}”
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: FONT.sans,
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#5A5349",
                }}
              >
                — Trích: {spec.docSource}
              </div>
            </div>
            {/* Hand-drawn editorial marks onto the document */}
            <Underline x={120} y={cardTop + 68} w={480} color="#D94126" at={14} width={6} />
            {spec.stampText ? (
              <Stamp text={spec.stampText} x={665} y={cardTop + (resolvedChart ? 595 : 310)} color="#D94126" at={30} size={50} rotate={-7} />
            ) : null}
          </AbsoluteFill>
        );
      }

      case "kinetic-type": {
        const subAppear = interpolate(frame, [16, 28], [0, 1], { ...clamp, easing: easeOut });
        const slotList = spec.slotWords ?? ["14,3%", "9,5%", "5,2%", "1,7%"];
        const longestSlot = Math.max(...slotList.map((w) => w.length));
        const slotFontSize = longestSlot > 9 ? 88 : longestSlot > 7 ? 108 : 132;
        const resolvedIllus = spec.illustrationSrc
          ? spec.illustrationSrc.startsWith("http")
            ? spec.illustrationSrc
            : staticFile(spec.illustrationSrc)
          : null;
        const illusZoom = interpolate(frame, [0, Math.max(45, duration)], [1.0, 1.08], clamp);
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={250} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={322} at={3} tone={defaultHeadlineTone} size={78} />
            ) : null}
            {resolvedIllus ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  top: 505,
                  width: 832,
                  height: 315,
                  borderRadius: 16,
                  border: "4px solid #141414",
                  backgroundColor: "#F4EFE2",
                  overflow: "hidden",
                  boxShadow: "0 16px 36px rgba(0,0,0,0.18)",
                }}
              >
                <Img
                  src={resolvedIllus}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    transform: `scale(${illusZoom})`,
                  }}
                />
              </div>
            ) : null}
            {spec.mode === "slot" ? (
              <SlotWord
                words={slotList}
                lead={spec.slotLead}
                palette={palette}
                at={6}
                frames={34}
                size={slotFontSize}
                top={resolvedIllus ? 845 : spec.headline?.length ? 575 : 450}
                color={isDark ? "#3FD0FF" : "#D94126"}
              />
            ) : spec.mode === "odometer" ? (
              <Odometer
                from={spec.odometerFrom ?? 2025}
                to={spec.odometerTo ?? 2026}
                palette={palette}
                at={6}
                frames={38}
                size={resolvedIllus ? 128 : 156}
                top={resolvedIllus ? 850 : spec.headline?.length ? 590 : 460}
                color={isDark ? "#FFC83D" : "#D94126"}
              />
            ) : (
              <WordSlam
                word={spec.slamWord ?? "60%"}
                palette={palette}
                at={10}
                size={resolvedIllus ? 128 : 172}
                top={resolvedIllus ? 810 : spec.headline?.length ? 575 : 450}
                color={isDark ? "#FFC83D" : "#D94126"}
              />
            )}
            {spec.subtitle ? (
              <div
                style={{
                  position: "absolute",
                  left: 84,
                  width: 832,
                  top: resolvedIllus ? 1035 : 960,
                  textAlign: "center",
                  fontFamily: FONT.sans,
                  fontSize: resolvedIllus ? 34 : 38,
                  fontWeight: 800,
                  lineHeight: 1.3,
                  color: isDark ? "#FFFFFF" : "#141414",
                  opacity: subAppear,
                }}
              >
                {spec.subtitle}
              </div>
            ) : null}
            {spec.source ? (
              <div
                style={{
                  position: "absolute",
                  left: PANEL_LEFT,
                  width: PANEL_MAX_W,
                  top: resolvedIllus ? 1175 : 1140,
                  fontFamily: FONT.sans,
                  fontWeight: 700,
                  fontSize: 25,
                  color: sourceTextColor,
                  textAlign: "center",
                }}
              >
                {spec.source}
              </div>
            ) : null}
          </AbsoluteFill>
        );
      }

      case "split-compare": {
        const cardAppear = interpolate(frame, [4, 18], [0, 1], { ...clamp, easing: easeOut });
        const resolvedDiagram = spec.compareImgSrc
          ? spec.compareImgSrc.startsWith("http")
            ? spec.compareImgSrc
            : staticFile(spec.compareImgSrc)
          : null;
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={250} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={325} at={3} tone={defaultHeadlineTone} size={70} />
            ) : null}
            <div
              style={{
                position: "absolute",
                left: 72,
                top: spec.headline?.length ? 515 : 370,
                width: 846,
                display: "flex",
                flexDirection: "column",
                gap: 18,
                opacity: cardAppear,
                transform: `translateY(${(1 - cardAppear) * 22}px)`,
              }}
            >
              {resolvedDiagram ? (
                <div
                  style={{
                    width: "100%",
                    height: 265,
                    backgroundColor: "#F4EFE2",
                    borderRadius: 16,
                    border: "3px solid #141414",
                    overflow: "hidden",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
                  }}
                >
                  <Img src={resolvedDiagram} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
              ) : null}
              <div style={{ display: "flex", gap: 18, width: "100%" }}>
                {/* Left: Bad / Conventional */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: isDark ? "rgba(69,20,24,0.88)" : "#FFF5F5",
                    border: "3px solid #DC2626",
                    borderRadius: 16,
                    padding: "20px 20px",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.1)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT.display,
                      fontSize: 30,
                      fontWeight: 700,
                      color: "#DC2626",
                      textTransform: "uppercase",
                      marginBottom: 12,
                    }}
                  >
                    ✕ {spec.leftTitle}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {spec.leftPoints.map((pt, idx) => (
                      <div
                        key={idx}
                        style={{
                          fontFamily: FONT.sans,
                          fontSize: 25,
                          fontWeight: 700,
                          lineHeight: 1.3,
                          color: isDark ? "#FEE2E2" : "#1F2937",
                        }}
                      >
                        • {pt}
                      </div>
                    ))}
                  </div>
                </div>
                {/* Right: Good / Medical Solution */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: isDark ? "rgba(13,59,54,0.92)" : "#ECFDF5",
                    border: "3px solid #0F766E",
                    borderRadius: 16,
                    padding: "20px 20px",
                    boxShadow: "0 10px 24px rgba(15,118,110,0.18)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT.display,
                      fontSize: 30,
                      fontWeight: 700,
                      color: isDark ? "#5EEAD4" : "#0F766E",
                      textTransform: "uppercase",
                      marginBottom: 12,
                    }}
                  >
                    ✓ {spec.rightTitle}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {spec.rightPoints.map((pt, idx) => (
                      <div
                        key={idx}
                        style={{
                          fontFamily: FONT.sans,
                          fontSize: 25,
                          fontWeight: 700,
                          lineHeight: 1.3,
                          color: isDark ? "#FFFFFF" : "#0F172A",
                        }}
                      >
                        • {pt}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {spec.source ? (
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 23,
                    fontWeight: 700,
                    color: sourceTextColor,
                    textAlign: "center",
                    marginTop: 4,
                  }}
                >
                  {spec.source}
                </div>
              ) : null}
            </div>
          </AbsoluteFill>
        );
      }

      case "product-showcase": {
        const cardIn = interpolate(frame, [2, 16], [0, 1], { ...clamp, easing: easeOut });
        const floatY = Math.sin(frame * 0.08) * 4;
        const resolvedProduct = spec.productImgSrc.startsWith("http")
          ? spec.productImgSrc
          : staticFile(spec.productImgSrc);
        return (
          <AbsoluteFill>
            {spec.mediaSrc ? (
              <TopMediaHeader src={spec.mediaSrc} durationInFrames={duration} paperColor={palette.bg} />
            ) : null}
            <EditorialKicker text={spec.kicker} left={84} top={245} at={0} bg={kickerBg} color={kickerColor} />
            {spec.headline?.length ? (
              <EditorialHeadline lines={spec.headline} left={84} top={318} at={3} tone={defaultHeadlineTone} size={68} />
            ) : null}
            <div
              style={{
                position: "absolute",
                left: 72,
                top: spec.headline?.length ? 500 : 350,
                width: 846,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                opacity: cardIn,
                transform: `translateY(${(1 - cardIn) * 24}px)`,
              }}
            >
              {/* Product Hero Card */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 20,
                  border: "3px solid #0F766E",
                  padding: "20px 26px",
                  boxShadow: "0 18px 40px rgba(15,61,62,0.18)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
                  <div
                    style={{
                      width: 340,
                      height: 230,
                      borderRadius: 14,
                      overflow: "hidden",
                      backgroundColor: "#F8FAFC",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `translateY(${floatY}px)`,
                      flexShrink: 0,
                    }}
                  >
                    <Img src={resolvedProduct} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                    <div
                      style={{
                        fontFamily: FONT.display,
                        fontSize: 36,
                        fontWeight: 700,
                        color: "#0F3D3E",
                        textTransform: "uppercase",
                        lineHeight: 1.15,
                      }}
                    >
                      {spec.productName}
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
                      <span
                        style={{
                          fontFamily: FONT.display,
                          fontSize: 54,
                          fontWeight: 700,
                          color: "#D94126",
                        }}
                      >
                        {spec.price}
                      </span>
                      {spec.oldPrice ? (
                        <span
                          style={{
                            fontFamily: FONT.sans,
                            fontSize: 26,
                            fontWeight: 700,
                            color: "#94A3B8",
                            textDecoration: "line-through",
                          }}
                        >
                          {spec.oldPrice}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Feature Checkmarks */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px", marginTop: 4 }}>
                  {spec.features.map((feat, idx) => {
                    const fShow = interpolate(frame, [8 + idx * 5, 18 + idx * 5], [0, 1], { ...clamp, easing: easeOut });
                    return (
                      <div
                        key={idx}
                        style={{
                          backgroundColor: "#F0FDF4",
                          border: "2px solid rgba(15,118,110,0.25)",
                          borderRadius: 10,
                          padding: "10px 14px",
                          fontFamily: FONT.sans,
                          fontSize: 23,
                          fontWeight: 800,
                          color: "#0F172A",
                          lineHeight: 1.25,
                          opacity: fShow,
                        }}
                      >
                        ✓ {feat}
                      </div>
                    );
                  })}
                </div>
              </div>

              {spec.offerBadge ? (
                <div
                  style={{
                    backgroundColor: "#D94126",
                    color: "#FFFFFF",
                    borderRadius: 12,
                    padding: "14px 22px",
                    textAlign: "center",
                    fontFamily: FONT.display,
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    boxShadow: "0 10px 24px rgba(217,65,38,0.3)",
                  }}
                >
                  ★ {spec.offerBadge}
                </div>
              ) : null}

              {spec.source ? (
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 22,
                    fontWeight: 700,
                    color: sourceTextColor,
                    textAlign: "center",
                  }}
                >
                  {spec.source}
                </div>
              ) : null}
            </div>
          </AbsoluteFill>
        );
      }

      case "outro-follow":
        return (
          <EditorialOutroFollow
            channelKicker={spec.channelKicker}
            title={spec.title}
            subtitle={spec.subtitle}
            tag={spec.tag}
            badgeText={spec.badgeText}
            logoSrc={spec.logoSrc}
            darkMode={isDark}
          />
        );
    }
  };
  return Component;
};

export const buildEditorialScenes = (
  specs: Record<string, EditorialSceneSpec>,
): Record<string, SceneComponent> =>
  Object.fromEntries(Object.entries(specs).map(([id, spec]) => [id, createEditorialScene(spec)]));
