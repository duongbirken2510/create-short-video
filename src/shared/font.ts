import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadOswald} from "@remotion/google-fonts/Oswald";

/**
 * Inter & Oswald (SIL Open Font License), bundled through @remotion/google-fonts
 * with full Vietnamese diacritics support ("vietnamese" subset) so every machine
 * renders identical glyph widths (§6).
 */
let loaded = false;

export const loadFont = () => {
  if (loaded) return;
  loaded = true;
  loadInter("normal", {weights: ["400", "500", "600", "700", "800", "900"], subsets: ["latin", "latin-ext", "vietnamese"]});
  loadOswald("normal", {weights: ["600", "700"], subsets: ["latin", "latin-ext", "vietnamese"]});
};
