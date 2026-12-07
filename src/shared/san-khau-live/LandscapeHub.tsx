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
import {useFormat} from "../format";
import {SafeCheck} from "../frame/SafeCheck";
import type {SceneComponent, SceneProps} from "../frame/ShortsTemplate";
import {clamp, easeOut} from "../motion/anim";
import {FONT} from "../theme";
import {
  ALL_BANNERS,
  HUB_PALETTE,
  MONTAGE_HOT_CLIPS,
  MONTAGE_KEEP_CLIPS,
  type MontageClip,
  type SanKhauHookVariant,
} from "./variants";

const LEFT = 116;
const COL_LEFT_W = 890;
const DECKLE_Y = 858;

const lineTwoStart = (words: SceneProps["words"], fallback: number): number => {
  for (let i = 1; i < words.length; i++) {
    if (words[i].from - words[i - 1].to >= 8) {
      return Math.max(12, words[i].from - 4);
    }
  }
  return fallback;
};

export const HubLandscapeBackdrop: React.FC<{showCaptionBand?: boolean}> = ({
  showCaptionBand = true,
}) => {
  const {w, h} = useFormat();
  const pts: string[] = [`M 0 ${DECKLE_Y}`];
  for (let x = 0; x <= w; x += 24) {
    const wave = Math.sin(x * 0.04) * 2 + Math.cos(x * 0.11) * 1.2;
    pts.push(`L ${x} ${(DECKLE_Y + wave).toFixed(1)}`);
  }
  const linePath = pts.join(" ");
  const fillPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;

  return (
    <AbsoluteFill style={{backgroundColor: HUB_PALETTE.bg}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 60% 44%, rgba(255,255,255,0.97) 0%, rgba(255,241,242,0.74) 58%, rgba(254,226,226,0.80) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(225,29,72,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
          opacity: 0.72,
        }}
      />
      {showCaptionBand ? (
        <svg width={w} height={h} style={{position: "absolute", inset: 0, pointerEvents: "none"}}>
          <path d={fillPath} fill="#FCE7EA" opacity={0.94} />
          <path d={linePath} fill="none" stroke="rgba(225,29,72,0.22)" strokeWidth={2.5} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

export const HubLandscapeTopHeader: React.FC = () => (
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
      border: "2px solid rgba(225,29,72,0.28)",
      boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
      pointerEvents: "none",
    }}
  >
    <Img
      src={staticFile("img/san-khau-live/avatar-duong.jpg")}
      style={{width: 40, height: 40, borderRadius: 999, objectFit: "cover"}}
    />
    <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 21, color: "#0F172A"}}>
      Sân Khấu Live
    </span>
    <span style={{color: "#94A3B8", fontWeight: 700, fontSize: 19}}>·</span>
    <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 19, color: "#E11D48"}}>
      @duongbirken
    </span>
  </div>
);

const LeftHeader: React.FC<{
  kicker: string;
  kickerBg?: string;
  lines: [string, string] | [string];
  accentLine?: number;
}> = ({kicker, kickerBg = "#E11D48", lines, accentLine = 1}) => {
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
          whiteSpace: "nowrap",
          opacity: kIn,
          transform: `translateY(${(1 - kIn) * 10}px)`,
          boxShadow: "0 4px 12px rgba(225,29,72,0.20)",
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
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.08,
          letterSpacing: -0.4,
          textTransform: "uppercase",
          opacity: hIn,
          transform: `translateY(${(1 - hIn) * 12}px)`,
        }}
      >
        {lines.map((ln, idx) => (
          <div
            key={idx}
            style={{
              color: idx === accentLine ? "#E11D48" : "#0F172A",
              whiteSpace: "nowrap",
            }}
          >
            {ln}
          </div>
        ))}
      </div>
    </>
  );
};

