import { defineRouting } from "next-intl/routing";

// The four launch locales, decided together (product vision §18): all ship
// at once rather than English-first, so there is no "default, unprefixed"
// locale — every URL is explicit (/en, /id, /ru, /zh-hans). That keeps
// hreflang and per-locale analytics unambiguous from day one.
export const routing = defineRouting({
  locales: ["en", "id", "ru", "zh-hans"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type AppLocale = (typeof routing.locales)[number];
