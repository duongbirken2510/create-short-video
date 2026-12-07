import React from "react";
import {AbsoluteFill} from "remotion";
import type {SfxCue} from "../../shared/audio/Sfx";
import {SafeZones} from "../../shared/frame/SafeZones";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {frameAtWord} from "../../shared/timings";
import {HERITAGE_PALETTE, HeritagePaperBackdrop, HeritageTopHeader, scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";

const SFX_CUES: readonly SfxCue[] = [
  {at: frameAtWord(VOICE, FPS, "hook", "Kỳ"), id: "pop", volume: 0.75},
  {at: frameAtWord(VOICE, FPS, "four-rounds", "xoay"), id: "ding", volume: 0.65},
  {at: frameAtWord(VOICE, FPS, "cta", "miễn"), id: "pop", volume: 0.75},
];

export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <AbsoluteFill>
    <ShortsTemplate
      voice={VOICE}
      fps={FPS}
      outroHold={OUTRO_HOLD}
      scenes={scenes}
      palette={HERITAGE_PALETTE}
      background={<HeritagePaperBackdrop />}
      sfx={SFX_CUES}
      safe={false}
    />
    <HeritageTopHeader />
    {safe ? <SafeZones /> : null}
  </AbsoluteFill>
);