const BentoCard: React.FC<{
  tag: string;
  tagColor?: string;
  title: string;
  body: string;
  at?: number;
  highlight?: boolean;
}> = ({tag, tagColor = "#E11D48", title, body, at = 6, highlight = false}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 12], [0, 1], {...clamp, easing: easeOut});
  return (
    <div
      style={{
        flex: 1,
        padding: "18px 22px",
        borderRadius: 22,
        backgroundColor: highlight ? "#FFF1F2" : "#FFFFFF",
        border: highlight ? `2.5px solid ${tagColor}` : "2px solid rgba(15,23,42,0.10)",
        boxShadow: highlight
          ? "0 16px 34px rgba(225,29,72,0.14)"
          : "0 10px 24px rgba(15,23,42,0.07)",
        display: "flex",
        flexDirection: "column",
        gap: 7,
        opacity: p,
        transform: `translateY(${(1 - p) * 14}px)`,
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
          fontSize: 15,
          letterSpacing: 0.4,
          textTransform: "uppercase",
        }}
      >
        {tag}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 25, lineHeight: 1.2, color: "#0F172A"}}>
        {title}
      </div>
      <div style={{fontFamily: FONT.sans, fontWeight: 600, fontSize: 19.5, lineHeight: 1.35, color: "#334155"}}>
        {body}
      </div>
    </div>
  );
};

const YtStagePhone: React.FC<{
  videoSrc?: string;
  imgSrc?: string;
  startFrom?: number;
  loopFrames?: number;
  badge?: string;
  label: string;
  accentColor: string;
  width: number;
  height: number;
}> = ({videoSrc, imgSrc, startFrom = 0, loopFrames, badge, label, accentColor, width, height}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 9], [0.96, 1], {...clamp, easing: easeOut});
  const media = videoSrc ? (
    loopFrames ? (
      <Loop durationInFrames={loopFrames}>
        <OffthreadVideo
          src={staticFile(videoSrc)}
          startFrom={startFrom}
          muted
          style={{width: "100%", height: "100%", objectFit: "cover"}}
        />
      </Loop>
    ) : (
      <OffthreadVideo
        src={staticFile(videoSrc)}
        startFrom={startFrom}
        muted
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />
    )
  ) : (
    <Img
      src={staticFile(imgSrc ?? "img/san-khau-live/stages/cauca-916.jpg")}
      style={{width: "100%", height: "100%", objectFit: "cover"}}
    />
  );

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 28,
        padding: 7,
        backgroundColor: "#0F172A",
        border: `3.5px solid ${accentColor}`,
        boxShadow: "0 24px 52px rgba(15,23,42,0.26)",
        transform: `scale(${pop})`,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div style={{width: "100%", height: "100%", borderRadius: 21, overflow: "hidden", position: "relative"}}>
        {media}
        {badge ? (
          <div
            style={{
              position: "absolute",
              left: 12,
              top: 12,
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: "#FACC15",
              color: "#0F172A",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 20,
              boxShadow: "0 6px 16px rgba(0,0,0,0.4)",
            }}
          >
            {badge}
          </div>
        ) : null}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 12,
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: "rgba(15,23,42,0.92)",
            border: `2px solid ${accentColor}`,
            color: "#FFFFFF",
            fontFamily: FONT.sans,
            fontWeight: 800,
            fontSize: 16.5,
            boxShadow: "0 6px 16px rgba(0,0,0,0.45)",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

