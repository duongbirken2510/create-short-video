import React from "react";
import {AbsoluteFill} from "remotion";
import {
  EditorialChannelBadge,
  EditorialHeadline,
  EditorialKicker,
  EditorialPaperBackdrop,
  EditorialRibbonStamp,
} from "../../shared/editorial/EditorialNews";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {COVER_BAND} from "../../shared/frame/SafeZones";
import {EDITORIAL_PALETTE, FONT} from "../../shared/theme";

const p = EDITORIAL_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialKicker
        text="CẨM NANG SỐNG ĐÁNG GIÁ · #01"
        left={84}
        top={COVER_BAND.top + 40}
        at={-30}
        bg="#141414"
        color="#FFFFFF"
      />
      <EditorialHeadline
        lines={["NGỒI GHẾ SAU Ô TÔ", "CÓ CẦN CÀI DÂY?"]}
        left={84}
        top={COVER_BAND.top + 125}
        at={-30}
        tone="dark"
        size={96}
      />
      <div
        style={{
          position: "absolute",
          left: 84,
          top: COVER_BAND.top + 380,
          fontFamily: FONT.display,
          fontSize: 210,
          fontWeight: 700,
          lineHeight: 1,
          color: p.warn,
        }}
      >
        {"60%"}
      </div>
      <EditorialRibbonStamp
        text="DỮ LIỆU NHTSA · CHỈ MẤT 2 GIÂY"
        left={84}
        top={COVER_BAND.top + 635}
        at={-30}
        bg="#D94126"
      />
      <EditorialChannelBadge
        logoSrc="img/brand/duong-birken-logo.jpg"
        handle="@duongbirken"
        hashtag="#howtolivebetter"
        palette={p}
        variant="cover"
      />
    </AbsoluteFill>
  </SafeCheck>
);
