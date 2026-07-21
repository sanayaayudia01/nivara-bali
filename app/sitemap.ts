import type { MetadataRoute } from "next";

import { activities } from "@/content/activities";
import { experiences } from "@/content/experiences";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";

interface PathEntry {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

// Every real, indexable route on the site, described once (locale-agnostic)
// — expandToLocales() below turns each of these into one sitemap entry per
// locale, cross-linked via hreflang alternates, so this list is the single
// place a new page needs to be added for it to show up in the sitemap.
const STATIC_PATHS: PathEntry[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/tours", changeFrequency: "weekly", priority: 0.9 },
  { path: "/private-driver", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
];

const EXPERIENCE_PATHS: PathEntry[] = experiences.map((experience) => ({
  path: `/tours/${experience.slug}`,
  changeFrequency: "monthly",
  priority: 0.8,
}));

const ACTIVITY_PATHS: PathEntry[] = activities.map((activity) => ({
  path: `/tours/${activity.destinationSlug}/${activity.slug}`,
  changeFrequency: "monthly",
  priority: 0.5,
}));

function expandToLocales(entry: PathEntry, lastModified: Date): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${entry.path}`])
  );

  return routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [...STATIC_PATHS, ...EXPERIENCE_PATHS, ...ACTIVITY_PATHS].flatMap((entry) =>
    expandToLocales(entry, lastModified)
  );
}
