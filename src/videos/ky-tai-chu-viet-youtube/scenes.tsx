import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import {useFormat} from "../../shared/format";
import type {SceneComponent, SceneProps} from "../../shared/frame/ShortsTemplate";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";

export const HERITAGE_YT_PALETTE: Palette = {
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

/** Strictly inside 5% title-safe margin (x = 96..1824, y = 54..1026) and clear of bottom caption ribbon (y > 858). */
const LEFT = 116;
const COL_LEFT_W = 920;
const DECKLE_Y = 858;

/** Widescreen 16:9 Vietnamese Dó-Paper Backdrop with lower caption ribbon at y = 858. */
export const HeritageYtBackdrop: React.FC<{showCaptionBand?: boolean}> = ({showCaptionBand = true}) => {
  const {w, h} = useFormat();
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= w; x += 24) {
    const wave = Math.sin(x * 0.04) * 2 + Math.cos(x * 0.11) * 1.2;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  const linePath = pts.join(" ");
  const fillPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;

  return (
    <AbsoluteFill style={{backgroundColor: HERITAGE_YT_PALETTE.bg}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 60% 44%, rgba(255,252,244,0.94) 0%, rgba(242,234,216,0.74) 58%, rgba(222,210,186,0.84) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(153,27,27,0.075) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
          opacity: 0.72,
        }}
      />
      {showCaptionBand ? (
        <svg width={w} height={h} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <path d={fillPath} fill="#E1D7C1" opacity={0.94} />
          <path d={linePath} fill="none" stroke="rgba(153,27,27,0.24)" strokeWidth={2.5} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/** Persistent top-left brand pill inside 5% title-safe margin (x = 116, y = 66). */
export const HeritageYtHeader: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: LEFT,
      top: 66,
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "7px 22px 7px 9px",
      borderRadius: 999,
      backgroundColor: "#FFFDF9",
      border: "2px solid rgba(153,27,27,0.30)",
      boxShadow: "0 6px 18px rgba(20,20,20,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/live-chu-viet/app-icon.png")}
      style={{width: 40, height: 40, borderRadius: 10, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 21, color: "#141414"}}>
      Kỳ Tài Chữ Việt
    </span>
    <span style={{color: "#A8A29E", fontWeight: 700, fontSize: 19}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 19, color: "#991B1B"}}>
      @duongbirken
    </span>
  </div>
);

/** Left-column Kicker + 2-line Display Headline (y = 144..348). */
const LeftHeader: React.FC<{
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
          top: 144,
          padding: "8px 18px",
          borderRadius: 8,
          backgroundColor: kickerBg,
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 1.1,
          textTransform: "uppercase",
          opacity: kIn,
          transform: `translateY(${(1 - kIn) * 10}px)`,
          boxShadow: "0 4px 12px rgba(153,27,27,0.18)",
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 208,
          width: COL_LEFT_W,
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
              fontSize: lines.length === 1 ? 66 : 62,
              lineHeight: 1.07,
              letterSpacing: -0.4,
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

/** Widescreen Seller Bento Card. */
const BentoCard: React.FC<{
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
        flex: 1,
        backgroundColor: highlight ? "#FFFBEB" : "#FFFDF9",
        borderRadius: 20,
        padding: "20px 24px",
        border: `2.5px solid ${highlight ? tagColor : "rgba(28,25,23,0.13)"}`,
        boxShadow: highlight ? "0 14px 30px rgba(180,83,9,0.15)" : "0 8px 20px rgba(28,25,23,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        opacity: show,
        transform: `translateY(${(1 - show) * 18}px)`,
      }}
    >
      <div
        style={{
          alignSelf: "flex-start",
          padding: "5px 13px",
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
      <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 27, lineHeight: 1.2, color: "#141414"}}>
        {title}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 21, lineHeight: 1.35, color: "#57534E"}}>
        {body}
      </div>
    </div>
  );
};

