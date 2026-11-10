import React from "react";
import {AbsoluteFill} from "remotion";
import {EditorialKicker, EditorialPaperBackdrop, EditorialRibbonStamp} from "../../shared/editorial/EditorialNews";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {EDITORIAL_PALETTE, FONT} from "../../shared/theme";

/**
 * Editorial News Cover (§10): sits inside COVER_BAND (y 263–1657), bold condensed
 * headline + big terracotta number + tilted stamp.
 */
const p = EDITORIAL_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialKicker text="TIN TỨC THỊ TRƯỜNG" left={84} top={COVER_BAND.top + 120} />
      <div
        style={{
          position: "absolute",
          left: 84,
          width: 912,
          top: COVER_BAND.top + 210,
          fontFamily: FONT.display,
          color: p.text,
          textTransform: "uppercase",
        }}
      >
        <div style={{fontSize: 108, fontWeight: 700, lineHeight: 1.05}}>TIÊU ĐỀ TIN TỨC</div>
        <div style={{fontSize: 190, fontWeight: 700, lineHeight: 1, color: p.warn, marginTop: 20}}>40,24%</div>
      </div>
      <EditorialRibbonStamp text="SỐ LIỆU MỚI NHẤT" left={84} top={COVER_BAND.top + 680} />
    </AbsoluteFill>
  </SafeCheck>
);
