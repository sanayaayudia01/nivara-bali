import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        // Named brand aliases so `bg-sand`, `text-charcoal`, `text-gold` read
        // clearly in components instead of the generic shadcn token names.
        // cream/parchment/ink are the 2026-08-03 palette-pass names for the
        // same paper/ivory/charcoal roles — added as aliases so new code can
        // use the names from the design brief directly instead of the older
        // desert-palette names, without a mass rename of existing classes.
        paper: "hsl(var(--paper))",
        cream: "hsl(var(--paper))",
        ivory: "hsl(var(--ivory))",
        parchment: "hsl(var(--ivory))",
        sand: "hsl(var(--sand))",
        charcoal: "hsl(var(--charcoal))",
        ink: "hsl(var(--charcoal))",
        gold: "hsl(var(--gold))",
        "gold-soft": "hsl(var(--gold-soft))",
        forest: "hsl(var(--forest))",
        // Raw palette swatches — for the cinematic journey / glass-panel
        // surfaces that need a specific palette color this five-role
        // semantic system doesn't otherwise name (see globals.css).
        "cafe-noir": "hsl(var(--cafe-noir))",
        "kombu-green": "hsl(var(--kombu-green))",
        "moss-green": "hsl(var(--moss-green))",
        tan: "hsl(var(--tan))",
        bone: "hsl(var(--bone))",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Every eyebrow/label/nav-link in the codebase already uses
        // `font-mono` for the uppercase small-caps treatment — bound here to
        // the Jost label variable (globals.css supplies a system-mono
        // fallback for ru/zh-hans, which don't load Jost) rather than
        // renaming that utility across ~15 files.
        mono: ["var(--font-label)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      // Tuned line-height/letter-spacing per step so the existing
      // text-{size} utilities read as a considered, luxury-hospitality
      // type scale rather than default browser spacing — large sizes get
      // tighter tracking and line-height for confident display headings,
      // body sizes get more generous line-height for readability (design
      // system §09 — restraint and consistency are the luxury signal).
      fontSize: {
        base: ["1rem", { lineHeight: "1.7" }],
        lg: ["1.125rem", { lineHeight: "1.7" }],
        xl: ["1.25rem", { lineHeight: "1.6", letterSpacing: "-0.005em" }],
        "2xl": ["1.5rem", { lineHeight: "1.35", letterSpacing: "-0.01em" }],
        "3xl": ["1.875rem", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        "4xl": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "6xl": ["3.75rem", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
      },
      borderRadius: {
        // Deliberately tighter than the shadcn default (0.5rem) — soft
        // rounded-lg-everywhere reads as generic SaaS, not editorial
        // hospitality (product vision §Design System).
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      letterSpacing: {
        wide: "0.06em",
        wider: "0.12em",
        // Overrides Tailwind's built-in 0.1em `tracking-widest` — every
        // usage sitewide is an uppercase eyebrow/label/nav-link (verified
        // 2026-08-03), so widening it here re-tunes every label at once to
        // the brief's 0.28–0.35em range instead of touching each file.
        widest: "0.32em",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
