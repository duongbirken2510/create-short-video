import React from "react";
import {AbsoluteFill} from "remotion";
import {
  EditorialHeadline,
  EditorialKicker,
  EditorialPaperBackdrop,
  EditorialRibbonStamp,
  TopMediaHeader,
} from "../../shared/editorial/EditorialNews";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {EDITORIAL_PALETTE, FONT} from "../../shared/theme";

const p = EDITORIAL_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <TopMediaHeader src="img/exim-giay-viet/port-hook.jpg" durationInFrames={90} darkScrim />
      <EditorialKicker text="GIÀY DÉP · THỊ TRƯỜNG HOA KỲ" left={84} top={COVER_BAND.top + 40} />
      <EditorialHeadline
        lines={["GIÀY VIỆT","VƯỢT TRUNG QUỐC"]}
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
        40,24%
      </div>
      <EditorialRibbonStamp text="3 THÁNG ĐẦU NĂM 2026" left={84} top={COVER_BAND.top + 630} />
    </AbsoluteFill>
  </SafeCheck>
);
