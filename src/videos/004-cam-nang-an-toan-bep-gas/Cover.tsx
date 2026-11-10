import React from "react";
import {AbsoluteFill} from "remotion";
import {
  EditorialPaperBackdrop,
  EditorialChannelBadge,
  EditorialPolaroid,
  EditorialHeadline,
  EditorialKicker,
  EditorialRibbonStamp,
} from "../../shared/editorial/EditorialNews";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {EDITORIAL_PALETTE, FONT} from "../../shared/theme";

const p = EDITORIAL_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialKicker text="CẨM NANG SỐNG ĐÁNG GIÁ · #04" left={84} top={COVER_BAND.top + 18} at={-30} bg="#141414" color="#FFFFFF" />
      <EditorialHeadline
        lines={["HÃY THAY DÂY DẪN GAS", "TRƯỚC KHI NÓ NỨT!"]}
        left={84}
        top={COVER_BAND.top + 85}
        at={-30}
        tone="dark"
        size={88}
      />
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 300,
          fontFamily: FONT.display,
          fontSize: 132,
          fontWeight: 700,
          lineHeight: 1,
          color: p.warn,
        }}
      >
        {"0 TIA LỬA"}
      </div>
      <EditorialRibbonStamp text="CẤM BẬT QUẠT KHI RÒ GAS · GỌI 114" left={84} top={COVER_BAND.top + 450} at={-30} bg="#D94126" />
      <EditorialChannelBadge logoSrc="img/brand/duong-birken-logo.jpg" handle="@duongbirken" hashtag="#howtolivebetter" palette={p} variant="cover" top={810} />
      <EditorialPolaroid
        src="img/004-cam-nang-an-toan-bep-gas/hook-gas-spark.jpg"
        caption="DÂY NỨT RÒ KHÍ · CẤM BẬT QUẠT & CÔNG TẮC ĐIỆN"
        left={84}
        top={950}
        width={832}
        imageHeight={380}
        at={-30}
        rotate={-1.1}
      />
    </AbsoluteFill>
  </SafeCheck>
);
