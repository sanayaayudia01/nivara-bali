import type { AppLocale } from "@/i18n/routing";

/**
 * The single source of truth for the site's canonical production domain —
 * every canonical URL, hreflang alternate, sitemap entry, robots.txt
 * sitemap reference, and Open Graph URL is built from this, so there is
 * exactly one place to update if the domain ever changes.
 */
export const SITE_URL = "https://nivarabali.com";
export const SITE_NAME = "Nivara Bali";

/** Open Graph's `og:locale` wants underscore-joined language_TERRITORY
 * tags (en_US), not our routing locale codes (en) — this is the mapping
 * between the two. */
export const OG_LOCALE: Record<AppLocale, string> = {
  en: "en_US",
  id: "id_ID",
  ru: "ru_RU",
  "zh-hans": "zh_CN",
};

/** Builds an absolute canonical/OG URL for a given locale + path (path
 * must start with "/" or be empty for the homepage). */
export function absoluteUrl(locale: string, path = ""): string {
  return `${SITE_URL}/${locale}${path}`;
}
