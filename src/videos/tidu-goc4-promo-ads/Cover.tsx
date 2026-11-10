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
      <TopMediaHeader src="img/tidu/tidu01-pair.png" durationInFrames={90} darkScrim paperColor={p.bg} />
      <EditorialKicker text="GIÀY Y KHOA TIỂU ĐƯỜNG TIDU01" left={84} top={COVER_BAND.top + 40} bg="#0F766E" color="#FFFFFF" />
      <EditorialHeadline
        lines={["LÒNG LIỀN MẠCH ÊM CHÂN","GIAO 2 SIZE THỬ TẠI NHÀ"]}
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
        {"779K"}
      </div>
      <EditorialRibbonStamp text="TẶNG VỚ · FREE SHIP" left={84} top={COVER_BAND.top + 630} bg="#D94126" />
    </AbsoluteFill>
  </SafeCheck>
);