/** Cycles 3 pairs of clips on the right-hand dual phones so YouTube 16:9 also showcases all 6 games per montage! */
const DualMontageRight: React.FC<{clips: readonly MontageClip[]; duration: number}> = ({
  clips,
  duration,
}) => {
  const pairs = [
    [clips[0], clips[1]],
    [clips[2], clips[3]],
    [clips[4], clips[5]],
  ];
  return (
    <div style={{position: "absolute", left: 1042, top: 86, width: 762, height: 660}}>
      {pairs.map(([leftClip, rightClip], idx) => {
        const from = Math.round((idx * duration) / 3);
        const nextFrom = idx === 2 ? duration : Math.round(((idx + 1) * duration) / 3);
        const len = Math.max(1, nextFrom - from);
        return (
          <Sequence key={idx} from={from} durationInFrames={len}>
            <div style={{display: "flex", gap: 20, alignItems: "center"}}>
              <YtStagePhone
                videoSrc={leftClip.videoSrc}
                imgSrc={leftClip.imgSrc}
                startFrom={leftClip.startFrom}
                loopFrames={leftClip.loopFrames}
                badge={leftClip.badge}
                label={leftClip.name}
                accentColor="#E11D48"
                width={370}
                height={658}
              />
              <YtStagePhone
                videoSrc={rightClip.videoSrc}
                imgSrc={rightClip.imgSrc}
                startFrom={rightClip.startFrom}
                loopFrames={rightClip.loopFrames}
                badge={rightClip.badge}
                label={rightClip.name}
                accentColor="#0D9488"
                width={370}
                height={658}
              />
            </div>
          </Sequence>
        );
      })}
    </div>
  );
};

