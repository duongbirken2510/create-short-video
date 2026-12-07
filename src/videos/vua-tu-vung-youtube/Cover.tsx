import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {FONT} from "../../shared/theme";
import {YoutubeStudioBackdrop} from "./scenes";

/**
 * Dedicated 16:9 YouTube Thumbnail (1920×1080) — full widescreen composition,
 * high-CTR 3-line display headline on the left + layered 3D stage showcase on the right.
 */
export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <YoutubeStudioBackdrop showCaptionBand={false} />

      {/* Left Column: High-contrast YouTube Thumbnail Headline */}
      <div
        style={{
          position: "absolute",
          left: 116,
          top: 126,
          padding: "10px 24px",
          borderRadius: 10,
          backgroundColor: "#1D4ED8",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          boxShadow: "0 8px 20px rgba(29,78,216,0.22)",
        }}
      >
        KÊNH & TRUNG TÂM TIẾNG ANH
      </div>

      <div
        style={{
          position: "absolute",
          left: 116,
          top: 214,
          width: 920,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 106,
          lineHeight: 1.03,
          letterSpacing: -0.8,
          textTransform: "uppercase",
        }}
      >
        <div style={{color: "#0F172A"}}>BIẾN PHÒNG LIVE</div>
        <div style={{color: "#1D4ED8"}}>THÀNH SÂN CHƠI</div>
        <div style={{color: "#D97706"}}>ĐỐ TỪ SÔI ĐỘNG</div>
      </div>

      {/* Brand + Free Trial Pills */}
      <div
        style={{
          position: "absolute",
          left: 116,
          top: 618,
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
            border: "3px solid #1D4ED8",
            boxShadow: "0 10px 26px rgba(15,23,42,0.12)",
          }}
        >
          <Img
            src={staticFile("img/vua-tu-vung/app-icon.png")}
            style={{width: 68, height: 68, borderRadius: 16}}
          />
          <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: "#0F172A"}}>
            Vua Từ Vựng
          </span>
          <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 27, color: "#1D4ED8"}}>
            · @duongbirken
          </span>
        </div>

        <div
          style={{
            padding: "14px 30px",
            borderRadius: 16,
            backgroundColor: "#059669",
            color: "#FFFFFF",
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: 36,
            letterSpacing: 0.8,
            boxShadow: "0 12px 28px rgba(5,150,105,0.32)",
          }}
        >
          ★ HƠN 1.200 TỪ VỰNG · DÙNG THỬ MIỄN PHÍ
        </div>
      </div>

      {/* Right Column: Layered Widescreen 3D Stage + Live SYSTEM Reveal Preview */}
      <div style={{position: "absolute", left: 1030, top: 102, width: 774, height: 876}}>
        {/* Back tilted 16:9 Crown Keyboard card */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 720,
            height: 416,
            borderRadius: 26,
            padding: 10,
            backgroundColor: "#FFFFFF",
            border: "4px solid #0F172A",
            boxShadow: "0 24px 52px rgba(15,23,42,0.22)",
            transform: "rotate(-1.8deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 18, overflow: "hidden"}}>
            <Img
              src={staticFile("img/vua-tu-vung/vua-tu-vung-cover.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>

        {/* Front floating Game Reveal Screen (`SYSTEM` emerald tiles + Top 3) */}
        <div
          style={{
            position: "absolute",
            right: 8,
            top: 268,
            width: 472,
            height: 576,
            borderRadius: 28,
            padding: 9,
            backgroundColor: "#FFFFFF",
            border: "4px solid #1D4ED8",
            boxShadow: "0 28px 60px rgba(15,23,42,0.30)",
            transform: "rotate(1.4deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 20, overflow: "hidden"}}>
            <Img
              src={staticFile("img/vua-tu-vung/02-stage-reveal-ipa-916.jpg")}
              style={{width: "100%", height: 839, objectFit: "cover", marginTop: -28}}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
