import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {FONT} from "../../shared/theme";
import {CityYtBackdrop} from "./scenes";

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <CityYtBackdrop showCaptionBand={false} />

      <div
        style={{
          position: "absolute",
          left: 116,
          top: 126,
          padding: "10px 24px",
          borderRadius: 10,
          backgroundColor: "#4F46E5",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          boxShadow: "0 8px 20px rgba(79,70,229,0.22)",
        }}
      >
        ĐẤU TRƯỜNG ĐỐ VUI A · B · C · D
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
          fontSize: 104,
          lineHeight: 1.03,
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
            border: "3px solid #4F46E5",
            boxShadow: "0 10px 26px rgba(15,23,42,0.12)",
          }}
        >
          <Img
            src={staticFile("img/thanh-pho-tri-thuc/app-icon.png")}
            style={{width: 68, height: 68, borderRadius: 16}}
          />
          <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: "#0F172A"}}>
            Thành Phố Tri Thức
          </span>
          <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 27, color: "#4F46E5"}}>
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
          ★ HƠN 2.000 CÂU ĐỐ · DÙNG THỬ MIỄN PHÍ
        </div>
      </div>

      {/* Right Column: Layered 16:9 Crown Clocktower Banner + 50/50 Festive Stage */}
      <div style={{position: "absolute", left: 1030, top: 98, width: 774, height: 880}}>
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
            border: "4px solid #1E1B4B",
            boxShadow: "0 24px 52px rgba(30,27,75,0.22)",
            transform: "rotate(-1.8deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 18, overflow: "hidden"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/thanh-pho-tri-thuc-cover.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 8,
            top: 256,
            width: 356,
            height: 624,
            borderRadius: 28,
            padding: 8,
            backgroundColor: "#1E1B4B",
            border: "4px solid #D97706",
            boxShadow: "0 28px 60px rgba(30,27,75,0.34)",
            transform: "rotate(1.4deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 20, overflow: "hidden"}}>
            <Img
              src={staticFile("img/thanh-pho-tri-thuc/01-stage-question-916.jpg")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
