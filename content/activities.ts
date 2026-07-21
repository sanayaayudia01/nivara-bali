import type { ExperienceSlug } from "@/content/experiences";

/**
 * The curated experiences shown inside each destination hub (product vision
 * extension — destination pages open a categorized collection of activities
 * rather than a single flat page). Structural only, same rule as
 * destinations.ts/experiences.ts: translated copy lives in messages/*.json
 * under `activities.<destinationSlug>.<slug>`, never here.
 *
 * `category` is a shared, translated label (messages `categories.*`) reused
 * across destinations where the label is identical (e.g. "Nature" appears
 * for Ubud, Nusa Penida, and Nusa Lembongan) — kept here as a compact key
 * rather than duplicating the English label as data.
 */

export type CategoryKey =
  | "adventure"
  | "nature"
  | "sunriseTrek"
  | "wildlife"
  | "culture"
  | "wellness"
  | "coffeeLocalFlavours"
  | "oceanAdventures"
  | "islandTours"
  | "ocean"
  | "explore"
  | "waterActivities"
  | "islandExperiences"
  | "sunsetExperiences"
  | "uniqueExperiences"
  | "beaches"
  | "dining"
  | "landmarks";

export interface Activity {
  slug: string;
  /** Which destination hub (Tour/Experience page) this activity belongs to. */
  destinationSlug: ExperienceSlug;
  category: CategoryKey;
  /** Display order within its destination — also fixes category grouping
   * order, since categories are grouped by first appearance. */
  order: number;
}

export const activities: Activity[] = [
  // Ubud
  { slug: "atv-ride", destinationSlug: "ubud", category: "adventure", order: 1 },
  { slug: "white-water-rafting", destinationSlug: "ubud", category: "adventure", order: 2 },
  { slug: "tegalalang-rice-terrace", destinationSlug: "ubud", category: "nature", order: 3 },
  { slug: "tegenungan-waterfall", destinationSlug: "ubud", category: "nature", order: 4 },
  { slug: "tibumana-waterfall", destinationSlug: "ubud", category: "nature", order: 5 },
  { slug: "mount-batur-sunrise-hiking", destinationSlug: "ubud", category: "sunriseTrek", order: 6 },
  { slug: "sacred-monkey-forest", destinationSlug: "ubud", category: "wildlife", order: 7 },
  { slug: "ethical-elephant-experience", destinationSlug: "ubud", category: "wildlife", order: 8 },
  { slug: "tirta-empul-temple", destinationSlug: "ubud", category: "culture", order: 9 },
  { slug: "ubud-palace", destinationSlug: "ubud", category: "culture", order: 10 },
  { slug: "luxury-spa", destinationSlug: "ubud", category: "wellness", order: 11 },
  { slug: "yoga-experience", destinationSlug: "ubud", category: "wellness", order: 12 },
  { slug: "coffee-plantation", destinationSlug: "ubud", category: "coffeeLocalFlavours", order: 13 },
  { slug: "luwak-coffee-tasting", destinationSlug: "ubud", category: "coffeeLocalFlavours", order: 14 },

  // Nusa Penida
  { slug: "kelingking-beach", destinationSlug: "nusa-penida", category: "nature", order: 1 },
  { slug: "diamond-beach", destinationSlug: "nusa-penida", category: "nature", order: 2 },
  { slug: "atuh-beach", destinationSlug: "nusa-penida", category: "nature", order: 3 },
  { slug: "broken-beach", destinationSlug: "nusa-penida", category: "nature", order: 4 },
  { slug: "angels-billabong", destinationSlug: "nusa-penida", category: "nature", order: 5 },
  { slug: "manta-ray-snorkeling", destinationSlug: "nusa-penida", category: "oceanAdventures", order: 6 },
  { slug: "crystal-bay-snorkeling", destinationSlug: "nusa-penida", category: "oceanAdventures", order: 7 },
  { slug: "scuba-diving", destinationSlug: "nusa-penida", category: "oceanAdventures", order: 8 },
  { slug: "west-penida-tour", destinationSlug: "nusa-penida", category: "islandTours", order: 9 },
  { slug: "east-penida-tour", destinationSlug: "nusa-penida", category: "islandTours", order: 10 },
  { slug: "private-island-tour", destinationSlug: "nusa-penida", category: "islandTours", order: 11 },

  // Nusa Lembongan
  { slug: "snorkeling", destinationSlug: "nusa-lembongan", category: "ocean", order: 1 },
  { slug: "scuba-diving", destinationSlug: "nusa-lembongan", category: "ocean", order: 2 },
  { slug: "devils-tear", destinationSlug: "nusa-lembongan", category: "nature", order: 3 },
  { slug: "dream-beach", destinationSlug: "nusa-lembongan", category: "nature", order: 4 },
  { slug: "mangrove-tour", destinationSlug: "nusa-lembongan", category: "explore", order: 5 },
  { slug: "yellow-bridge", destinationSlug: "nusa-lembongan", category: "explore", order: 6 },
  { slug: "kayaking", destinationSlug: "nusa-lembongan", category: "waterActivities", order: 7 },
  { slug: "stand-up-paddleboarding", destinationSlug: "nusa-lembongan", category: "waterActivities", order: 8 },

  // Gili Islands
  { slug: "turtle-snorkeling", destinationSlug: "gili-islands", category: "oceanAdventures", order: 1 },
  { slug: "scuba-diving", destinationSlug: "gili-islands", category: "oceanAdventures", order: 2 },
  { slug: "bicycle-tour", destinationSlug: "gili-islands", category: "islandExperiences", order: 3 },
  { slug: "island-hopping", destinationSlug: "gili-islands", category: "islandExperiences", order: 4 },
  { slug: "sunset-cruise", destinationSlug: "gili-islands", category: "sunsetExperiences", order: 5 },
  { slug: "beach-clubs", destinationSlug: "gili-islands", category: "sunsetExperiences", order: 6 },
  { slug: "horseback-riding-beach", destinationSlug: "gili-islands", category: "uniqueExperiences", order: 7 },

  // Uluwatu & Jimbaran
  { slug: "uluwatu-temple", destinationSlug: "uluwatu-jimbaran", category: "culture", order: 1 },
  { slug: "kecak-fire-dance", destinationSlug: "uluwatu-jimbaran", category: "culture", order: 2 },
  { slug: "melasti-beach", destinationSlug: "uluwatu-jimbaran", category: "beaches", order: 3 },
  { slug: "padang-padang-beach", destinationSlug: "uluwatu-jimbaran", category: "beaches", order: 4 },
  { slug: "bingin-beach", destinationSlug: "uluwatu-jimbaran", category: "beaches", order: 5 },
  { slug: "jimbaran-seafood-dinner", destinationSlug: "uluwatu-jimbaran", category: "dining", order: 6 },
  { slug: "cliffside-dining-experience", destinationSlug: "uluwatu-jimbaran", category: "dining", order: 7 },
  { slug: "garuda-wisnu-kencana", destinationSlug: "uluwatu-jimbaran", category: "landmarks", order: 8 },
  { slug: "surf-lessons", destinationSlug: "uluwatu-jimbaran", category: "adventure", order: 9 },
];
