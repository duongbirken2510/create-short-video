import React from "react";
import {AbsoluteFill} from "remotion";
import type {SfxCue} from "../../shared/audio/Sfx";
import {SafeZones} from "../../shared/frame/SafeZones";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {frameAtWord} from "../../shared/timings";
import {CITY_PALETTE, CityStudioBackdrop, CityTopHeader, scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

const SFX_CUES: readonly SfxCue[] = [
  {at: frameAtWord(VOICE, FPS, "hook", "Thành"), id: "pop", volume: 0.75},
  {at: frameAtWord(VOICE, FPS, "fair-score", "cộng"), id: "ding", volume: 0.65},
  {at: frameAtWord(VOICE, FPS, "cta", "miễn"), id: "pop", volume: 0.75},
];

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <AbsoluteFill>
    <ShortsTemplate
      voice={VOICE}
      fps={FPS}
      outroHold={OUTRO_HOLD}
      scenes={scenes}
      palette={CITY_PALETTE}
      background={<CityStudioBackdrop />}
      sfx={SFX_CUES}
      safe={false}
    />
    <CityTopHeader />
    {safe ? <SafeZones /> : null}
  </AbsoluteFill>
);
