import type { DestinationSlug } from "@/content/destinations";

/**
 * The six bookable Tour/Experience pages (product vision §02) — a distinct
 * content type from the hero's destination waypoints in destinations.ts,
 * even though five of them map onto one. "Custom Itinerary" has no fixed
 * place, which is exactly why it can't live in destinations.ts.
 *
 * Strictly structural, same rule as destinations.ts: translated copy
 * (title, description, highlights…) lives in messages/*.json under
 * `experiences.<slug>`, never here. And per §08's layering rule, nothing
 * in this file — or anywhere above the (nonexistent, Phase 2+) vendor
 * layer — ever names a partner. There is no field here for one.
 */

export type ExperienceSlug =
  | "nusa-penida"
  | "ubud"
  | "uluwatu-jimbaran"
  | "nusa-lembongan"
  | "gili-islands"
  | "custom-itinerary";

export interface Experience {
  slug: ExperienceSlug;
  /** Hero destination waypoint(s) this experience corresponds to — empty for itinerary-style experiences with no single fixed place. */
  destinationSlugs: DestinationSlug[];
  /** Display order on the Tours index. */
  order: number;
}

export const experiences: Experience[] = [
  { slug: "nusa-penida", destinationSlugs: ["nusaPenida"], order: 1 },
  { slug: "ubud", destinationSlugs: ["ubud"], order: 2 },
  { slug: "uluwatu-jimbaran", destinationSlugs: ["uluwatu", "jimbaran"], order: 3 },
  { slug: "nusa-lembongan", destinationSlugs: ["nusaLembongan"], order: 4 },
  { slug: "gili-islands", destinationSlugs: ["giliIslands"], order: 5 },
  { slug: "custom-itinerary", destinationSlugs: [], order: 6 },
];
