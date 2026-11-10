import React from "react";
import {AbsoluteFill} from "remotion";
import {
  DarkDataBackdrop,
  EditorialHeadline,
  EditorialKicker,
  EditorialRibbonStamp,
  TopMediaHeader,
} from "../../shared/editorial/EditorialNews";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {DARK_PALETTE, FONT} from "../../shared/theme";

const p = DARK_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <DarkDataBackdrop palette={p} />
      <TopMediaHeader src="img/tiktok-shopee/hero-duel.png" durationInFrames={90} darkScrim paperColor={p.bg} />
      <EditorialKicker text="COMBO MIX TINH HOA NHÓM A" left={84} top={COVER_BAND.top + 40} bg="#3FD0FF" color="#0B1016" />
      <EditorialHeadline
        lines={["BẢN MIX ĐA PHONG CÁCH","SHOPEE VS TIKTOK SHOP"]}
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
        5 STYLES
      </div>
      <EditorialRibbonStamp text="ARCHIVE · CHART · TIMELINE · GLOBE" left={84} top={COVER_BAND.top + 630} bg="#FF4D4D" />
    </AbsoluteFill>
  </SafeCheck>
);
