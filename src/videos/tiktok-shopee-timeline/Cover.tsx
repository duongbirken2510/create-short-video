import React from "react";
import {AbsoluteFill} from "remotion";
import {
  EditorialPaperBackdrop,
  EditorialHeadline,
  EditorialKicker,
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
      <TopMediaHeader src="img/tiktok-shopee/hero-duel.png" durationInFrames={90} darkScrim paperColor={p.bg} />
      <EditorialKicker text="STYLE TRỤC THỜI GIAN · Q3/2026" left={84} top={COVER_BAND.top + 40} bg="#141414" color="#FFFFFF" />
      <EditorialHeadline
        lines={["DIỄN BIẾN CUỘC ĐUA","SHOPEE VS TIKTOK SHOP"]}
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
        2025→2026
      </div>
      <EditorialRibbonStamp text="TỪ 14,3% XUỐNG 1,7%" left={84} top={COVER_BAND.top + 630} bg="#D94126" />
    </AbsoluteFill>
  </SafeCheck>
);
