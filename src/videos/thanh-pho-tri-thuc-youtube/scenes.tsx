import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import {useFormat} from "../../shared/format";
import type {SceneComponent, SceneProps} from "../../shared/frame/ShortsTemplate";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";

export const CITY_YT_PALETTE: Palette = {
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

/** Strictly inside 5% title-safe margin (x = 96..1824, y = 54..1026) and clear of bottom caption ribbon (y > 858). */
const LEFT = 116;
const COL_LEFT_W = 920;
const DECKLE_Y = 858;

/** Widescreen 16:9 Studio Ivory-Lavender Backdrop with lower caption ribbon at y = 858. */
export const CityYtBackdrop: React.FC<{showCaptionBand?: boolean}> = ({showCaptionBand = true}) => {
  const {w, h} = useFormat();
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= w; x += 24) {
    const wave = Math.sin(x * 0.04) * 2 + Math.cos(x * 0.11) * 1.2;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  const linePath = pts.join(" ");
  const fillPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;

  return (
    <AbsoluteFill style={{backgroundColor: CITY_YT_PALETTE.bg}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 60% 44%, rgba(255,255,255,0.96) 0%, rgba(242,240,255,0.78) 58%, rgba(226,222,252,0.84) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(79,70,229,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
          opacity: 0.72,
        }}
      />
      {showCaptionBand ? (
        <svg width={w} height={h} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <path d={fillPath} fill="#EAE7FC" opacity={0.94} />
          <path d={linePath} fill="none" stroke="rgba(79,70,229,0.22)" strokeWidth={2.5} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/** Persistent top-left brand pill inside 5% title-safe margin (x = 116, y = 66). */
export const CityYtHeader: React.FC = () => (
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
      backgroundColor: "#FFFFFF",
      border: "2px solid rgba(79,70,229,0.26)",
      boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/thanh-pho-tri-thuc/app-icon.png")}
      style={{width: 40, height: 40, borderRadius: 10, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 21, color: "#0F172A"}}>
      Thành Phố Tri Thức
    </span>
    <span style={{color: "#94A3B8", fontWeight: 700, fontSize: 19}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 19, color: "#4F46E5"}}>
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
          boxShadow: "0 4px 12px rgba(79,70,229,0.20)",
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

/** Widescreen Bento Feature Card. */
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
        backgroundColor: highlight ? "#EEF2FF" : "#FFFFFF",
        borderRadius: 20,
        padding: "20px 24px",
        border: `2.5px solid ${highlight ? tagColor : "rgba(15,23,42,0.12)"}`,
        boxShadow: highlight ? "0 14px 30px rgba(79,70,229,0.15)" : "0 8px 20px rgba(15,23,42,0.06)",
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
      <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 27, lineHeight: 1.2, color: "#0F172A"}}>
        {title}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 21, lineHeight: 1.35, color: "#475569"}}>
        {body}
      </div>
    </div>
  );
};