export const createHubLandscapeScenes = (
  variant: SanKhauHookVariant,
): Record<string, SceneComponent> => {
  /** SCENE 1: Variant Hook (16:9 Evergreen). */
  const HookScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
    return (
      <AbsoluteFill>
        <LeftHeader kicker={variant.kicker} lines={variant.lines169} />
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 382,
            width: COL_LEFT_W,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{display: "flex", gap: 16}}>
            <BentoCard
              tag={variant.beforeTag}
              tagColor="#DC2626"
              title={variant.beforeTitle}
              body={variant.beforeBody}
              at={3}
            />
            <BentoCard
              tag={variant.afterTag}
              tagColor="#E11D48"
              title={variant.afterTitle}
              body={variant.afterBody}
              at={secondBeat}
              highlight
            />
          </div>
          <BentoCard
            tag="HỆ SINH THÁI SÂN KHẤU LIVE MỞ RỘNG LIÊN TỤC"
            tagColor="#0D9488"
            title="Có sẵn loạt Game miễn phí · Chạy mượt trên Điện thoại & Máy tính"
            body="Biến mọi bình luận, thả tim và chia sẻ thành hành động trực tiếp giữ chân người mua"
            at={secondBeat + 6}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 1042,
            top: 86,
            width: 762,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <YtStagePhone
            videoSrc="img/san-khau-live/videos/cauca_demo_live.mp4"
            startFrom={60}
            label="🎣 Đại Hội Câu Cá 3D"
            accentColor="#E11D48"
            width={370}
            height={658}
          />
          <YtStagePhone
            videoSrc="img/san-khau-live/videos/sanbay_demo_live.mp4"
            startFrom={30}
            label="✈️ Chuyến Bay Quốc Tế"
            accentColor="#0D9488"
            width={370}
            height={658}
          />
        </div>
      </AbsoluteFill>
    );
  };

  /** SCENE 2: Prime-Time Montage (#01 -> #06, 16:9). */
  const MontageHotScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.48));
    return (
      <AbsoluteFill>
        <LeftHeader
          kicker="KHUNG GIỜ VÀNG BÙNG NỔ TƯƠNG TÁC"
          kickerBg="#D97706"
          lines={["KHO GAME LIVE SIÊU CUỐN", "ĐỔI SÂN CHƠI MỖI TỐI!"]}
        />
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 382,
            width: COL_LEFT_W,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{display: "flex", gap: 16}}>
            <BentoCard
              tag="🔥 GAME #01 → #03"
              tagColor="#D97706"
              title="Câu cá · Siêu xe · Chuyến bay"
              body="Đấu lực săn trùm, bứt tốc siêu xe và đóng dấu hộ chiếu lên tàu bay"
              at={4}
            />
            <BentoCard
              tag="🔥 GAME #04 → #06"
              tagColor="#E11D48"
              title="Vẽ Avatar · Lẩu Shop · MC AI"
              body="Ký hoạ chân dung trực tiếp và cho phép gắn món riêng của shop vào nồi lẩu"
              at={secondBeat}
              highlight
            />
          </div>
          <div style={{display: "flex", gap: 16, height: 184}}>
            {[
              "img/san-khau-live/banners/dua-xe-tri-thuc.jpg",
              "img/san-khau-live/banners/live-lau-sieu-to.jpg",
            ].map((src, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "3px solid #0F172A",
                  boxShadow: "0 14px 28px rgba(15,23,42,0.16)",
                }}
              >
                <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
              </div>
            ))}
          </div>
        </div>

        <DualMontageRight clips={MONTAGE_HOT_CLIPS} duration={duration} />
      </AbsoluteFill>
    );
  };

  /** SCENE 3: Retention, Overnight & Continuous New Games (#07 -> + GAME MỚI LIÊN TỤC, 16:9). */
  const MontageKeepScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
    return (
      <AbsoluteFill>
        <LeftHeader
          kicker="GIỮ KHÁCH SĂN ĐƠN & TREO ĐÊM 24/7"
          kickerBg="#0D9488"
          lines={["ĐA DẠNG CHỦ ĐỀ CUỐN KHÁCH", "LIÊN TỤC RA GAME MỚI!"]}
        />
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 382,
            width: COL_LEFT_W,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{display: "flex", gap: 16}}>
            <BentoCard
              tag="GIỮ KHÁCH XEM GIỎ HÀNG"
              tagColor="#0D9488"
              title="Đố vui · Chữ Việt · Từ vựng"
              body="Thành Phố Tri Thức, Kỳ Tài Chữ Việt đổi tên Shop và Vua Từ Vựng"
              at={4}
            />
            <BentoCard
              tag="🚀 CẬP NHẬT KHÔNG GIỚI HẠN"
              tagColor="#E11D48"
              title="Treo xuyên đêm & Trò mới"
              body="Kể chuyện đêm, Địa cầu 3D tự qua ván và liên tục bổ sung thêm game mới"
              at={secondBeat}
              highlight
            />
          </div>
          <div style={{display: "flex", gap: 16, height: 184}}>
            {[
              "img/san-khau-live/banners/thanh-pho-tri-thuc.jpg",
              "img/san-khau-live/banners/dem-ke-chuyen-ma.jpg",
            ].map((src, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "3px solid #0F172A",
                  boxShadow: "0 14px 28px rgba(15,23,42,0.16)",
                }}
              >
                <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
              </div>
            ))}
          </div>
        </div>

        <DualMontageRight clips={MONTAGE_KEEP_CLIPS} duration={duration} />
      </AbsoluteFill>
    );
  };

  /** SCENE 4: How Viewers Interact + Auto MC (16:9). */
  const HowItWorksScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
    return (
      <AbsoluteFill>
        <LeftHeader
          kicker="TƯƠNG TÁC THẬT · ĐẨY ĐỀ XUẤT MẠNH"
          kickerBg="#E11D48"
          lines={["KHÁCH GÕ CHỮ · THẢ TIM", "LÊN MÀN HÌNH ĐUA TOP!"]}
        />
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 382,
            width: COL_LEFT_W,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{display: "flex", gap: 16}}>
            <BentoCard
              tag="3 CHẠM LÊN SÓNG"
              tagColor="#D97706"
              title="💬 Bình luận · ❤️ Tim · 🔁 Chia sẻ"
              body="Ảnh đại diện người xem bước ngay lên màn hình đua Bảng Vàng"
              at={4}
            />
            <BentoCard
              tag="MC TỰ ĐỘNG XƯỚNG TÊN"
              tagColor="#E11D48"
              title="Gọi tên & cảm ơn Follow"
              body="Tự động xướng tên người thắng và chào đón khách mới bấm theo dõi kênh"
              at={secondBeat}
              highlight
            />
          </div>
          <BentoCard
            tag="TĂNG MẮT XEM TỰ NHIÊN CHO PHIÊN BÁN"
            tagColor="#0D9488"
            title="Phòng live luôn rộn ràng — Giữ chân khách ở lại săn đơn lâu hơn"
            body="Đồ họa 3D chữ lớn sắc nét, không đè rối khung chat trên điện thoại người xem"
            at={secondBeat + 6}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 1042,
            top: 86,
            width: 762,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <YtStagePhone
            videoSrc="img/thanh-pho-tri-thuc/trithuc_demo_live.mp4"
            startFrom={180}
            label="🏙️ Đua Top Bảng Vàng"
            accentColor="#E11D48"
            width={370}
            height={658}
          />
          <YtStagePhone
            videoSrc="img/san-khau-live/videos/hoasi_demo_live.mp4"
            startFrom={60}
            label="🎨 Avatar Lên Sân Khấu"
            accentColor="#0D9488"
            width={370}
            height={658}
          />
        </div>
      </AbsoluteFill>
    );
  };

  /** SCENE 5: 1 Android Phone (<1K Follow) + Windows & MacBook + 1-Min @username (16:9). */
  const AnyDeviceScene: React.FC<SceneProps> = ({duration, words}) => {
    const secondBeat = lineTwoStart(words, Math.round(duration * 0.52));
    return (
      <AbsoluteFill>
        <LeftHeader
          kicker="KÊNH DƯỚI 1.000 FOLLOW VẪN MỞ ĐƯỢC"
          kickerBg="#0D9488"
          lines={["CHƯA CÓ PC VẪN LIVE MƯỢT!", "ĐIỆN THOẠI · WIN & MACBOOK"]}
        />
        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 382,
            width: COL_LEFT_W,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{display: "flex", gap: 16}}>
            <BentoCard
              tag="LỢI THẾ CHO KÊNH MỚI"
              tagColor="#0D9488"
              title="📱 1 Điện thoại Android"
              body="Chưa đủ 1.000 follow hay chưa có máy tính vẫn mở live chuyên nghiệp"
              at={4}
              highlight
            />
            <BentoCard
              tag="ĐẦY ĐỦ HỆ ĐIỀU HÀNH"
              tagColor="#D97706"
              title="💻 Windows & MacBook"
              body="Nhẹ máy, chạy ổn định suốt nhiều giờ bán hàng và treo ca đêm"
              at={12}
            />
          </div>
          <BentoCard
            tag="KẾT NỐI TRONG 1 PHÚT · AN TOÀN 100%"
            tagColor="#E11D48"
            title="Chỉ điền @tên_kênh đang phát · Nhạc nền tự tạo sạch bản quyền"
            body="Tuyệt đối không cần đăng nhập mật khẩu tài khoản TikTok của bạn"
            at={secondBeat}
            highlight
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 1042,
            top: 86,
            width: 762,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <YtStagePhone
            videoSrc="img/san-khau-live/videos/sanbay_demo_live.mp4"
            startFrom={90}
            label="📱 Chạy Thẳng Trên ĐT"
            accentColor="#0D9488"
            width={370}
            height={658}
          />
          <YtStagePhone
            videoSrc="img/vua-tu-vung/vuatuvung_demo_live.mp4"
            loopFrames={300}
            label="💻 Mở Trên Win & Mac"
            accentColor="#E11D48"
            width={370}
            height={658}
          />
        </div>
      </AbsoluteFill>
    );
  };

  /** SCENE 6: Evergreen CTA Widescreen Mosaic + 3.2s Hold (16:9). */
  const CtaScene: React.FC<SceneProps> = ({duration}) => {
    const frame = useCurrentFrame();
    const settleEnd = Math.min(45, Math.max(24, duration - 96));
    const leftIn = interpolate(frame, [4, 18], [0, 1], {...clamp, easing: easeOut});
    const rightIn = interpolate(frame, [0, 16], [0, 1], {...clamp, easing: easeOut});
    const zoom = interpolate(frame, [0, settleEnd], [1.03, 1.0], {...clamp, easing: easeOut});

    return (
      <AbsoluteFill>
        <LeftHeader
          kicker="CÓ SẴN GAME MIỄN PHÍ & DÙNG THỬ NGAY"
          kickerBg="#0D9488"
          lines={["CHỌN GAME DÙNG THỬ NGAY", "TRÊN SÂN KHẤU LIVE TỐI NAY"]}
        />

        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: 392,
            width: 896,
            borderRadius: 26,
            padding: "28px 32px",
            backgroundColor: "#FFFFFF",
            border: "3.5px solid #E11D48",
            boxShadow: "0 20px 46px rgba(225,29,72,0.16)",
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
              src={staticFile("img/san-khau-live/avatar-duong.jpg")}
              style={{width: 106, height: 106, borderRadius: 24, objectFit: "cover", flexShrink: 0}}
            />
            <div style={{display: "flex", flexDirection: "column", gap: 10, flex: 1, minWidth: 0}}>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontWeight: 800,
                  fontSize: 22,
                  color: "#0D9488",
                  textTransform: "uppercase",
                  letterSpacing: 0.4,
                  whiteSpace: "nowrap",
                }}
              >
                ★ Có sẵn loạt Game miễn phí · Dùng thử toàn kho
              </div>
              <div
                style={{
                  padding: "14px 16px",
                  borderRadius: 16,
                  backgroundColor: "#E11D48",
                  color: "#FFFFFF",
                  fontFamily: FONT.sans,
                  fontWeight: 900,
                  fontSize: 30,
                  letterSpacing: -0.2,
                  whiteSpace: "nowrap",
                  textAlign: "center",
                  boxShadow: "0 10px 24px rgba(225,29,72,0.28)",
                }}
              >
                duongbirken.deta.vn/san-khau-live
              </div>
            </div>
          </div>

          <div style={{display: "flex", justifyContent: "space-between", gap: 14}}>
            {[
              "✓ Liên tục ra game mới",
              "✓ ĐT Android · Win · Mac",
              "✓ Chỉ điền @tên_kênh",
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "12px 10px",
                  borderRadius: 12,
                  backgroundColor: "#FFF1F2",
                  border: "1.5px solid rgba(225,29,72,0.26)",
                  fontFamily: FONT.sans,
                  fontWeight: 800,
                  fontSize: 19.5,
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

        <div
          style={{
            position: "absolute",
            left: 1048,
            top: 90,
            width: 756,
            height: 730,
            opacity: rightIn,
            transform: `translateY(${(1 - rightIn) * 18}px)`,
          }}
        >
          <div
            style={{
              width: 756,
              height: 540,
              borderRadius: 26,
              padding: 12,
              backgroundColor: "#0F172A",
              border: "3.5px solid #E11D48",
              boxShadow: "0 24px 52px rgba(15,23,42,0.26)",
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
                gridTemplateRows: "repeat(4, 1fr)",
                gap: 9,
                transform: `scale(${zoom})`,
              }}
            >
              {ALL_BANNERS.slice(0, 12).map((src, i) => (
                <div
                  key={i}
                  style={{borderRadius: 10, overflow: "hidden", border: "1.5px solid rgba(255,255,255,0.18)"}}
                >
                  <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: "20px 26px",
              borderRadius: 22,
              backgroundColor: "#0F172A",
              border: "2.5px solid #0D9488",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 18px 36px rgba(15,23,42,0.22)",
            }}
          >
            <div style={{display: "flex", flexDirection: "column", gap: 5}}>
              <span
                style={{
                  fontFamily: FONT.display,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#FDE68A",
                  whiteSpace: "nowrap",
                }}
              >
                KHO GAME LIVE MỞ RỘNG LIÊN TỤC
              </span>
              <span
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 18.5,
                  fontWeight: 600,
                  color: "#E2E8F0",
                  whiteSpace: "nowrap",
                }}
              >
                Giờ vàng sôi động · Đố vui giữ khách · Treo xuyên đêm
              </span>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "#0D9488",
                fontFamily: FONT.display,
                fontWeight: 700,
                fontSize: 24,
                whiteSpace: "nowrap",
              }}
            >
              DÙNG THỬ MIỄN PHÍ
            </div>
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

