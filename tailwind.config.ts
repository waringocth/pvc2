
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        paper: "var(--color-paper)",
        "paper-2": "var(--color-paper-2)",
        plate: "var(--color-plate)",
        ink: "var(--color-ink)",
        "ink-soft": "var(--color-ink-2)",
        "body-muted": "var(--color-muted)",
        muted: {
          DEFAULT: "var(--color-paper-2)",
          foreground: "var(--color-muted)",
        },
        inverse: "var(--color-plate-ink)",
        "inverse-muted": "var(--color-inverse-muted)",
        signal: "var(--color-accent)",
        "signal-soft": "var(--color-accent-soft)",
        "signal-deep": "var(--color-accent-deep)",
        rule: "var(--color-rule)",
        danger: "var(--color-error)",
        background: "var(--color-paper)",
        foreground: "var(--color-ink)",
        border: "var(--color-rule)",
        input: "var(--color-rule)",
        ring: "var(--color-focus)",
        primary: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-ink)",
        },
        secondary: {
          DEFAULT: "var(--color-paper-2)",
          foreground: "var(--color-ink)",
        },
        accent: {
          DEFAULT: "var(--color-accent-soft)",
          foreground: "var(--color-ink)",
        },
        destructive: {
          DEFAULT: "var(--color-error)",
          foreground: "var(--color-plate-ink)",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        heading: ["var(--font-display)"],
      },
      borderRadius: { sm: "0", md: "0", lg: "0" },
    },
  },
};

export default config;

