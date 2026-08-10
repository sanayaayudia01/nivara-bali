import {
  Cormorant_Garamond,
  EB_Garamond,
  Jost,
  Noto_Sans_SC,
  Noto_Serif_SC,
  PT_Sans,
  PT_Serif,
} from "next/font/google";
import type { AppLocale } from "@/i18n/routing";

// Design system §09 constraint: no single "universal" display serif (or,
// as of the 2026-08-03 Garamond/Jost pass, label face) has Latin + Cyrillic
// + Simplified Chinese coverage. Rather than force one font family across
// every script, each script gets its own vetted serif/sans/label set,
// unified by role (not by literal font file) through shared CSS variable
// names — --font-serif, --font-sans, and --font-label.
//
// Crucially, every font below is declared at module scope (required by
// next/font's static analysis) but only ONE pair's `.variable` class is
// ever applied to <html> for a given request (see getLocaleFontVariables
// below). A browser only fetches a font whose CSS is actually matched by
// rendered text, so an /id visitor never pays the byte cost of the
// Simplified Chinese font files, and vice versa.

// Cormorant Garamond — the display/heading serif (product ask, 2026-08-03
// palette-and-type pass): a classical Garamond revival whose italic reads
// as genuinely hand-set rather than obliqued roman, replacing Instrument
// Serif for h1–h3. Ships real 400/500 weights (no synthesized bold needed
// the way Instrument Serif's 400-only face required the html[lang="en"]
// override below), so that override now only applies to id.
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  // False on every font in this module: getLocaleFontVariables only ever
  // applies ONE locale's font trio to <html>, but next/font still preloads
  // every font declared at this module's top level regardless of which
  // locale actually renders it (confirmed 2026-08-11 — an /en page load was
  // fetching all 18 files across en/id/ru/zh-hans, including Cyrillic PT
  // Serif/Sans a Latin-only visitor never uses). display:"swap" already
  // keeps text visible in the fallback font with no render-blocking wait,
  // so turning preload off costs nothing but the redundant fetches.
  preload: false,
});

// EB Garamond — body copy. Swaps the sans-serif Manrope for a serif body
// face so paragraphs read as one classical type family with the Cormorant
// Garamond headings above them, rather than a serif/sans mix.
//
// Only 400 (body default) and 600 (Button's font-semibold, the sole other
// weight actually applied against font-sans anywhere in the codebase) are
// loaded. 500 and italic were never used — every italic in the codebase is
// on a font-serif heading (see HeroExperience/page.tsx's <em> accents,
// about/page.tsx's blockquote), never on body copy — so shipping them was
// pure dead weight.
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

// Jost — the uppercase label/eyebrow/nav treatment (bound to Tailwind's
// `font-mono` key in tailwind.config.ts, since every eyebrow/label in the
// codebase already uses that utility — see globals.css for the rationale).
// A geometric grotesque, deliberately NOT part of the Garamond family: the
// contrast between wide-tracked geometric labels and classical serif
// headings/body is the point.
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-label",
  display: "swap",
  preload: false,
});

// PT Serif / PT Sans — ParaType, designed for Cyrillic from the ground up
// rather than a Latin face with Cyrillic bolted on. Used for Russian.
const ptSerif = PT_Serif({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

const ptSans = PT_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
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
  preload: false,
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

// Jost has no Cyrillic or Simplified Chinese coverage, so `label` is only
// populated for the Latin locales — ru/zh-hans simply don't apply a
// `.variable` class for it, leaving globals.css's `:root { --font-label }`
// fallback (the previous system-mono label look) in place for those two.
const fontsByLocale: Record<AppLocale, { serif: string; sans: string; label: string }> = {
  en: { serif: cormorantGaramond.variable, sans: ebGaramond.variable, label: jost.variable },
  id: { serif: cormorantGaramond.variable, sans: ebGaramond.variable, label: jost.variable },
  ru: { serif: ptSerif.variable, sans: ptSans.variable, label: "" },
  "zh-hans": { serif: notoSerifSC.variable, sans: notoSansSC.variable, label: "" },
};

/** CSS variable classes for the font trio that matches this locale's script. */
export function getLocaleFontVariables(locale: AppLocale): string {
  const pair = fontsByLocale[locale];
  return [pair.serif, pair.sans, pair.label].filter(Boolean).join(" ");
}