export const HubLandscapeCover: React.FC<{safe: boolean; variant: SanKhauHookVariant}> = ({
  safe,
  variant,
}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <HubLandscapeBackdrop showCaptionBand={false} />

      <div
        style={{
          position: "absolute",
          left: 116,
          top: 124,
          padding: "10px 24px",
          borderRadius: 10,
          backgroundColor: "#E11D48",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          boxShadow: "0 8px 20px rgba(225,29,72,0.24)",
        }}
      >
        {variant.coverBadge}
      </div>

      <div
        style={{
          position: "absolute",
          left: 116,
          top: 212,
          width: 920,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 98,
          lineHeight: 1.03,
          letterSpacing: -0.6,
          textTransform: "uppercase",
        }}
      >
        <div style={{color: "#0F172A", whiteSpace: "nowrap"}}>{variant.coverLines[0]}</div>
        <div style={{color: "#E11D48", whiteSpace: "nowrap"}}>{variant.coverLines[1]}</div>
        <div style={{color: "#0D9488", whiteSpace: "nowrap"}}>{variant.coverLines[2]}</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 116,
          top: 616,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "10px 28px 10px 12px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: "3px solid #E11D48",
            boxShadow: "0 10px 26px rgba(15,23,42,0.12)",
          }}
        >
          <Img
            src={staticFile("img/san-khau-live/avatar-duong.jpg")}
            style={{width: 66, height: 66, borderRadius: 999, objectFit: "cover"}}
          />
          <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: "#0F172A"}}>
            Sân Khấu Live
          </span>
          <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 27, color: "#E11D48"}}>
            · @duongbirken
          </span>
        </div>

        <div
          style={{
            padding: "14px 30px",
            borderRadius: 16,
            backgroundColor: "#0D9488",
            color: "#FFFFFF",
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: 35,
            letterSpacing: 0.8,
            boxShadow: "0 12px 28px rgba(13,148,136,0.32)",
          }}
        >
          ★ CÓ SẴN GAME MIỄN PHÍ · LIÊN TỤC RA GAME MỚI
        </div>
      </div>

      {/* Right Column: Layered 3x3 Live Game Wall + Vertical Boss Fishing Stage */}
      <div style={{position: "absolute", left: 1030, top: 96, width: 774, height: 884}}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 724,
            height: 448,
            borderRadius: 26,
            padding: 10,
            backgroundColor: "#0F172A",
            border: "4px solid #E11D48",
            boxShadow: "0 24px 52px rgba(15,23,42,0.26)",
            transform: "rotate(-1.6deg)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 16,
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "repeat(3, 1fr)",
              gap: 7,
            }}
          >
            {ALL_BANNERS.slice(0, 9).map((src, i) => (
              <div key={i} style={{overflow: "hidden", borderRadius: 8}}>
                <Img src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 8,
            top: 262,
            width: 352,
            height: 616,
            borderRadius: 28,
            padding: 8,
            backgroundColor: "#0F172A",
            border: "4px solid #D97706",
            boxShadow: "0 28px 60px rgba(15,23,42,0.34)",
            transform: "rotate(1.4deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 20, overflow: "hidden"}}>
            <Img
              src={staticFile("img/san-khau-live/stages/cauca-916.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
