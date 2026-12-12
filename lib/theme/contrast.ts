/**
 * WCAG 2.x contrast-ratio helpers. Used in two places:
 *  - server-side, when building the :root CSS variables, to choose a
 *    readable "on-color" (text color) for each brand color automatically.
 *  - client-side, in the admin Theme panel, to warn the admin live if a
 *    chosen color pair would fail accessibility guidelines.
 */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): RGB | null {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
  if (!match) return null;
  return {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16),
  };
}

function channelLuminance(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function relativeLuminance({ r, g, b }: RGB): number {
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

export function contrastRatio(a: RGB, b: RGB): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const WHITE: RGB = { r: 255, g: 255, b: 255 };
const BLACK: RGB = { r: 0, g: 0, b: 0 };

/** WCAG AA minimum contrast ratio for normal-size text. */
export const AA_MIN_CONTRAST = 4.5;

/**
 * Given a background hex color, pick whichever of black/white text gives
 * the higher contrast ratio. This is the automatic text-contrast
 * fallback the brief asks for: whatever brand color an admin picks, body
 * text drawn on top of it stays legible without the admin needing to
 * think about contrast at all.
 */
export function getAccessibleTextColor(backgroundHex: string): { color: string; ratio: number; passesAA: boolean } {
  const bg = hexToRgb(backgroundHex);
  if (!bg) return { color: "#000000", ratio: 1, passesAA: false };
  const whiteRatio = contrastRatio(bg, WHITE);
  const blackRatio = contrastRatio(bg, BLACK);
  const useWhite = whiteRatio >= blackRatio;
  const ratio = useWhite ? whiteRatio : blackRatio;
  return {
    color: useWhite ? "#ffffff" : "#000000",
    ratio,
    passesAA: ratio >= AA_MIN_CONTRAST,
  };
}

export function checkContrast(backgroundHex: string): { ratio: number; passesAA: boolean; textColor: string } {
  const { color, ratio, passesAA } = getAccessibleTextColor(backgroundHex);
  return { ratio, passesAA, textColor: color };
}
