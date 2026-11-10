import React from "react";
import {AbsoluteFill} from "remotion";
import {
  EditorialPaperBackdrop,
  EditorialCoverCard,
} from "../../shared/editorial/EditorialNews";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {EDITORIAL_PALETTE} from "../../shared/theme";

const p = EDITORIAL_PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <EditorialPaperBackdrop palette={p} />
      <EditorialCoverCard
        style="hero-bleed"
        kicker="GIẢI MÃ BÁO CÁO TÀI CHÍNH & CHUỖI CUNG ỨNG"
        headline={["POUYUEN CHI 1.300 TỶ", "XÂY NHÀ TRỌ CÔNG NHÂN"]}
        stat="29 TỶ USD"
        stamp="BÀN CỜ DA GIÀY CHÂU Á · 56.000 LAO ĐỘNG"
        mediaSrc="img/pouyuen-xay-nha-tro/vnexpress-pouyuen-0.jpg"
        channelBadge={{
          logoSrc: "img/brand/duong-birken-logo.jpg",
          handle: "@duongbirken",
          hashtag: "#dagiay",
        }}
        palette={p}
      />
    </AbsoluteFill>
  </SafeCheck>
);