/** Side-by-side Dual 9:16 Stage Phones on the Right Column (x = 1072..1804, y = 74..832). */
const DualPhonesRight: React.FC<{
  leftImg: string;
  leftLabel: string;
  rightImg: string;
  rightLabel: string;
  secondBeat: number;
}> = ({leftImg, leftLabel, rightImg, rightLabel, secondBeat}) => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const p2 = interpolate(frame, [10, 24], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;
  const focusRight = frame >= secondBeat;

  return (
    <div style={{position: "absolute", left: 1072, top: 72, width: 732, height: 760}}>
      {/* Left Phone */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 24,
          width: 368,
          height: 654,
          borderRadius: 26,
          padding: 7,
          backgroundColor: "#1C1917",
          border: `3px solid ${!focusRight ? "#991B1B" : "#78716C"}`,
          boxShadow: "0 20px 44px rgba(28,25,23,0.20)",
          opacity: p1,
          transform: `translateY(${(1 - p1) * 18 - floatY}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{width: "100%", height: "100%", borderRadius: 19, overflow: "hidden", position: "relative"}}>
          <Img src={staticFile(leftImg)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 8,
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              padding: "4px 13px",
              borderRadius: 999,
              backgroundColor: "#991B1B",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 16,
            }}
          >
            {leftLabel}
          </div>
        </div>
      </div>

      {/* Right Phone */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 76,
          width: 378,
          height: 672,
          borderRadius: 26,
          padding: 7,
          backgroundColor: "#1C1917",
          border: `3.5px solid ${focusRight ? "#B45309" : "#065F46"}`,
          boxShadow: "0 26px 56px rgba(28,25,23,0.28)",
          opacity: p2,
          transform: `translateY(${(1 - p2) * 22 + floatY}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{width: "100%", height: "100%", borderRadius: 19, overflow: "hidden", position: "relative"}}>
          <Img src={staticFile(rightImg)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: 8,
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              padding: "4px 13px",
              borderRadius: 999,
              backgroundColor: "#065F46",
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 16,
            }}
          >
            {rightLabel}
          </div>
        </div>
      </div>
    </div>
  );
};

const lineTwoStart = (words: SceneProps["words"], fallbackFrame: number): number => {
  const idx = words.findIndex((w, i) => i > 4 && words[i - 1]?.brk === "sentence");
  return idx >= 0 ? Math.max(24, words[idx].from) : fallbackFrame;
};

