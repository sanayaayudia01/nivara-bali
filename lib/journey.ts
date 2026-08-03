import { existsSync } from "node:fs";
import { join } from "node:path";

import { destinations, type DestinationSlug } from "@/content/destinations";
import type { ExperienceSlug } from "@/content/experiences";

/**
 * The six chapters of the homepage's cinematic scroll journey (product
 * vision — "Where We Can Take You" transforms into a continuous scroll-
 * driven story). Order matches the brief exactly: Ubud, Uluwatu, Nusa
 * Penida, Nusa Lembongan, Gili Islands, Custom Itinerary — not the same
 * order as content/experiences.ts, which is ordered for the Tours index
 * instead.
 *
 * Structural only, same rule as content/*.ts: translated copy (title,
 * poetic lines) lives in messages/*.json under `journey.chapters.<key>`.
 */
export type JourneyChapterKey =
  | "ubud"
  | "uluwatu"
  | "nusaPenida"
  | "nusaLembongan"
  | "giliIslands"
  | "customItinerary";

export interface JourneyChapterMeta {
  key: JourneyChapterKey;
  /** Which Tour/Experience this chapter books into — drives the WhatsApp
   * message and (for real destinations) the activity list. */
  experienceSlug: ExperienceSlug;
  backgroundImage: string | null;
  hasWater: boolean;
  /** Present only once `npm run character:generate` has actually produced
   * a file at public/images/journey/<slug>/character.jpg — the character
   * layer is simply absent until then, no placeholder. */
  characterImage: string | null;
}

const CHAPTER_ORDER: Array<{
  key: JourneyChapterKey;
  experienceSlug: ExperienceSlug;
  destinationSlug: DestinationSlug | null;
  imageSlug: string;
}> = [
  { key: "ubud", experienceSlug: "ubud", destinationSlug: "ubud", imageSlug: "ubud" },
  {
    key: "uluwatu",
    experienceSlug: "uluwatu-jimbaran",
    destinationSlug: "uluwatu",
    imageSlug: "uluwatu",
  },
  {
    key: "nusaPenida",
    experienceSlug: "nusa-penida",
    destinationSlug: "nusaPenida",
    imageSlug: "nusa-penida",
  },
  {
    key: "nusaLembongan",
    experienceSlug: "nusa-lembongan",
    destinationSlug: "nusaLembongan",
    imageSlug: "nusa-lembongan",
  },
  {
    key: "giliIslands",
    experienceSlug: "gili-islands",
    destinationSlug: "giliIslands",
    imageSlug: "gili-islands",
  },
  {
    key: "customItinerary",
    experienceSlug: "custom-itinerary",
    destinationSlug: null,
    imageSlug: "custom-itinerary",
  },
];

export function getJourneyChapters(): JourneyChapterMeta[] {
  return CHAPTER_ORDER.map(({ key, experienceSlug, destinationSlug, imageSlug }) => {
    const destination = destinationSlug
      ? destinations.find((d) => d.slug === destinationSlug)
      : undefined;
    const characterPath = join(
      process.cwd(),
      "public",
      "images",
      "journey",
      imageSlug,
      "character.jpg"
    );

    return {
      key,
      experienceSlug,
      backgroundImage: destination?.image ?? null,
      hasWater: destination?.hasWater ?? false,
      characterImage: existsSync(characterPath) ? `/images/journey/${imageSlug}/character.jpg` : null,
    };
  });
}
