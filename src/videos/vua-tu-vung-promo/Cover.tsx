import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {FONT} from "../../shared/theme";
import {PromoStudioBackdrop} from "./scenes";

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <PromoStudioBackdrop />

      {/* Top Kicker strictly inside COVER_BAND.top (263px) */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 38,
          padding: "10px 22px",
          borderRadius: 10,
          backgroundColor: "#1D4ED8",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          boxShadow: "0 6px 18px rgba(29,78,216,0.22)",
        }}
      >
        KÊNH & TRUNG TÂM TIẾNG ANH
      </div>

      {/* Massive 3-line Display Headline readable at 200px grid width */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 114,
          width: 832,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 96,
          lineHeight: 1.04,
          letterSpacing: -0.8,
          textTransform: "uppercase",
        }}
      >
        <div style={{color: "#0F172A"}}>BIẾN PHÒNG LIVE</div>
        <div style={{color: "#1D4ED8"}}>THÀNH SÂN CHƠI</div>
        <div style={{color: "#D97706"}}>ĐỐ TỪ SÔI ĐỘNG</div>
      </div>

      {/* Brand pill */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 448,
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "10px 26px 10px 12px",
          borderRadius: 999,
          backgroundColor: "#FFFFFF",
          border: "3px solid #1D4ED8",
          boxShadow: "0 10px 24px rgba(15,23,42,0.12)",
        }}
      >
        <Img
          src={staticFile("img/vua-tu-vung/app-icon.png")}
          style={{width: 68, height: 68, borderRadius: 16}}
        />
        <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 32, color: "#0F172A"}}>
          Vua Từ Vựng
        </span>
        <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 26, color: "#1D4ED8"}}>
          · @duongbirken
        </span>
      </div>

      {/* Hero visual card stopping at y ≈ 1405 (well clear of TikTok bottom-left view count y > 1420) */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 850,
          width: 832,
          height: 540,
          borderRadius: 28,
          padding: 12,
          backgroundColor: "#FFFFFF",
          border: "4px solid #0F172A",
          boxShadow: "0 24px 52px rgba(15,23,42,0.22)",
          transform: "rotate(-1deg)",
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
          }}
        >
          <Img
            src={staticFile("img/vua-tu-vung/vua-tu-vung-cover.jpg")}
            style={{width: "100%", height: "100%", objectFit: "cover"}}
          />
          <div
            style={{
              position: "absolute",
              right: 18,
              bottom: 18,
              padding: "10px 22px",
              borderRadius: 999,
              backgroundColor: "#059669",
              color: "#FFFFFF",
              fontFamily: FONT.display,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: 0.8,
              boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
            }}
          >
            1.200+ TỪ · DÙNG THỬ MIỄN PHÍ
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
