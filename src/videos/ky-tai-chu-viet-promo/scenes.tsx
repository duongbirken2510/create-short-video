import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import type {SceneComponent, SceneProps} from "../../shared/frame/ShortsTemplate";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, H, W, type Palette} from "../../shared/theme";

/**
 * Vietnamese Heritage Lacquer & Warm Ivory Palette:
 * `bg === "#EAE3D2"` & `text === "#141414"` activates crisp light-paper caption rendering in Captions.tsx,
 * with Crimson Lacquer `#991B1B` highlighting the spoken word.
 */
export const HERITAGE_PALETTE: Palette = {
  bg: "#EAE3D2",
  deep: "#E2DAC6",
  surface: "#7F1D1D",
  accent: "#991B1B",
  accentSoft: "#57534E",
  warn: "#B45309",
  bad: "#DC2626",
  good: "#065F46",
  text: "#141414",
  muted: "#78716C",
};

const LEFT = 84;
/** Right edge = 84 + 816 = 900 (< 927 TikTok right button rail). */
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

/** Warm Vietnamese dó-paper studio backdrop with subtle bronze-gold dot pattern. */
export const HeritagePaperBackdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: HERITAGE_PALETTE.bg}}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 92% 68% at 50% 34%, rgba(255,252,244,0.92) 0%, rgba(242,234,216,0.72) 58%, rgba(222,210,186,0.82) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(153,27,27,0.075) 1.5px, transparent 1.5px)",
        backgroundSize: "34px 34px",
        opacity: 0.75,
      }}
    />
    <svg width={W} height={H} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
      <path d={WAVE_FILL} fill="#E1D7C1" opacity={0.94} />
      <path d={WAVE_LINE} fill="none" stroke="rgba(153,27,27,0.24)" strokeWidth={2.5} />
    </svg>
  </AbsoluteFill>
);

/** Persistent top-left brand pill sitting safely below SAFE_TOP (212px). */
export const HeritageTopHeader: React.FC = () => (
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
      backgroundColor: "#FFFDF9",
      border: "2px solid rgba(153,27,27,0.32)",
      boxShadow: "0 6px 18px rgba(20,20,20,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/live-chu-viet/app-icon.png")}
      style={{width: 42, height: 42, borderRadius: 11, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 22, color: "#141414"}}>
      Kỳ Tài Chữ Việt
    </span>
    <span style={{color: "#A8A29E", fontWeight: 700, fontSize: 20}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 20, color: "#991B1B"}}>
      @duongbirken
    </span>
  </div>
);

/** Kicker + 2-line Display Headline inside safe top band (y = 290..480, zero wrap). */
const SceneHeader: React.FC<{
  kicker: string;
  kickerBg?: string;
  lines: [string, string] | [string];
  accentLine?: number;
}> = ({kicker, kickerBg = "#991B1B", lines, accentLine = 1}) => {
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
          boxShadow: "0 4px 12px rgba(153,27,27,0.20)",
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
              color: i === accentLine ? "#991B1B" : "#141414",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </>
  );
};