/** Side-by-side Dual 9:16 Stage Phones on the Right Column (x = 1072..1804, y = 72..832). */
const DualCityPhonesRight: React.FC<{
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
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 24,
          width: 368,
          height: 654,
          borderRadius: 26,
          padding: 7,
          backgroundColor: "#1E1B4B",
          border: `3px solid ${!focusRight ? "#4F46E5" : "#64748B"}`,
          boxShadow: "0 20px 44px rgba(30,27,75,0.20)",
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
              backgroundColor: "#4F46E5",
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

      <div
        style={{
          position: "absolute",
          right: 0,
          top: 76,
          width: 378,
          height: 672,
          borderRadius: 26,
          padding: 7,
          backgroundColor: "#1E1B4B",
          border: `3.5px solid ${focusRight ? "#D97706" : "#059669"}`,
          boxShadow: "0 26px 56px rgba(30,27,75,0.28)",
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
              backgroundColor: "#059669",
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

/** SCENE 1: Hook (16:9). */
const HookScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  const vidIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="ĐẤU TRƯỜNG ĐỐ VUI KÉO BÌNH LUẬN"
        lines={["MUỐN PHÒNG LIVE ĐÔNG VUI?", "GÕ A · B · C · D LÀ CUỐN NGAY"]}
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
            title="Phòng live tĩnh & ít tương tác"
            body="Ngại lên hình nói chuyện liên tục khiến người xem lướt đi sau vài giây"
            at={5}
          />
          <BentoCard
            tag="THÀNH PHỐ TRI THỨC"
            tagColor="#4F46E5"
            title="Sân đố vui A · B · C · D tự động"
            body="Khách đi ngang chỉ gõ 1 chữ cái là cuốn vào đua điểm và xây thành phố"
            at={Math.max(15, secondBeat - 6)}
            highlight
          />
        </div>
        <div
          style={{
            padding: "16px 24px",
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            border: "2px solid rgba(79,70,229,0.22)",
            fontFamily: FONT.sans,
            fontWeight: 700,
            fontSize: 22,
            color: "#312E81",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>✨ Phù hợp cho cả người mới xây kênh chưa lộ mặt lẫn chủ shop kéo tương tác</span>
          <span style={{color: "#059669", fontWeight: 800}}>Tự động 100%</span>
        </div>
      </div>

      {/* Right Full-Height Live Gameplay + Christmas Companion Card */}
      <div style={{position: "absolute", left: 1140, top: 68, width: 664, height: 768}}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 90,
            width: 330,
            height: 586,
            borderRadius: 24,
            padding: 6,
            backgroundColor: "#1E1B4B",
            border: "2.5px solid #4F46E5",
            boxShadow: "0 18px 38px rgba(30,27,75,0.18)",
            opacity: vidIn,
            transform: "rotate(-2deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 18, overflow: "hidden"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/05-stage-christmas-916.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 0,
            top: 6,
            width: 424,
            height: 754,
            borderRadius: 28,
            padding: 8,
            backgroundColor: "#1E1B4B",
            border: "3.5px solid #D97706",
            boxShadow: "0 26px 56px rgba(30,27,75,0.28)",
            opacity: vidIn,
            transform: `translateY(${(1 - vidIn) * 20 + floatY}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 20, overflow: "hidden", position: "relative"}}>
            <OffthreadVideo
              src={staticFile("img/thanh-pho-tri-thuc/trithuc_demo_live.mp4")}
              startFrom={240}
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
                backgroundColor: "#059669",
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

/** SCENE 2: Easy Play (16:9) — Topic Spinner (`02`) + 50/50 Lifeline (`01`). */
const EasyPlayScene: React.FC<SceneProps> = ({words}) => {
  const secondBeat = lineTwoStart(words, 120);
  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="HƠN 2.000 CÂU HỎI · 9 CHỦ ĐỀ"
        lines={["VÒNG QUAY CHỌN 9 CHỦ ĐỀ", "THẢ TIM MỞ TRỢ GIÚP 50/50"]}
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
          tag="9 CHỦ ĐỀ ĐA DẠNG"
          tagColor="#4F46E5"
          title="Ẩm thực Việt · Âm nhạc & Phim · Ca dao · Địa lý · Đố mẹo"
          body="Hơn 2.000 câu hỏi chữ lớn, đáp án ngắn gọn nên nhìn trên điện thoại cực kỳ rõ nét"
          at={5}
        />
        <div style={{display: "flex", gap: 18}}>
          <BentoCard
            tag="THAO TÁC 1 GIÂY"
            tagColor="#059669"
            title="Chỉ gõ A · B · C · D"
            body="Ai lướt qua cũng dễ dàng gõ ngay phương án mình chọn"
            at={16}
          />
          <BentoCard
            tag="CẢ PHÒNG HỢP SỨC"
            tagColor="#E11D48"
            title="Thả tim mở quyền 50/50"
            body="Đủ tim là tự động gạch bỏ 2 đáp án sai ngay trên màn hình"
            at={secondBeat}
            highlight
          />
        </div>
      </div>

      <DualCityPhonesRight
        leftImg="img/thanh-pho-tri-thuc/02-stage-spinner-916.jpg"
        leftLabel="Vòng Quay 9 Chủ Đề"
        rightImg="img/thanh-pho-tri-thuc/01-stage-question-916.jpg"
        rightLabel="Trợ Giúp 50/50 Loại Sai"
        secondBeat={secondBeat}
      />
    </AbsoluteFill>
  );
};

/** SCENE 3: Fair Score & City Level 5 (16:9) — Reveal (`03`) + Leaderboard (`04`). */
const FairScoreScene: React.FC<SceneProps> = ({words}) => {
  const secondBeat = lineTwoStart(words, 120);
  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="GIỮ CHÂN CẢ NGƯỜI MỚI VÀO PHÒNG"
        kickerBg="#059669"
        lines={["AI CHỌN ĐÚNG ĐỀU NHẬN ĐIỂM", "HỢP SỨC XÂY ĐÔ THỊ CẤP 5"]}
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
            tag="KHÔNG LO MẤT LƯỢT"
            tagColor="#059669"
            title="Ai đúng cũng có điểm"
            body="Người vào muộn vẫn được cộng điểm tốc độ để đua ngôi Thị Trưởng"
            at={5}
            highlight
          />
          <BentoCard
            tag="GIẢI MÃ TRI THỨC"
            tagColor="#4F46E5"
            title="Hiện tỷ lệ & lời giải hay"
            body="Mỗi câu lật mở đều có thông tin thú vị giữ chân khán giả"
            at={15}
          />
        </div>
        <BentoCard
          tag="MỤC TIÊU CỘNG ĐỒNG"
          tagColor="#D97706"
          title="Cả phòng chung sức nâng cấp Thành Phố từ Cấp 1 lên Cấp 5"
          body="Tạo tinh thần đồng đội gắn kết khiến người xem ở lại qua nhiều chặng đấu liên tiếp"
          at={secondBeat}
        />
      </div>

      <DualCityPhonesRight
        leftImg="img/thanh-pho-tri-thuc/03-stage-reveal-916.jpg"
        leftLabel="Giải Mã Tri Thức"
        rightImg="img/thanh-pho-tri-thuc/04-stage-leaderboard-916.jpg"
        rightLabel="Đô Thị Thăng Cấp 1 ➔ 5"
        secondBeat={secondBeat}
      />
    </AbsoluteFill>
  );
};

/** SCENE 4: 4 Festive Backgrounds & Duo MC Banter (16:9) — Admin Console (`06`) + Christmas Stage (`05`). */
const SeasonsMcScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  const cIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const pIn = interpolate(frame, [10, 24], [0, 1], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="SÂN KHẤU LUÔN MỚI MẺ & RỘN RÀNG"
        lines={["4 KHUNG CẢNH LỄ HỘI RỰC RỠ", "SONG CA MC TUNG HỨNG VUI NHỘN"]}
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
          tag="4 PHỐ PHƯỜNG SỐNG ĐỘNG"
          tagColor="#D97706"
          title="Tết Đỏ Thẫm · Phố Xuân · Đô Thị Sáng · Giáng Sinh Tuyết Rơi"
          body="Đổi khung cảnh lễ hội tức thì ngay trên bàn điều khiển để buổi live luôn tươi mới"
          at={5}
        />
        <div style={{display: "flex", gap: 18}}>
          <BentoCard
            tag="SONG CA TUNG HỨNG"
            tagColor="#4F46E5"
            title="Hơn 140+ câu đối đáp"
            body="Cặp đôi MC tung hứng hài hước, xua tan cảm giác máy móc"
            at={secondBeat}
            highlight
          />
          <BentoCard
            tag="TĂNG LƯỢT FOLLOW"
            tagColor="#059669"
            title="Cảm ơn khách theo dõi"
            body="Tự động chào đón cư dân mới bấm Follow kênh ngay trên sóng"
            at={secondBeat + 10}
          />
        </div>
      </div>

      {/* Right Layered Console + Snowy Christmas Stage */}
      <div style={{position: "absolute", left: 1040, top: 76, width: 764, height: 756}}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 28,
            width: 540,
            height: 316,
            borderRadius: 22,
            padding: 7,
            backgroundColor: "#1E1B4B",
            border: "3px solid #4F46E5",
            boxShadow: "0 18px 40px rgba(30,27,75,0.20)",
            opacity: cIn,
            transform: `translateY(${(1 - cIn) * 18}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 15, overflow: "hidden"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/06-admin-dashboard.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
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
            backgroundColor: "#1E1B4B",
            border: "3.5px solid #D97706",
            boxShadow: "0 26px 56px rgba(30,27,75,0.28)",
            opacity: pIn,
            transform: `translateY(${(1 - pIn) * 22}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 21, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/05-stage-christmas-916.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 10,
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: "#4F46E5",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              ❄️ Cảnh Giáng Sinh Tuyết Rơi
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** SCENE 5: Any Device — Desktop + Standalone Mobile (16:9). */
const AnyDeviceScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  const deskIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const phoneIn = interpolate(frame, [10, 24], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;

  return (
    <AbsoluteFill>
      <LeftHeader
        kicker="PHÙ HỢP CẢ KÊNH MỚI & CHỦ SHOP"
        kickerBg="#D97706"
        lines={["TỰ VẬN HÀNH NHÀN TÊNH", "MỞ TRÊN MÁY TÍNH & ĐIỆN THOẠI"]}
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
            tag="KÊNH MỚI XÂY"
            tagColor="#4F46E5"
            title="Chưa lộ mặt vẫn đông vui"
            body="Tự động dẫn dắt 20 câu mỗi trận mà không cần ngồi canh"
            at={5}
          />
          <BentoCard
            tag="LINH HOẠT"
            tagColor="#D97706"
            title="Máy tính hoặc Điện thoại"
            body="Phát trên máy tính hoặc lên sóng trực tiếp ngay trên điện thoại"
            at={15}
            highlight
          />
        </div>
        <BentoCard
          tag="GIỮ CHÂN CƯ DÂN QUEN"
          tagColor="#059669"
          title="Tự động lưu Bảng Vàng Cư Dân hàng tuần"
          body="Khán giả có động lực quay lại phòng live của bạn mỗi tối để bảo vệ thứ hạng"
          at={secondBeat}
        />
      </div>

      {/* Right Dual-Device Showcase */}
      <div style={{position: "absolute", left: 1044, top: 76, width: 760, height: 756}}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 44,
            width: 520,
            height: 310,
            borderRadius: 22,
            padding: 7,
            backgroundColor: "#1E1B4B",
            border: "3px solid #059669",
            boxShadow: "0 18px 40px rgba(30,27,75,0.18)",
            opacity: deskIn,
            transform: `translateY(${(1 - deskIn) * 18}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 15, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/06-admin-dashboard.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            <div
              style={{
                position: "absolute",
                left: 12,
                bottom: 10,
                padding: "4px 13px",
                borderRadius: 999,
                backgroundColor: "#059669",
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
            backgroundColor: "#1E1B4B",
            border: "3.5px solid #D97706",
            boxShadow: "0 26px 56px rgba(30,27,75,0.28)",
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 22 + floatY}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 21, overflow: "hidden", position: "relative"}}>
            <OffthreadVideo
              src={staticFile("img/thanh-pho-tri-thuc/trithuc_demo_live.mp4")}
              startFrom={0}
              muted
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
            <div
              style={{
                position: "absolute",
                right: 12,
                top: 12,
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: "#D97706",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              📱 Ngay trên Điện thoại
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
        kicker="KHUẤY ĐỘNG PHÒNG LIVE TỐI NAY"
        kickerBg="#059669"
        lines={["DÙNG THỬ MIỄN PHÍ", "THÀNH PHỐ TRI THỨC TỐI NAY"]}
      />

      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 392,
          width: 900,
          borderRadius: 26,
          padding: "28px 32px",
          backgroundColor: "#FFFFFF",
          border: "3.5px solid #4F46E5",
          boxShadow: "0 20px 46px rgba(79,70,229,0.16)",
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
            src={staticFile("img/thanh-pho-tri-thuc/app-icon.png")}
            style={{width: 108, height: 108, borderRadius: 24, flexShrink: 0}}
          />
          <div style={{display: "flex", flexDirection: "column", gap: 10, flex: 1}}>
            <div
              style={{
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 24,
                color: "#059669",
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              ★ Trải nghiệm miễn phí cho kênh của bạn
            </div>
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 16,
                backgroundColor: "#4F46E5",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 28,
                letterSpacing: -0.3,
                whiteSpace: "nowrap",
                textAlign: "center",
                boxShadow: "0 10px 24px rgba(79,70,229,0.28)",
              }}
            >
              duongbirken.deta.vn/thanh-pho-tri-thuc
            </div>
          </div>
        </div>

        <div style={{display: "flex", justifyContent: "space-between", gap: 14}}>
          {[
            "✓ 2.000+ câu đố 9 chủ đề",
            "✓ Song ca MC hài hước",
            "✓ Máy tính & Điện thoại",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "12px 12px",
                borderRadius: 12,
                backgroundColor: "#EEF2FF",
                border: "1.5px solid rgba(79,70,229,0.28)",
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
            border: "3.5px solid #4F46E5",
            boxShadow: "0 24px 52px rgba(30,27,75,0.24)",
          }}
        >
          <Img
            src={staticFile("img/thanh-pho-tri-thuc/thanh-pho-tri-thuc-cover.jpg")}
            style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`}}
          />
        </div>

        <div
          style={{
            marginTop: 20,
            padding: "20px 26px",
            borderRadius: 22,
            backgroundColor: "#1E1B4B",
            border: "2.5px solid #D97706",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 18px 36px rgba(30,27,75,0.22)",
          }}
        >
          <div style={{display: "flex", flexDirection: "column", gap: 6}}>
            <span style={{fontFamily: FONT.display, fontSize: 28, fontWeight: 700, color: "#FDE68A"}}>
              ĐẤU TRƯỜNG ĐỐ VUI A · B · C · D TỰ ĐỘNG
            </span>
            <span style={{fontFamily: FONT.sans, fontSize: 21, fontWeight: 600, color: "#E0E7FF"}}>
              Ai chọn đúng đều có điểm · Hợp sức nâng cấp Đô Thị Cấp 5
            </span>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "#059669",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 24,
              whiteSpace: "nowrap",
            }}
          >
            MIỄN PHÍ DÙNG THỬ
          </div>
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
