import type { Config } from "tailwindcss";

// Every brand color resolves to a CSS custom property defined in
// styles/tokens.css and overridden at request-time from the admin-editable
// theme settings (see lib/theme/cssVars.ts). This is how one saved theme
// change in the admin panel propagates across the whole public site and
// admin UI without a rebuild.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./blocks/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "on-primary": "var(--color-on-primary)",
        secondary: "var(--color-secondary)",
        "on-secondary": "var(--color-on-secondary)",
        surface: "var(--color-surface)",
        "on-surface": "var(--color-on-surface)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
      },
      borderRadius: {
        card: "var(--radius-card)",
        organic: "var(--radius-organic)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
    },
  },
  plugins: [],
};

export default config;
