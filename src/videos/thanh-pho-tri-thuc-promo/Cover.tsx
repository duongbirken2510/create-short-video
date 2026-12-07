import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {FONT} from "../../shared/theme";
import {CityStudioBackdrop} from "./scenes";

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <CityStudioBackdrop />

      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 38,
          padding: "10px 22px",
          borderRadius: 10,
          backgroundColor: "#4F46E5",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          boxShadow: "0 6px 18px rgba(79,70,229,0.22)",
        }}
      >
        ĐẤU TRƯỜNG ĐỐ VUI A · B · C · D
      </div>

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
          fontSize: 94,
          lineHeight: 1.04,
          letterSpacing: -0.8,
          textTransform: "uppercase",
        }}
      >
        <div style={{color: "#0F172A"}}>GÕ A · B · C · D</div>
        <div style={{color: "#4F46E5"}}>CẢ PHÒNG HỢP SỨC</div>
        <div style={{color: "#D97706"}}>XÂY ĐÔ THỊ CẤP 5</div>
      </div>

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
          border: "3px solid #4F46E5",
          boxShadow: "0 10px 24px rgba(15,23,42,0.12)",
        }}
      >
        <Img
          src={staticFile("img/thanh-pho-tri-thuc/app-icon.png")}
          style={{width: 68, height: 68, borderRadius: 16}}
        />
        <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 32, color: "#0F172A"}}>
          Thành Phố Tri Thức
        </span>
        <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 26, color: "#4F46E5"}}>
          · @duongbirken
        </span>
      </div>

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
          border: "4px solid #1E1B4B",
          boxShadow: "0 24px 52px rgba(30,27,75,0.22)",
          transform: "rotate(-1deg)",
          boxSizing: "border-box",
        }}
      >
        <div style={{position: "relative", width: "100%", height: "100%", borderRadius: 20, overflow: "hidden"}}>
          <Img
            src={staticFile("img/thanh-pho-tri-thuc/thanh-pho-tri-thuc-cover.jpg")}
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
            2.000+ CÂU ĐỐ · DÙNG THỬ MIỄN PHÍ
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