/** SCENE 1: Hook (16:9) — Live gameplay video on the right + Seller Before/After on the left. */
const HookScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  const vidIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="DÀNH CHO SELLER & AFFILIATE"
        lines={["KÊNH BÁN HÀNG VẮNG BÌNH LUẬN?", "GIỮ NHIỆT PHÒNG LIVE TỰ ĐỘNG"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 382,
          width: COL_LEFT_W + 60,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{display: "flex", gap: 18}}>
          <BentoCard
            tag="TRƯỚC ĐÂY"
            tagColor="#DC2626"
            title="Chỉ ngồi đọc giá một chiều"
            body="Khách lướt qua nhanh, phòng live im ắng nên kênh rất khó lên xu hướng"
            at={5}
          />
          <BentoCard
            tag="KỲ TÀI CHỮ VIỆT"
            tagColor="#065F46"
            title="Sân chơi kéo bình luận tự nhiên"
            body="Khách dừng lại gõ đáp án liên tục giúp làm nóng phòng live mỗi ngày"
            at={Math.max(15, secondBeat - 6)}
            highlight
          />
        </div>
        <div
          style={{
            padding: "16px 24px",
            borderRadius: 16,
            backgroundColor: "#FFFDF9",
            border: "2px solid rgba(153,27,27,0.22)",
            fontFamily: FONT.sans,
            fontWeight: 700,
            fontSize: 22,
            color: "#7F1D1D",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>✨ Phù hợp cho cả kênh Affiliate mới lập lẫn gian hàng livestream mỗi ngày</span>
          <span style={{color: "#065F46", fontWeight: 800}}>Tự động 100%</span>
        </div>
      </div>

      {/* Right Full-Height 9:16 Live Video Showcase + Companion Podium Card */}
      <div style={{position: "absolute", left: 1140, top: 68, width: 664, height: 768}}>
        {/* Back Podium Preview */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 90,
            width: 330,
            height: 586,
            borderRadius: 24,
            padding: 6,
            backgroundColor: "#1C1917",
            border: "2.5px solid #991B1B",
            boxShadow: "0 18px 38px rgba(28,25,23,0.18)",
            opacity: vidIn,
            transform: "rotate(-2deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 18, overflow: "hidden"}}>
            <OffthreadVideo
              src={staticFile("img/live-chu-viet/kytaichuviet_demo_15s.mp4")}
              startFrom={0}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>

        {/* Front Active Gameplay Video */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 6,
            width: 424,
            height: 754,
            borderRadius: 28,
            padding: 8,
            backgroundColor: "#1C1917",
            border: "3.5px solid #B45309",
            boxShadow: "0 26px 56px rgba(28,25,23,0.28)",
            opacity: vidIn,
            transform: `translateY(${(1 - vidIn) * 20 + floatY}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 20, overflow: "hidden", position: "relative"}}>
            <OffthreadVideo
              src={staticFile("img/live-chu-viet/kytaichuviet_demo_15s.mp4")}
              startFrom={360}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 10,
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                padding: "6px 16px",
                borderRadius: 999,
                backgroundColor: "#065F46",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              ● SÂN KHẤU LIVE ĐANG CHẠY THẬT
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 2: Bait Comment (16:9) — Round 1 Spelling (`02`) + Round 2 Folk Proverbs (`03`). */
const BaitCommentScene: React.FC<SceneProps> = ({words}) => {
  const secondBeat = lineTwoStart(words, 120);
  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="HƠN 1.000 CÂU ĐỐ TIẾNG VIỆT"
        lines={["ĐỐ CHÍNH TẢ & CA DAO GẦN GŨI", "GIỮ KHÁCH Ở LẠI 15 - 45 PHÚT"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 382,
          width: COL_LEFT_W,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <BentoCard
          tag="ĐÁNH TRÚNG TÂM LÝ ĐÁM ĐÔNG"
          tagColor="#991B1B"
          title="Chính tả dễ nhầm & Ca dao tục ngữ ai đi ngang cũng biết"
          body="Không kén tệp người xem: khách mua hàng mọi lứa tuổi đều ngứa tay dừng lại gõ đáp án"
          at={5}
        />
        <div style={{display: "flex", gap: 18}}>
          <BentoCard
            tag="KHÔNG LẶP CÂU CŨ"
            tagColor="#065F46"
            title="Hơn 1.000 câu đố xoay vòng"
            body="Tự động ghi nhớ câu đã hỏi để mỗi buổi live luôn mới mẻ"
            at={16}
          />
          <BentoCard
            tag="GIỮ MẮT XEM LÂU"
            tagColor="#B45309"
            title="Ở lại 15 đến 45 phút"
            body="Tăng mạnh thời gian xem trung bình và mật độ bình luận"
            at={secondBeat}
            highlight
          />
        </div>
      </div>

      <DualPhonesRight
        leftImg="img/live-chu-viet/02-vong1-phan-xa-trong-dong.png"
        leftLabel="Vòng 1 · Chính Tả"
        rightImg="img/live-chu-viet/03-vong2-ca-dao-trang-ram.png"
        rightLabel="Vòng 2 · Tục Ngữ Ca Dao"
        secondBeat={secondBeat}
      />
    </AbsoluteFill>
  );
};

/** SCENE 3: Four Rounds & 3-Region Battle (16:9) — Round 3 Idioms (`04`) + Round 4 10 Treasure Words (`05`). */
const FourRoundsScene: React.FC<SceneProps> = ({words}) => {
  const secondBeat = lineTwoStart(words, 120);
  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="XOAY TUA 4 VÒNG THI KỊCH TÍNH"
        kickerBg="#065F46"
        lines={["MỞ 10 Ô TỪ GHÉP KHO BÁU", "ĐUA ĐIỂM BẮC - TRUNG - NAM"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 382,
          width: COL_LEFT_W,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{display: "flex", gap: 18}}>
          <BentoCard
            tag="VÒNG 3 · THÀNH NGỮ"
            tagColor="#991B1B"
            title="Xếp thẻ chữ hoàn chỉnh"
            body="Giữ người xem tập trung suy nghĩ trên màn hình lâu hơn"
            at={5}
          />
          <BentoCard
            tag="VÒNG 4 · ĐẠI CHIẾN"
            tagColor="#B45309"
            title="2.600 từ ghép · 130 chủ đề"
            body="Cả phòng thi nhau gõ từ ghép mở 10 ô kho báu liên tiếp"
            at={15}
          />
        </div>
        <BentoCard
          tag="BÙNG NỔ TƯƠNG TÁC SẠCH"
          tagColor="#065F46"
          title="Gõ Bắc · Trung · Nam đua điểm vùng miền & Thả tim mở chữ gợi ý"
          body="Kéo bình luận và lượt thả tim tự nhiên, tuân thủ an toàn chính sách nền tảng"
          at={secondBeat}
          highlight
        />
      </div>

      <DualPhonesRight
        leftImg="img/live-chu-viet/04-vong3-xep-cau-khue-van-cac.png"
        leftLabel="Vòng 3 · Xếp Thành Ngữ"
        rightImg="img/live-chu-viet/05-vong4-soan-tu-kinh-thanh-hue.png"
        rightLabel="Vòng 4 · 10 Ô Kho Báu"
        secondBeat={secondBeat}
      />
    </AbsoluteFill>
  );
};

/** SCENE 4: Seller Branding (16:9) — Native Widescreen Console (`06` -> `07`) on the right! */
const SellerBrandScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  const cIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const xfade = interpolate(frame, [secondBeat, secondBeat + 14], [0, 1], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="THIẾT KẾ RIÊNG CHO CHỦ SHOP"
        lines={["ĐỔI HOÀNH PHI THÀNH TÊN SHOP", "MC NHẮC FOLLOW & ĐỌC ƯU ĐÃI"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 382,
          width: 880,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <BentoCard
          tag="GHI DẤU THƯƠNG HIỆU"
          tagColor="#991B1B"
          title="Đổi bức Hoành Phi trên sân khấu thành Tên Shop của bạn"
          body="Khách mới vào chơi nhìn thấy ngay tên gian hàng nổi bật trên đầu màn hình"
          at={5}
        />
        <div style={{display: "flex", gap: 18}}>
          <BentoCard
            tag="25 GIỌNG ĐỌC TỰ NHIÊN"
            tagColor="#065F46"
            title="Tự nhắc bấm Theo dõi"
            body="MC xưng tên kênh, gọi tên người thắng và nhắc khách Follow"
            at={secondBeat}
            highlight
          />
          <BentoCard
            tag="ĐỌC NGAY TRÊN SÓNG"
            tagColor="#B45309"
            title="Thông báo ưu đãi trực tiếp"
            body="Gõ câu nhắn bất kỳ để MC đọc vang giới thiệu lịch săn hàng"
            at={secondBeat + 10}
          />
        </div>
      </div>

      {/* Right Native Widescreen Admin Console (770 × 462) + Bottom Highlights */}
      <div
        style={{
          position: "absolute",
          left: 1034,
          top: 96,
          width: 770,
          opacity: cIn,
          transform: `translateY(${(1 - cIn) * 18}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 770,
            height: 462,
            borderRadius: 24,
            padding: 8,
            backgroundColor: "#1C1917",
            border: "3.5px solid #991B1B",
            boxShadow: "0 24px 52px rgba(28,25,23,0.24)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 17, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/live-chu-viet/06-desktop-shell-v101.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            {frame >= secondBeat - 2 ? (
              <Img
                src={staticFile("img/live-chu-viet/07-audio-mixer-mc-v101.png")}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: xfade,
                }}
              />
            ) : null}
          </div>
        </div>

        <div
          style={{
            padding: "18px 24px",
            borderRadius: 20,
            backgroundColor: "#1C1917",
            border: "2.5px solid #B45309",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 21, color: "#FDE68A"}}>
            🎙️ Bàn điều khiển trực quan: Đổi tên Shop, chọn 25 giọng đọc & chỉnh âm lượng
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 5: Safe Pre-Sale Warmup & Multi-Device (16:9). */
const SafeHangScene: React.FC<SceneProps> = ({words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, 120);
  const deskIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const phoneIn = interpolate(frame, [10, 24], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="AN TOÀN CHO KÊNH GẮN GIỎ HÀNG"
        kickerBg="#065F46"
        lines={["MỒI NHIỆT 45 PHÚT TRƯỚC CA BÁN", "MỞ TRÊN MÁY TÍNH & ĐIỆN THOẠI"]}
      />
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 382,
          width: 890,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{display: "flex", gap: 16}}>
          <BentoCard
            tag="LÀM NÓNG PHÒNG LIVE"
            tagColor="#B45309"
            title="Chạy mồi 45 phút đầu ca"
            body="Gom sẵn lượng người xem đông đảo trước khi lên giới thiệu sản phẩm"
            at={5}
            highlight
          />
          <BentoCard
            tag="HẸN GIỜ TỰ NGHỈ"
            tagColor="#991B1B"
            title="MC tự chào kết thúc"
            body="Hẹn giờ 15 đến 120 phút để MC đọc bảng vàng và tắt rất lịch sự"
            at={15}
          />
        </div>
        <BentoCard
          tag="AN TÂM BẢN QUYỀN"
          tagColor="#065F46"
          title="Nhạc ngũ cung riêng không lo bản quyền · Phát trên Máy tính hoặc 1 Điện thoại"
          body="Tự hạ nhạc nền khi MC cất giọng để âm thanh luôn rõ ràng, dễ chịu"
          at={secondBeat}
        />
      </div>

      {/* Right Dual-Device Showcase: Desktop Console + Mobile 9:16 Stage */}
      <div style={{position: "absolute", left: 1044, top: 76, width: 760, height: 756}}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 44,
            width: 520,
            height: 330,
            borderRadius: 22,
            padding: 7,
            backgroundColor: "#1C1917",
            border: "3px solid #065F46",
            boxShadow: "0 18px 40px rgba(28,25,23,0.18)",
            opacity: deskIn,
            transform: `translateY(${(1 - deskIn) * 18}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 15, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/live-chu-viet/06-desktop-shell-v101.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            <div
              style={{
                position: "absolute",
                left: 12,
                bottom: 10,
                padding: "4px 13px",
                borderRadius: 999,
                backgroundColor: "#065F46",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              💻 Trên Máy tính
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 0,
            top: 66,
            width: 372,
            height: 662,
            borderRadius: 28,
            padding: 7,
            backgroundColor: "#1C1917",
            border: "3.5px solid #B45309",
            boxShadow: "0 26px 56px rgba(28,25,23,0.28)",
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 22 + floatY}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 21, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/live-chu-viet/05-vong4-soan-tu-kinh-thanh-hue.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            <div
              style={{
                position: "absolute",
                right: 12,
                top: 12,
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: "#B45309",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              📱 Chỉ 1 Điện thoại
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 6: CTA Widescreen Showcase + 3.2s Steady Hold (16:9). */
const CtaScene: React.FC<SceneProps> = ({duration}) => {
  const frame = useCurrentFrame();
  const settleEnd = Math.min(45, Math.max(24, duration - 96));
  const leftIn = interpolate(frame, [4, 18], [0, 1], {...clamp, easing: easeOut});
  const rightIn = interpolate(frame, [0, 16], [0, 1], {...clamp, easing: easeOut});
  const zoom = interpolate(frame, [0, settleEnd], [1.04, 1.0], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="BỨT TỐC TƯƠNG TÁC KÊNH BÁN HÀNG"
        kickerBg="#991B1B"
        lines={["TRẢI NGHIỆM MIỄN PHÍ", "KỲ TÀI CHỮ VIỆT TỪ TỐI NAY"]}
      />

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 392,
          width: 900,
          borderRadius: 26,
          padding: "28px 32px",
          backgroundColor: "#FFFDF9",
          border: "3.5px solid #991B1B",
          boxShadow: "0 20px 46px rgba(153,27,27,0.16)",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          opacity: leftIn,
          transform: `translateY(${(1 - leftIn) * 18}px)`,
          boxSizing: "border-box",
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 22}}>
          <Img
            src={staticFile("img/live-chu-viet/app-icon.png")}
            style={{width: 108, height: 108, borderRadius: 24, flexShrink: 0}}
          />
          <div style={{display: "flex", flexDirection: "column", gap: 10, flex: 1}}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 24,
                color: "#065F46",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              ★ Dùng thử miễn phí cho Seller & Affiliate
            </div>
            <div
              style={{
                padding: "14px 24px",
                borderRadius: 16,
                backgroundColor: "#991B1B",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 36,
                letterSpacing: -0.3,
                textAlign: "center",
                boxShadow: "0 10px 24px rgba(153,27,27,0.28)",
              }}
            >
              duongbirken.deta.vn/live-chu-viet
            </div>
          </div>
        </div>

        <div style={{display: "flex", justifyContent: "space-between", gap: 14}}>
          {[
            "✓ 1.000+ câu đố kéo bình luận",
            "✓ Đổi Hoành phi Tên Shop",
            "✓ Máy tính & 1 Điện thoại",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "12px 12px",
                borderRadius: 12,
                backgroundColor: "#FEF3C7",
                border: "1.5px solid rgba(180,83,9,0.32)",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 20,
                color: "#141414",
                textAlign: "center",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 1060,
          top: 96,
          width: 744,
          height: 720,
          opacity: rightIn,
          transform: `translateY(${(1 - rightIn) * 18}px)`,
        }}
      >
        <div
          style={{
            width: 744,
            height: 418,
            borderRadius: 26,
            overflow: "hidden",
            border: "3.5px solid #991B1B",
            boxShadow: "0 24px 52px rgba(28,25,23,0.24)",
          }}
        >
          <Img
            src={staticFile("img/live-chu-viet/live-chu-viet-cover.png")}
            style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`}}
          />
        </div>

        <div
          style={{
            marginTop: 20,
            padding: "20px 26px",
            borderRadius: 22,
            backgroundColor: "#1C1917",
            border: "2.5px solid #B45309",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 18px 36px rgba(28,25,23,0.22)",
          }}
        >
          <div style={{display: "flex", flexDirection: "column", gap: 6}}>
            <span style={{fontFamily: FONT.display, fontSize: 28, fontWeight: 700, color: "#FDE68A"}}>
              GIỮ NHIỆT PHÒNG LIVE & NUÔI KÊNH TỰ ĐỘNG
            </span>
            <span style={{fontFamily: FONT.sans, fontSize: 21, fontWeight: 600, color: "#E7E5E4"}}>
              Làm nóng tương tác trước ca bán hàng một cách nhàn tênh
            </span>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "#065F46",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 24,
              whiteSpace: "nowrap",
            }}
          >
            MIỄN PHÍ TRẢI NGHIỆM
          </div>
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
