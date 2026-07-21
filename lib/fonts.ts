import {
  Cormorant_Garamond,
  Manrope,
  Noto_Sans_SC,
  Noto_Serif_SC,
  PT_Sans,
  PT_Serif,
} from "next/font/google";
import type { AppLocale } from "@/i18n/routing";

// Design system §09 constraint: no single "universal" display serif has
// Latin + Cyrillic + Simplified Chinese coverage. Rather than force one
// font family across every script, each script gets its own vetted
// serif/sans pair, unified by role (not by literal font file) through
// shared CSS variable names — --font-serif and --font-sans.
//
// Crucially, every font below is declared at module scope (required by
// next/font's static analysis) but only ONE pair's `.variable` class is
// ever applied to <html> for a given request (see getLocaleFontVariables
// below). A browser only fetches a font whose CSS is actually matched by
// rendered text, so an /id visitor never pays the byte cost of the
// Simplified Chinese font files, and vice versa.

// Cormorant Garamond — a classical, high-contrast Garamond revival built
// for large display sizes. Replaces an earlier display serif whose
// idiosyncratic lowercase "f"/"J" terminals read as quirky rather than
// timeless at hero scale; Cormorant Garamond's editorial, boutique-hotel
// pedigree is the closer match for the Aman/Four Seasons register this
// brand is after (product vision — luxury hero refinement pass).
const cormorantSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manropeSans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// PT Serif / PT Sans — ParaType, designed for Cyrillic from the ground up
// rather than a Latin face with Cyrillic bolted on. Used for Russian.
const ptSerif = PT_Serif({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const ptSans = PT_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Noto Serif SC / Noto Sans SC — the standard, high-quality open-source
// pairing for Simplified Chinese, designed as siblings within the same
// Noto system so serif/sans weights stay visually consistent.
// Note: next/font only exposes latin/latin-ext/cyrillic/vietnamese as
// selectable subsets for the Noto *_SC families — the core Simplified
// Chinese glyphs aren't a separate subset, they're always included.
const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-serif",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const fontsByLocale: Record<AppLocale, { serif: string; sans: string }> = {
  en: { serif: cormorantSerif.variable, sans: manropeSans.variable },
  id: { serif: cormorantSerif.variable, sans: manropeSans.variable },
  ru: { serif: ptSerif.variable, sans: ptSans.variable },
  "zh-hans": { serif: notoSerifSC.variable, sans: notoSansSC.variable },
};

/** CSS variable classes for the font pair that matches this locale's script. */
export function getLocaleFontVariables(locale: AppLocale): string {
  const pair = fontsByLocale[locale];
  return `${pair.serif} ${pair.sans}`;
}