/** Full 9:16 Stage Phone Frame (408 × 725 — preserves 100% of Hoành Phi down to Đua Điểm Ba Miền & MC box). */
const FullStagePhone: React.FC<{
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
  badgeColor = "#991B1B",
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
        backgroundColor: "#1C1917",
        border: "3px solid #B45309",
        boxShadow: "0 22px 46px rgba(28,25,23,0.24)",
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
          backgroundColor: "#0F2922",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${zoom})`,
            transformOrigin: "50% 45%",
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
              transformOrigin: "50% 45%",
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

/** Right-side Seller / Affiliate Callout Card (width ~ 390px). */
const SellerCard: React.FC<{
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
        backgroundColor: highlight ? "#FFFBEB" : "#FFFDF9",
        borderRadius: 18,
        padding: "17px 19px",
        border: `2.5px solid ${highlight ? tagColor : "rgba(28,25,23,0.14)"}`,
        boxShadow: highlight ? "0 12px 26px rgba(180,83,9,0.16)" : "0 8px 18px rgba(28,25,23,0.07)",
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
      <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 25, lineHeight: 1.2, color: "#141414"}}>
        {title}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 20, lineHeight: 1.32, color: "#57534E"}}>
        {body}
      </div>
    </div>
  );
};

const lineTwoStart = (words: SceneProps["words"], fallbackFrame: number): number => {
  const idx = words.findIndex((w, i) => i > 4 && words[i - 1]?.brk === "sentence");
  return idx >= 0 ? Math.max(24, words[idx].from) : fallbackFrame;
};

/** SCENE 1: Hook — Affiliate & Seller silent live vs vibrant live word arena (`kytaichuviet_demo_15s.mp4`). */
const HookScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="DÀNH CHO SELLER & AFFILIATE"
        lines={["KÊNH BÁN HÀNG VẮNG BÌNH LUẬN?", "GIỮ NHIỆT PHÒNG LIVE TỰ ĐỘNG"]}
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
        <FullStagePhone
          videoSrc="img/live-chu-viet/kytaichuviet_demo_15s.mp4"
          videoStartFrom={360}
          badgeText="● SÂN KHẤU LIVE THẬT"
          badgeColor="#065F46"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 18}}>
          <SellerCard
            tag="KÊNH MỚI XÂY"
            tagColor="#DC2626"
            title="Chỉ đọc giá khô khan"
            body="Khách lướt qua nhanh, phòng live vắng bình luận nên khó đẩy mắt xem"
            at={5}
          />
          <SellerCard
            tag="KỲ TÀI CHỮ VIỆT"
            tagColor="#065F46"
            title="Kéo bình luận rầm rộ"
            body="Sân chơi đố chữ Việt tự vận hành giữ chân khách ở lại tương tác"
            at={Math.max(15, secondBeat - 6)}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 2: Bait Comment — Spelling A/B (`02`) & Folk Proverbs (`03`) keep viewers 15–45 mins. */
const BaitCommentScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.5));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="HƠN 1.000 CÂU ĐỐ TIẾNG VIỆT"
        lines={["ĐỐ CHÍNH TẢ & CA DAO GẦN GŨI", "GIỮ KHÁCH Ở LẠI 15 - 45 PHÚT"]}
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
        <FullStagePhone
          imgSrc="img/live-chu-viet/02-vong1-phan-xa-trong-dong.png"
          secondImgSrc="img/live-chu-viet/03-vong2-ca-dao-trang-ram.png"
          crossfadeAtFrame={secondBeat}
          badgeText="AI ĐI NGANG CŨNG MUỐN GÕ"
          badgeColor="#B45309"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          <SellerCard
            tag="MỒI BÌNH LUẬN"
            tagColor="#991B1B"
            title="Chính tả dễ gây tranh luận"
            body="Chuẩn đoán hay Chẩn đoán? Nhìn 2 giây là khách ngứa tay gõ ngay"
            at={5}
          />
          <SellerCard
            tag="QUEN THUỘC"
            tagColor="#065F46"
            title="Tục ngữ & Ca dao Việt"
            body="Tệp khách mua hàng nào cũng hiểu và hào hứng tham gia"
            at={18}
          />
          <SellerCard
            tag="ĐẨY XU HƯỚNG"
            tagColor="#B45309"
            title="Ở lại 15 đến 45 phút"
            body="Tự động đổi câu mới liên tục không trùng lặp"
            at={secondBeat + 6}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 3: Four Rounds & 3-Region Race — Idiom order (`04`) & 10 Treasure Words (`05`). */
const FourRoundsScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="XOAY TUA 4 VÒNG THI KỊCH TÍNH"
        kickerBg="#065F46"
        lines={["MỞ 10 Ô TỪ GHÉP KHO BÁU", "ĐUA ĐIỂM BẮC - TRUNG - NAM"]}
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
        <FullStagePhone
          imgSrc="img/live-chu-viet/04-vong3-xep-cau-khue-van-cac.png"
          secondImgSrc="img/live-chu-viet/05-vong4-soan-tu-kinh-thanh-hue.png"
          crossfadeAtFrame={secondBeat}
          badgeText="ĐUA ĐIỂM 3 MIỀN SÔI NỔI"
          badgeColor="#991B1B"
          duration={duration}
        />
        <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
          <SellerCard
            tag="4 VÒNG LIÊN HOÀN"
            tagColor="#B45309"
            title="Xếp thành ngữ & Soạn từ"
            body="2.600 từ ghép thuộc 130 chủ đề mở 10 ô kho báu liên tục"
            at={5}
          />
          <SellerCard
            tag="TINH THẦN 3 MIỀN"
            tagColor="#991B1B"
            title="Gõ Bắc · Trung · Nam"
            body="Khách rủ nhau đua thanh điểm vùng miền cực kỳ rôm rả"
            at={secondBeat}
            highlight
          />
          <SellerCard
            tag="SẠCH CHÍNH SÁCH"
            tagColor="#065F46"
            title="Thả tim mở chữ gợi ý"
            body="Kéo lượt thả tim tự nhiên, an toàn cho kênh bán hàng"
            at={secondBeat + 14}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 4: Seller Branding — Rename Hoành Phi to Shop Name (`06`) + Live Top 3 Podium (`kytaichuviet_demo_15s.mp4`). */
const SellerBrandScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  const topIn = interpolate(frame, [2, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="THIẾT KẾ RIÊNG CHO CHỦ SHOP"
        lines={["ĐỔI HOÀNH PHI THÀNH TÊN SHOP", "MC NHẮC FOLLOW & ĐỌC ƯU ĐÃI"]}
      />

      {/* Top wide crop of Admin Control Panel showing Shop Name & Quick MC Speech inputs cleanly */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 516,
          width: STAGE_W,
          height: 300,
          borderRadius: 22,
          padding: 7,
          backgroundColor: "#1C1917",
          border: "3px solid #991B1B",
          boxShadow: "0 18px 38px rgba(28,25,23,0.20)",
          opacity: topIn,
          transform: `translateY(${(1 - topIn) * 16}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{width: "100%", height: "100%", borderRadius: 15, overflow: "hidden", position: "relative"}}>
          <Img
            src={staticFile("img/live-chu-viet/06-desktop-shell-v101.png")}
            style={{
              width: 1320,
              height: 790,
              objectFit: "cover",
              marginLeft: -36,
              marginTop: -96,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 12,
              bottom: 10,
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: "#991B1B",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            ✎ Đổi Tên Shop & Gõ câu MC đọc ngay
          </div>
        </div>
      </div>

      {/* Bottom row: Live Top 3 Podium + 2 Seller Cards */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 834,
          width: STAGE_W,
          height: 420,
          display: "flex",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 356,
            height: 420,
            borderRadius: 22,
            padding: 6,
            backgroundColor: "#1C1917",
            border: "2.5px solid #B45309",
            boxShadow: "0 16px 34px rgba(28,25,23,0.18)",
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 16, overflow: "hidden"}}>
            <OffthreadVideo
              src={staticFile("img/live-chu-viet/kytaichuviet_demo_15s.mp4")}
              startFrom={0}
              muted
              style={{width: "100%", height: 520, objectFit: "cover", marginTop: -52}}
            />
          </div>
        </div>

        <div style={{flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
          <SellerCard
            tag="THƯƠNG HIỆU RIÊNG"
            tagColor="#991B1B"
            title="Hoành phi mang Tên Shop"
            body="Khách vào chơi nhớ ngay tên gian hàng của bạn"
            at={8}
          />
          <SellerCard
            tag="25 GIỌNG ĐỌC MC"
            tagColor="#065F46"
            title="Tự nhắc Follow & Ưu đãi"
            body="Gõ lời nhắn bất kỳ để MC đọc vang ngay trên sóng"
            at={secondBeat}
            highlight
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 5: Safe Pre-Sale Warmup — 45m before selling session, copyright-safe music (`07-audio-mixer-mc-v101.png`). */
const SafeHangScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.5));
  const mixerIn = interpolate(frame, [2, 15], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="AN TOÀN CHO KÊNH GẮN GIỎ HÀNG"
        kickerBg="#065F46"
        lines={["MỒI NHIỆT 45 PHÚT TRƯỚC CA BÁN", "MỞ TRÊN MÁY TÍNH & ĐIỆN THOẠI"]}
      />

      {/* Audio & Voice Console Preview */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 516,
          width: STAGE_W,
          height: 315,
          borderRadius: 22,
          padding: 7,
          backgroundColor: "#1C1917",
          border: "3px solid #065F46",
          boxShadow: "0 18px 38px rgba(28,25,23,0.20)",
          opacity: mixerIn,
          transform: `translateY(${(1 - mixerIn) * 16}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{width: "100%", height: "100%", borderRadius: 15, overflow: "hidden", position: "relative"}}>
          <Img
            src={staticFile("img/live-chu-viet/07-audio-mixer-mc-v101.png")}
            style={{
              width: 1280,
              height: 766,
              objectFit: "cover",
              marginLeft: -36,
              marginTop: -92,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 12,
              bottom: 10,
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: "#065F46",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            🎵 Nhạc ngũ cung riêng · Tự hạ nhạc khi MC đọc
          </div>
        </div>
      </div>

      {/* 3 Practical Seller Cards */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 850,
          width: STAGE_W,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{display: "flex", gap: 16}}>
          <div style={{flex: 1}}>
            <SellerCard
              tag="LÀM NÓNG PHÒNG"
              tagColor="#B45309"
              title="Mồi 45 phút trước ca bán"
              body="Gom sẵn mắt xem đông đảo trước khi lên giới thiệu hàng"
              at={6}
              highlight
            />
          </div>
          <div style={{flex: 1}}>
            <SellerCard
              tag="HẸN GIỜ NGHỈ"
              tagColor="#991B1B"
              title="MC tự chào kết thúc"
              body="Hẹn 15 đến 120 phút để MC cảm ơn khách và tắt lịch sự"
              at={16}
            />
          </div>
        </div>

        <SellerCard
          tag="AN TÂM NUÔI KÊNH"
          tagColor="#065F46"
          title="Nhạc truyền thống an toàn bản quyền · Mở trên Máy tính hoặc 1 Điện thoại"
          body="Tiện lợi cho cả cá nhân làm affiliate lẫn đội ngũ vận hành gian hàng"
          at={secondBeat}
        />
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 6: CTA — Free trial invitation (`live-chu-viet-cover.png` + `app-icon.png`), zero price talk. */
const CtaScene: React.FC<SceneProps> = ({duration}) => {
  const frame = useCurrentFrame();
  const settleEnd = Math.min(45, Math.max(24, duration - 96));
  const bannerIn = interpolate(frame, [0, 14], [0, 1], {...clamp, easing: easeOut});
  const bannerZoom = interpolate(frame, [0, settleEnd], [1.04, 1.0], {...clamp, easing: easeOut});
  const ctaIn = interpolate(frame, [8, 22], [0, 1], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <SceneHeader
        kicker="BỨT TỐC TƯƠNG TÁC KÊNH BÁN HÀNG"
        kickerBg="#991B1B"
        lines={["TRẢI NGHIỆM MIỄN PHÍ TỪ TỐI NAY"]}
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
          border: "3.5px solid #991B1B",
          boxShadow: "0 24px 48px rgba(28,25,23,0.24)",
          opacity: bannerIn,
          transform: `translateY(${(1 - bannerIn) * 18}px)`,
        }}
      >
        <Img
          src={staticFile("img/live-chu-viet/live-chu-viet-cover.png")}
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
          backgroundColor: "#FFFDF9",
          border: "3px solid #991B1B",
          boxShadow: "0 18px 40px rgba(153,27,27,0.16)",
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
            src={staticFile("img/live-chu-viet/app-icon.png")}
            style={{width: 96, height: 96, borderRadius: 22, flexShrink: 0}}
          />
          <div style={{display: "flex", flexDirection: "column", gap: 8, flex: 1}}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 22,
                color: "#065F46",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              ★ Dùng thử miễn phí cho Seller & Affiliate
            </div>
            <div
              style={{
                padding: "12px 20px",
                borderRadius: 14,
                backgroundColor: "#991B1B",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 33,
                letterSpacing: -0.3,
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(153,27,27,0.28)",
              }}
            >
              duongbirken.deta.vn/live-chu-viet
            </div>
          </div>
        </div>

        <div style={{display: "flex", justifyContent: "space-between", gap: 12}}>
          {[
            "✓ 1.000+ câu đố giữ khách",
            "✓ Đổi Hoành phi Tên Shop",
            "✓ Máy tính & Điện thoại",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "10px 10px",
                borderRadius: 12,
                backgroundColor: "#FEF3C7",
                border: "1.5px solid rgba(180,83,9,0.32)",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 19,
                color: "#141414",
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
  "bait-comment": BaitCommentScene,
  "four-rounds": FourRoundsScene,
  "seller-brand": SellerBrandScene,
  "safe-hang": SafeHangScene,
  cta: CtaScene,
};
