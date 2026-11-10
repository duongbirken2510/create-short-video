/**
 * Canvas, palette and type for every video. Components take a `Palette` prop
 * instead of importing colours directly, so a channel re-skins the kit by
 * editing one object, not every scene.
 */
export const W = 1080;
export const H = 1920;
export const FPS = 30;

export type Palette = {
  /** Frame background behind everything. */
  bg: string;
  /** Darker layer for scrims and panels. */
  deep: string;
  /** Panel and card surface. */
  surface: string;
  /** The one colour that means "look here": current caption word, key line. */
  accent: string;
  accentSoft: string;
  /** Numbers and warnings. */
  warn: string;
  /** Reserve for the punch. Overuse kills it. */
  bad: string;
  good: string;
  text: string;
  muted: string;
};

export const DARK_PALETTE: Palette = {
  bg: "#0B1016",
  deep: "#121A23",
  surface: "#1B2733",
  accent: "#3FD0FF",
  accentSoft: "#A6E9FF",
  warn: "#FFC83D",
  bad: "#FF4D4D",
  good: "#7BE07B",
  text: "#FFFFFF",
  muted: "#A7B4C2",
};

/**
 * Editorial Paper Palette (News & Data Explainer style, inspired by @exim.purchasing):
 * - Warm newsprint cream background (#EAE3D2) + deckle-edge lower strip (#E2DAC6)
 * - Ink black (#141414) for kickers, headlines and spoken caption words
 * - Terracotta Editorial Red (#D94126) for key statistics, stamps, circles & arrows
 * - Muted warm grey (#8E877C) for unspoken caption words and secondary labels
 */
export const EDITORIAL_PALETTE: Palette = {
  bg: "#EAE3D2",
  deep: "#E2DAC6",
  surface: "#141414",
  accent: "#141414",
  accentSoft: "#5A5349",
  warn: "#D94126",
  bad: "#D94126",
  good: "#1E7A4C",
  text: "#141414",
  muted: "#8E877C",
};

/**
 * Medical Warm Clean Palette (for Healthcare, Diabetic Footwear & Senior-Friendly Education):
 * - Soft soothing clinical ivory-mint (#F4F7F5) that avoids dark-mode glare for 50-70yo viewers
 * - Trustworthy Medical Teal (#0F766E) for safe protocols, spoken words & clinical solutions
 * - Alert Crimson (#D94126) reserved strictly for medical warnings (e.g. 50°C burn risk)
 */
export const MEDICAL_PALETTE: Palette = {
  bg: "#F4F7F5",
  deep: "#E5EEEB",
  surface: "#0F3D3E",
  accent: "#0F766E",
  accentSoft: "#475569",
  warn: "#D94126",
  bad: "#DC2626",
  good: "#059669",
  text: "#111827",
  muted: "#64748B",
};

export const DEFAULT_PALETTE: Palette = darkOrEditorialDefault();

function darkOrEditorialDefault(): Palette {
  return DARK_PALETTE;
}

export const FONT = {
  sans: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
  display: '"Oswald", "Inter", system-ui, -apple-system, sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
} as const;
