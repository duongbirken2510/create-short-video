import React from "react";
import {AbsoluteFill} from "remotion";
import {EditorialPaperBackdrop, EditorialChannelBadge} from "../../shared/editorial/EditorialNews";
import {SafeZones} from "../../shared/frame/SafeZones";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {EDITORIAL_PALETTE} from "../../shared/theme";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <AbsoluteFill>
    <ShortsTemplate
      voice={VOICE}
      fps={FPS}
      outroHold={OUTRO_HOLD}
      scenes={scenes}
      palette={EDITORIAL_PALETTE}
      background={<EditorialPaperBackdrop />}
      safe={false}
    />
    <EditorialChannelBadge logoSrc="img/brand/duong-birken-logo.jpg" handle="duongbirken" hashtag="#dagiay" position="top-left" palette={EDITORIAL_PALETTE} />
    {safe ? <SafeZones /> : null}
  </AbsoluteFill>
);
