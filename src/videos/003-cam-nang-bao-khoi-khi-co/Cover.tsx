import React from "react";
import {AbsoluteFill} from "remotion";
import {
  EditorialPaperBackdrop,
  EditorialChannelBadge,
  EditorialHeadline,
  EditorialKicker,
  EditorialPolaroid,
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
      <EditorialKicker text="CẨM NANG SỐNG ĐÁNG GIÁ · #03" left={84} top={COVER_BAND.top + 18} at={-30} bg="#141414" color="#FFFFFF" />
      <EditorialHeadline
        lines={["HÃY LẮP ĐẦU BÁO KHÓI", "BÁO CHÁY CHO NHÀ BẠN!"]}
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
        {"-60%"}
      </div>
      <EditorialRibbonStamp text="BÁO KHÓI 250K · ĐỪNG ĐỐT THAN KÍN" left={84} top={COVER_BAND.top + 450} at={-30} bg="#D94126" size={38} />
      <EditorialChannelBadge logoSrc="img/brand/duong-birken-logo.jpg" handle="@duongbirken" hashtag="#howtolivebetter" palette={p} variant="cover" top={COVER_BAND.top + 547} />
      <EditorialPolaroid
        src="img/003-cam-nang-bao-khoi-khi-co/hook-smoke-alarm.jpg"
        caption="ĐẦU BÁO KHÓI ĐỘC LẬP · HÚ CÒI TRƯỚC KHI KHÓI ĐẶC"
        left={84}
        top={950}
        width={832}
        imageHeight={380}
        rotate={-1.1}
        at={-30}
      />
    </AbsoluteFill>
  </SafeCheck>
);
