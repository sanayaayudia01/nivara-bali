/**
 * The seven journey archetypes on the Custom Itinerary page — a distinct
 * content type from Activities: these are trip shapes, not places, which is
 * exactly why Custom Itinerary renders as a concierge planning page rather
 * than a normal destination hub. Translated copy lives in
 * messages/*.json under `journeys.<slug>`, never here.
 */

export type JourneySlug =
  | "honeymoon"
  | "couple-escape"
  | "family-holiday"
  | "friends-getaway"
  | "solo-adventure"
  | "wellness-retreat"
  | "luxury-escape";

export interface Journey {
  slug: JourneySlug;
  order: number;
}

export const journeys: Journey[] = [
  { slug: "honeymoon", order: 1 },
  { slug: "couple-escape", order: 2 },
  { slug: "family-holiday", order: 3 },
  { slug: "friends-getaway", order: 4 },
  { slug: "solo-adventure", order: 5 },
  { slug: "wellness-retreat", order: 6 },
  { slug: "luxury-escape", order: 7 },
];
