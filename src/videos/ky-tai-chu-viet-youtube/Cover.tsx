import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {FONT} from "../../shared/theme";
import {HeritageYtBackdrop} from "./scenes";

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <HeritageYtBackdrop showCaptionBand={false} />

      <div
        style={{
          position: "absolute",
          left: 116,
          top: 126,
          padding: "10px 24px",
          borderRadius: 10,
          backgroundColor: "#991B1B",
          color: "#FFFFFF",
          fontFamily: FONT.display,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 1.2,
          textTransform: "uppercase",
          boxShadow: "0 8px 20px rgba(153,27,27,0.22)",
        }}
      >
        DÀNH CHO SELLER & AFFILIATE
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
        <div style={{color: "#141414"}}>GIỮ NHIỆT LIVE</div>
        <div style={{color: "#991B1B"}}>KÉO BÌNH LUẬN</div>
        <div style={{color: "#B45309"}}>NUÔI KÊNH TỰ ĐỘNG</div>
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
            backgroundColor: "#FFFDF9",
            border: "3px solid #991B1B",
            boxShadow: "0 10px 26px rgba(20,20,20,0.12)",
          }}
        >
          <Img
            src={staticFile("img/live-chu-viet/app-icon.png")}
            style={{width: 68, height: 68, borderRadius: 16}}
          />
          <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 34, color: "#141414"}}>
            Kỳ Tài Chữ Việt
          </span>
          <span style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 27, color: "#991B1B"}}>
            · @duongbirken
          </span>
        </div>

        <div
          style={{
            padding: "14px 30px",
            borderRadius: 16,
            backgroundColor: "#065F46",
            color: "#FFFFFF",
            fontFamily: FONT.display,
            fontWeight: 700,
            fontSize: 36,
            letterSpacing: 0.8,
            boxShadow: "0 12px 28px rgba(6,95,70,0.32)",
          }}
        >
          ★ HƠN 1.000 CÂU ĐỐ · DÙNG THỬ MIỄN PHÍ
        </div>
      </div>

      {/* Right Column: Layered 16:9 Scholar Artwork + Round 4 10 Treasure Words Stage */}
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
            backgroundColor: "#FFFDF9",
            border: "4px solid #141414",
            boxShadow: "0 24px 52px rgba(20,20,20,0.22)",
            transform: "rotate(-1.8deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 18, overflow: "hidden"}}>
            <Img
              src={staticFile("img/live-chu-viet/live-chu-viet-cover.png")}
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
            backgroundColor: "#1C1917",
            border: "4px solid #B45309",
            boxShadow: "0 28px 60px rgba(20,20,20,0.34)",
            transform: "rotate(1.4deg)",
            boxSizing: "border-box",
          }}
        >
          <div style={{width: "100%", height: "100%", borderRadius: 20, overflow: "hidden"}}>
            <Img
              src={staticFile("img/live-chu-viet/05-vong4-soan-tu-kinh-thanh-hue.png")}
              style={{width: "100%", height: "100%", objectFit: "cover"}}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
