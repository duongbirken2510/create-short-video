import React from "react";
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from "remotion";
import {useFormat} from "../../shared/format";
import type {SceneComponent, SceneProps} from "../../shared/frame/ShortsTemplate";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";

export const YOUTUBE_PALETTE: Palette = {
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

/** Strictly inside 5% title-safe margin (x = 96..1824, y = 54..1026) and clear of bottom caption ribbon (y > 862). */
const LEFT = 116;
const COL_LEFT_W = 940;
const RIGHT_X = 1108;
const DECKLE_Y = 858;

/** Widescreen 16:9 Studio Backdrop with subtle caption-band divider at y = 858. */
export const YoutubeStudioBackdrop: React.FC<{showCaptionBand?: boolean}> = ({showCaptionBand = true}) => {
  const {w, h} = useFormat();
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= w; x += 24) {
    const wave = Math.sin(x * 0.04) * 2 + Math.cos(x * 0.11) * 1.2;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  const linePath = pts.join(" ");
  const fillPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;

  return (
    <AbsoluteFill style={{backgroundColor: YOUTUBE_PALETTE.bg}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 62% 44%, rgba(255,255,255,0.96) 0%, rgba(233,242,255,0.76) 58%, rgba(212,227,248,0.82) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(29,78,216,0.075) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
          opacity: 0.72,
        }}
      />
      {showCaptionBand ? (
        <svg width={w} height={h} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <path d={fillPath} fill="#E7EFFC" opacity={0.94} />
          <path d={linePath} fill="none" stroke="rgba(29,78,216,0.20)" strokeWidth={2.5} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/** Persistent top-left brand pill inside 5% title-safe margin (x = 116, y = 66). */
export const YoutubeTopHeader: React.FC = () => (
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
      border: "2px solid rgba(29,78,216,0.24)",
      boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/vua-tu-vung/app-icon.png")}
      style={{width: 40, height: 40, borderRadius: 10, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 21, color: "#0F172A"}}>
      Vua Từ Vựng
    </span>
    <span style={{color: "#94A3B8", fontWeight: 700, fontSize: 19}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 19, color: "#1D4ED8"}}>
      @duongbirken
    </span>
  </div>
);

/** Left-column Kicker + 2-line Headline (y = 144..348). */
const LeftSceneHeader: React.FC<{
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
          boxShadow: "0 4px 12px rgba(29,78,216,0.18)",
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 202,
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
              fontSize: lines.length === 1 ? 72 : 66,
              lineHeight: 1.07,
              letterSpacing: -0.4,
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

/** Right-column high-resolution Game Stage Window (636 × 766 at x = 1138, y = 68..834). */
const RightStageWindow: React.FC<{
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
  const width = 626;
  const height = 766;
  const cardIn = interpolate(frame, [2, 15], [0, 1], {...clamp, easing: easeOut});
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
        position: "absolute",
        left: 1150,
        top: 68,
        width,
        height,
        borderRadius: 28,
        padding: 9,
        backgroundColor: darkBezel ? "#0F172A" : "#FFFFFF",
        border: `3.5px solid ${darkBezel ? "#38BDF8" : "#1D4ED8"}`,
        boxShadow: "0 24px 54px rgba(15,23,42,0.20)",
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
          borderRadius: 20,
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
              bottom: 12,
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
              padding: "6px 18px",
              borderRadius: 999,
              backgroundColor: badgeColor,
              color: "#FFFFFF",
              fontFamily: FONT.sans,
              fontWeight: 800,
              fontSize: 19,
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

/** Widescreen feature card for the left 940px column. */
const WideCard: React.FC<{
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
        backgroundColor: highlight ? "#EFF6FF" : "#FFFFFF",
        borderRadius: 20,
        padding: "20px 24px",
        border: `2.5px solid ${highlight ? tagColor : "rgba(15,23,42,0.12)"}`,
        boxShadow: highlight ? "0 14px 30px rgba(29,78,216,0.14)" : "0 8px 22px rgba(15,23,42,0.06)",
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

const lineTwoStart = (words: SceneProps["words"], fallbackFrame: number): number => {
  const idx = words.findIndex((w, i) => i > 4 && words[i - 1]?.brk === "sentence");
  return idx >= 0 ? Math.max(24, words[idx].from) : fallbackFrame;
};

/** SCENE 1: Hook (16:9). */
const HookScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
  return (
    <AbsoluteFill>
      <LeftSceneHeader
        kicker="DÀNH CHO KÊNH & TRUNG TÂM TIẾNG ANH"
        lines={["PHÒNG LIVE VẮNG BÌNH LUẬN?", "MỞ SÂN CHƠI ĐỐ TỪ SÔI ĐỘNG"]}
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
          <WideCard
            tag="TRƯỚC ĐÂY"
            tagColor="#DC2626"
            title="Giảng bài một chiều"
            body="Người xem nghe thụ động nên dễ lướt qua chỉ sau vài giây đầu"
            at={5}
          />
          <WideCard
            tag="VUA TỪ VỰNG"
            tagColor="#059669"
            title="Sân chơi đố chữ sôi động"
            body="Học viên hào hứng thi nhau gõ đáp án và đua bảng xếp hạng liên tục"
            at={Math.max(15, secondBeat - 6)}
            highlight
          />
        </div>
        <div
          style={{
            padding: "16px 24px",
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            border: "2px solid rgba(29,78,216,0.18)",
            fontFamily: FONT.sans,
            fontWeight: 700,
            fontSize: 22,
            color: "#1E3A8A",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>✨ Khung câu hỏi đặt gọn phía trên, không bị dòng bình luận che khuất</span>
          <span style={{color: "#059669", fontWeight: 800}}>Tự vận hành 100%</span>
        </div>
      </div>

      <RightStageWindow
        videoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
        videoStartFrom={0}
        badgeText="● MÀN HÌNH LIVE ĐANG CHẠY THẬT"
        badgeColor="#059669"
        duration={duration}
      />
    </AbsoluteFill>
  );
};

/** SCENE 2: Gameplay (16:9). */
const GameplayScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.45));
  return (
    <AbsoluteFill>
      <LeftSceneHeader
        kicker="HƠN 1.200 TỪ · 8 CHỦ ĐỀ GẦN GŨI"
        lines={["Ô CHỮ TỰ MỞ GỢI Ý DẦN", "NHẦM 1 CHỮ BÁO ĐOÁN LẠI"]}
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
        <WideCard
          tag="8 CHỦ ĐỀ THỰC TẾ"
          tagColor="#1D4ED8"
          title="Hơn 1.200 từ vựng thông dụng từ cơ bản đến nâng cao"
          body="Bao trọn Giao tiếp đời sống, Du lịch, Công sở, Sức khỏe, Môi trường, Học thuật..."
          at={5}
        />
        <div style={{display: "flex", gap: 18}}>
          <WideCard
            tag="DỄ THAM GIA"
            tagColor="#059669"
            title="Gõ thiếu dấu vẫn nhận"
            body="Không phân biệt chữ hoa chữ thường trên khung bình luận"
            at={Math.max(16, secondBeat - 4)}
          />
          <WideCard
            tag="GIỮ NHỊP SÔI NỔI"
            tagColor="#D97706"
            title="Nhầm 1 chữ báo ngay"
            body="Báo nhắc kịp thời để học viên hào hứng gõ lại đáp án đúng"
            at={secondBeat + 12}
            highlight
          />
        </div>
      </div>

      <RightStageWindow
        imgSrc="img/vua-tu-vung/01-stage-sapphire-916.jpg"
        secondVideoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
        secondVideoStartFrom={210}
        crossfadeAtFrame={secondBeat}
        badgeText="TỰ MỞ CHỮ CÁI GỢI Ý VÀNG"
        badgeColor="#D97706"
        duration={duration}
      />
    </AbsoluteFill>
  );
};

/** SCENE 3: Reveal (16:9). */
const RevealScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <LeftSceneHeader
        kicker="VỪA ĐỐ VUI VỪA HỌC PHÁT ÂM BẢN XỨ"
        kickerBg="#059669"
        lines={["PHÁT ÂM CHUẨN ANH - MỸ", "MC TỰ KHEN TÊN TOP ĐẦU"]}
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
        <WideCard
          tag="HỌC THẬT NHỚ LÂU"
          tagColor="#059669"
          title="Đọc vang phát âm chuẩn Anh - Mỹ ngay khi lật đáp án"
          body="Hiển thị đầy đủ phiên âm quốc tế cùng câu ví dụ thực tế dễ nhớ"
          at={5}
          highlight
        />
        <div style={{display: "flex", gap: 18}}>
          <WideCard
            tag="VINH DANH HỌC VIÊN"
            tagColor="#D97706"
            title="Hơn 90 câu dẫn MC"
            body="Tự động gọi tên khen thưởng những bạn trả lời nhanh nhất"
            at={secondBeat}
          />
          <WideCard
            tag="NHÀN CHO THẦY CÔ"
            tagColor="#1D4ED8"
            title="Không lo nói khản cổ"
            body="Ứng dụng tự dẫn dắt mạch lạc xuyên suốt cả buổi học tối"
            at={secondBeat + 12}
          />
        </div>
      </div>

      <RightStageWindow
        imgSrc="img/vua-tu-vung/02-stage-reveal-ipa-916.jpg"
        secondVideoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
        secondVideoStartFrom={645}
        crossfadeAtFrame={secondBeat}
        badgeText="🔊 PHÁT ÂM ANH - MỸ & CÂU VÍ DỤ"
        badgeColor="#059669"
        duration={duration}
      />
    </AbsoluteFill>
  );
};

/** SCENE 4: Engagement (16:9). */
const EngagementScene: React.FC<SceneProps> = ({duration, words}) => {
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
  return (
    <AbsoluteFill>
      <LeftSceneHeader
        kicker="LỚP HỌC BUỔI TỐI LUÔN NÁO NHIỆT"
        kickerBg="#312E81"
        lines={["ĐẢO CHIỀU ANH ⇄ VIỆT", "THẢ TIM NHÂN ĐÔI ĐIỂM SỐ"]}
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
          <WideCard
            tag="CA HỌC BUỔI TỐI"
            tagColor="#312E81"
            title="Giao diện trầm dịu mắt"
            body="Nền tối sang trọng giúp học viên theo dõi lâu vẫn êm mắt"
            at={5}
          />
          <WideCard
            tag="HAI CHIỀU LINH HOẠT"
            tagColor="#0F766E"
            title="Đảo chiều Anh ⇄ Việt"
            body="Luyện phản xạ hai chiều từ Việt sang Anh và Anh sang Việt"
            at={15}
          />
        </div>
        <WideCard
          tag="KHUẤY ĐỘNG CẢ LỚP"
          tagColor="#E11D48"
          title="Cùng thả tim nhân đôi điểm số · Chia sẻ mở thêm chữ gợi ý"
          body="Khuyến khích cả phòng học tương tác tự nhiên và giữ nhiệt suốt ca phát sóng"
          at={secondBeat}
          highlight
        />
      </div>

      <RightStageWindow
        imgSrc="img/vua-tu-vung/03-stage-midnight-916.jpg"
        badgeText="🌙 GIAO DIỆN ĐÊM · ĐANG ×2 ĐIỂM"
        badgeColor="#4F46E5"
        darkBezel
        duration={duration}
      />
    </AbsoluteFill>
  );
};

/** SCENE 5: Convenience — Dual-device Desktop + Mobile Widescreen Showcase (16:9). */
const ConvenienceScene: React.FC<SceneProps> = ({duration, words}) => {
  const frame = useCurrentFrame();
  const secondBeat = lineTwoStart(words, Math.round(duration * 0.55));
  const deskIn = interpolate(frame, [2, 16], [0, 1], {...clamp, easing: easeOut});
  const phoneIn = interpolate(frame, [10, 24], [0, 1], {...clamp, easing: easeOut});
  const floatY = Math.sin(frame * 0.05) * 3;

  return (
    <AbsoluteFill>
      <LeftSceneHeader
        kicker="DÀNH CHO GIÁO VIÊN & TRUNG TÂM"
        lines={["LÊN SÓNG ĐỀU ĐẶN MỖI TỐI", "TRÊN MÁY TÍNH & ĐIỆN THOẠI"]}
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
          <WideCard
            tag="KÊNH CÁ NHÂN"
            tagColor="#1D4ED8"
            title="Giáo viên xây kênh"
            body="Tự tin lên sóng mỗi tối ngay cả khi bận rộn hoặc chưa lộ mặt"
            at={5}
          />
          <WideCard
            tag="TRUNG TÂM TIẾNG ANH"
            tagColor="#059669"
            title="Lưu bảng vàng tuần"
            body="Tự lưu điểm học viên chăm chỉ qua từng buổi ôn tập buổi tối"
            at={15}
          />
        </div>
        <WideCard
          tag="THIẾT LẬP GỌN NHẸ"
          tagColor="#D97706"
          title="Mở ngay trên Máy tính hoặc phát độc lập bằng 1 chiếc Điện thoại"
          body="Nhập tên kênh đang phát sóng là kết nối sân chơi tự động chỉ sau vài bước"
          at={secondBeat}
          highlight
        />
      </div>

      {/* Right Dual-Device Showcase: Desktop Stage + Foreground Mobile Phone (x = 1040..1804) */}
      <div style={{position: "absolute", left: 1048, top: 76, width: 756, height: 756}}>
        {/* Back card: Desktop / PC Live Stage */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 24,
            width: 470,
            height: 560,
            borderRadius: 24,
            padding: 8,
            backgroundColor: "#FFFFFF",
            border: "3px solid rgba(29,78,216,0.45)",
            boxShadow: "0 18px 40px rgba(15,23,42,0.14)",
            opacity: deskIn,
            transform: `translateY(${(1 - deskIn) * 18}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 17, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/vua-tu-vung/01-stage-sapphire-916.jpg")}
              style={{width: "100%", height: 835, objectFit: "cover", marginTop: -26}}
            />
            <div
              style={{
                position: "absolute",
                left: 14,
                bottom: 12,
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: "#1D4ED8",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              💻 Trên Máy tính
            </div>
          </div>
        </div>

        {/* Front card: Full 9:16 Mobile Standalone Stage */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 64,
            width: 378,
            height: 672,
            borderRadius: 28,
            padding: 7,
            backgroundColor: "#0F172A",
            border: "3.5px solid #D97706",
            boxShadow: "0 26px 56px rgba(15,23,42,0.28)",
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 22 + floatY}px)`,
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 21, overflow: "hidden", position: "relative"}}>
            <Img
              src={staticFile("img/vua-tu-vung/04-mobile-android-916.jpg")}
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
                boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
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

/** SCENE 6: CTA Widescreen Showcase + 3.2s Steady Brand Hold (16:9). */
const CtaScene: React.FC<SceneProps> = ({duration}) => {
  const frame = useCurrentFrame();
  const settleEnd = Math.min(45, Math.max(24, duration - 96));
  const leftIn = interpolate(frame, [4, 18], [0, 1], {...clamp, easing: easeOut});
  const rightIn = interpolate(frame, [0, 16], [0, 1], {...clamp, easing: easeOut});
  const zoom = interpolate(frame, [0, settleEnd], [1.04, 1.0], {...clamp, easing: easeOut});

  return (
    <AbsoluteFill>
      <LeftSceneHeader
        kicker="BIẾN KÊNH THÀNH LỚP HỌC ĐÔNG VUI"
        kickerBg="#059669"
        lines={["DÙNG THỬ MIỄN PHÍ", "VUA TỪ VỰNG NGAY HÔM NAY"]}
      />

      {/* Left CTA Card */}
      <div
        style={{
          position: "absolute",
          left: LEFT,
          top: 392,
          width: 900,
          borderRadius: 26,
          padding: "28px 32px",
          backgroundColor: "#FFFFFF",
          border: "3.5px solid #1D4ED8",
          boxShadow: "0 20px 46px rgba(29,78,216,0.16)",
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
            src={staticFile("img/vua-tu-vung/app-icon.png")}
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
              ★ Trải nghiệm miễn phí cho kênh & trung tâm tiếng Anh
            </div>
            <div
              style={{
                padding: "14px 24px",
                borderRadius: 16,
                backgroundColor: "#1D4ED8",
                color: "#FFFFFF",
                fontFamily: FONT.sans,
                fontWeight: 900,
                fontSize: 36,
                letterSpacing: -0.3,
                textAlign: "center",
                boxShadow: "0 10px 24px rgba(29,78,216,0.28)",
              }}
            >
              duongbirken.deta.vn/vua-tu-vung
            </div>
          </div>
        </div>

        <div style={{display: "flex", justifyContent: "space-between", gap: 14}}>
          {[
            "✓ Kho hơn 1.200 từ thông dụng",
            "✓ Phát âm chuẩn Anh - Mỹ",
            "✓ Dùng trên Máy tính & Điện thoại",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "12px 12px",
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

      {/* Right Spotlight Hero Artwork + Floating Answer Card (x = 1052..1804) */}
      <div
        style={{
          position: "absolute",
          left: RIGHT_X - 48,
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
            border: "3.5px solid #1D4ED8",
            boxShadow: "0 24px 52px rgba(15,23,42,0.22)",
          }}
        >
          <Img
            src={staticFile("img/vua-tu-vung/vua-tu-vung-cover.jpg")}
            style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`}}
          />
        </div>

        <div
          style={{
            marginTop: 20,
            padding: "20px 26px",
            borderRadius: 22,
            backgroundColor: "#0F172A",
            border: "2.5px solid #38BDF8",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 18px 36px rgba(15,23,42,0.20)",
          }}
        >
          <div style={{display: "flex", flexDirection: "column", gap: 6}}>
            <span style={{fontFamily: FONT.display, fontSize: 28, fontWeight: 700, color: "#38BDF8"}}>
              SÂN CHƠI ĐỐ TỪ SONG NGỮ VIỆT ⇄ ANH
            </span>
            <span style={{fontFamily: FONT.sans, fontSize: 21, fontWeight: 600, color: "#E2E8F0"}}>
              Giữ chân học viên ở lại tương tác vui vẻ suốt buổi tối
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
            MIỄN PHÍ TRẢI NGHIỆM
          </div>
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
