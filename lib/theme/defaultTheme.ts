import type { ThemeSettings } from "@/lib/types";

/** The "factory" theme. Used both as the fallback when no theme.json
 * exists yet, and as the target of the admin's "Reset to Default Theme"
 * button. Keep this in sync with the defaults in styles/tokens.css. */
export const DEFAULT_THEME: ThemeSettings = {
  primaryColor: "#5b7a63",
  secondaryColor: "#c89a5b",
  surfaceColor: "#faf7f2",
  fontPreset: "serif",
};
