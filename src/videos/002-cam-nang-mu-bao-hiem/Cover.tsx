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
      <EditorialKicker text="CẨM NANG SỐNG ĐÁNG GIÁ · #02" left={84} top={COVER_BAND.top + 18} at={-30} bg="#141414" color="#FFFFFF" />
      <EditorialHeadline
        lines={["LUÔN ĐỘI MŨ BẢO HIỂM", "KHI ĐI XE MÁY!"]}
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
        {"-69%"}
      </div>
      <EditorialRibbonStamp text="CHUẨN TEM CR · CÀI QUAI 5 GIÂY" left={84} top={COVER_BAND.top + 450} at={-30} bg="#D94126" size={38} />
      <EditorialChannelBadge logoSrc="img/brand/duong-birken-logo.jpg" handle="@duongbirken" hashtag="#howtolivebetter" palette={p} variant="cover" top={COVER_BAND.top + 547} />
      <EditorialPolaroid
        src="img/002-cam-nang-mu-bao-hiem/hook-helmet-strap.jpg"
        caption="MŨ HỢP QUY LÕI XỐP CR · CÀI QUAI CHẶT 5 GIÂY"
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
