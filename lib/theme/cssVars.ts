import type { ThemeSettings } from "@/lib/types";
import { getAccessibleTextColor } from "./contrast";

const FONT_PRESETS: Record<ThemeSettings["fontPreset"], { heading: string; body: string }> = {
  serif: { heading: '"Georgia", "Iowan Old Style", serif', body: '-apple-system, "Segoe UI", Helvetica, Arial, sans-serif' },
  sans: { heading: '"Helvetica Neue", Arial, sans-serif', body: '"Helvetica Neue", Arial, sans-serif' },
  classic: { heading: '"Times New Roman", Times, serif', body: '"Times New Roman", Times, serif' },
};

/**
 * Turns saved ThemeSettings into a CSS custom-property declaration block.
 * The result is injected as an inline <style> tag in the root layouts
 * (public + admin), which is how one theme save propagates everywhere:
 * every component already reads colors via var(--color-*) through the
 * Tailwind config, so no rebuild is needed.
 */
export function buildThemeCssVars(theme: ThemeSettings): string {
  const onPrimary = getAccessibleTextColor(theme.primaryColor);
  const onSecondary = getAccessibleTextColor(theme.secondaryColor);
  const onSurface = getAccessibleTextColor(theme.surfaceColor);
  const fonts = FONT_PRESETS[theme.fontPreset] ?? FONT_PRESETS.serif;

  return `:root {
  --color-primary: ${theme.primaryColor};
  --color-on-primary: ${onPrimary.color};
  --color-secondary: ${theme.secondaryColor};
  --color-on-secondary: ${onSecondary.color};
  --color-surface: ${theme.surfaceColor};
  --color-on-surface: ${onSurface.color};
  --font-heading: ${fonts.heading};
  --font-body: ${fonts.body};
}`;
}
