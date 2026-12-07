import React from "react";
import {AbsoluteFill} from "remotion";
import type {SfxCue} from "../../shared/audio/Sfx";
import {SafeZones} from "../../shared/frame/SafeZones";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {HubLandscapeBackdrop, HubLandscapeTopHeader} from "../../shared/san-khau-live/LandscapeHub";
import {HUB_PALETTE} from "../../shared/san-khau-live/variants";
import {frameAtWord} from "../../shared/timings";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

const SFX_CUES: readonly SfxCue[] = [
  {at: frameAtWord(VOICE, FPS, "hook", "Cho"), id: "pop", volume: 0.75},
  {at: frameAtWord(VOICE, FPS, "how-it-works", "xướng"), id: "ding", volume: 0.65},
  {at: frameAtWord(VOICE, FPS, "cta", "miễn"), id: "pop", volume: 0.75},
];

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <AbsoluteFill>
    <ShortsTemplate
      voice={VOICE}
      fps={FPS}
      outroHold={OUTRO_HOLD}
      scenes={scenes}
      palette={HUB_PALETTE}
      background={<HubLandscapeBackdrop />}
      sfx={SFX_CUES}
      safe={false}
    />
    <HubLandscapeTopHeader />
    {safe ? <SafeZones /> : null}
  </AbsoluteFill>
);
