import React from "react";
import {AbsoluteFill} from "remotion";
import {
  MedicalBackdrop,
  EditorialHeadline,
  EditorialKicker,
  EditorialRibbonStamp,
  TopMediaHeader,
} from "../../shared/editorial/EditorialNews";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {MEDICAL_PALETTE, FONT} from "../../shared/theme";

const p = MEDICAL_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <MedicalBackdrop palette={p} />
      <TopMediaHeader src="img/tidu/blog-night.jpg" durationInFrames={90} darkScrim paperColor={p.bg} />
      <EditorialKicker text="CẢNH BÁO BÀN CHÂN TIỂU ĐƯỜNG" left={84} top={COVER_BAND.top + 40} bg="#0F766E" color="#FFFFFF" />
      <EditorialHeadline
        lines={["TUYỆT ĐỐI ĐỪNG NGÂM","NƯỚC MUỐI GỪNG NÓNG!"]}
        left={84}
        top={COVER_BAND.top + 120}
        tone="light"
        size={96}
      />
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 420,
          fontFamily: FONT.display,
          fontSize: 168,
          fontWeight: 700,
          lineHeight: 1,
          color: p.warn,
        }}
      >
        {"< 37°C"}
      </div>
      <EditorialRibbonStamp text="CHUẨN BỘ Y TẾ & ADA" left={84} top={COVER_BAND.top + 630} bg="#D94126" />
    </AbsoluteFill>
  </SafeCheck>
);
