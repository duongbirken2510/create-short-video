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
      <EditorialKicker text="THƯƠNG MẠI ĐIỆN TỬ · Q3/2026" left={84} top={COVER_BAND.top + 40} bg="#141414" color="#FFFFFF" />
      <EditorialHeadline
        lines={["TIKTOK SHOP ÁP SÁT","NGÔI VƯƠNG SHOPEE"]}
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
        1,7%
      </div>
      <EditorialRibbonStamp text="CHÊNH LỆCH CHỈ CÒN 4.300 TỶ" left={84} top={COVER_BAND.top + 630} bg="#D94126" />
    </AbsoluteFill>
  </SafeCheck>
);
