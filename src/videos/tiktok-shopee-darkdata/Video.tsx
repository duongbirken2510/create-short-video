import React from "react";
import {DarkDataBackdrop} from "../../shared/editorial/EditorialNews";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {DARK_PALETTE} from "../../shared/theme";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate
    voice={VOICE}
    fps={FPS}
    outroHold={OUTRO_HOLD}
    scenes={scenes}
    palette={DARK_PALETTE}
    background={<DarkDataBackdrop />}
    safe={safe}
  />
);
