import React from "react";
import {MedicalBackdrop} from "../../shared/editorial/EditorialNews";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {MEDICAL_PALETTE} from "../../shared/theme";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate
    voice={VOICE}
    fps={FPS}
    outroHold={OUTRO_HOLD}
    scenes={scenes}
    palette={MEDICAL_PALETTE}
    background={<MedicalBackdrop />}
    safe={safe}
  />
);
