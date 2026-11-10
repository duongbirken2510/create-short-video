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
      <TopMediaHeader src="img/tiktok-shopee/vnexpress-chart.png" durationInFrames={90} darkScrim paperColor={p.bg} />
      <EditorialKicker text="STYLE HỒ SƠ BÁO CHÍ · Q3/2026" left={84} top={COVER_BAND.top + 40} bg="#141414" color="#FFFFFF" />
      <EditorialHeadline
        lines={["HỒ SƠ DỮ LIỆU","SHOPEE VS TIKTOK SHOP"]}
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
        4.300 TỶ
      </div>
      <EditorialRibbonStamp text="BÁO CÁO YOUNET & METRIC" left={84} top={COVER_BAND.top + 630} bg="#D94126" />
    </AbsoluteFill>
  </SafeCheck>
);
