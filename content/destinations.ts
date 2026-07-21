/**
 * Structural destination data — slugs, ordering, and which Tour/Experience
 * page each belongs to. Translatable strings (name, tagline) live in the
 * message catalogs under `destinations.<slug>` (see messages/en.json), kept
 * out of this file so a new locale never requires touching code.
 *
 * These six are the hero's scroll-story waypoints (product vision, hero
 * spec) — not identical to the six Tour pages, since Uluwatu and Jimbaran
 * are one bookable Experience but two distinct places worth spotlighting.
 */

export type DestinationSlug =
  | "nusaPenida"
  | "ubud"
  | "uluwatu"
  | "jimbaran"
  | "nusaLembongan"
  | "giliIslands";

export interface Destination {
  slug: DestinationSlug;
  /** Which Tour/Experience content entry this destination links to (Phase 1b). */
  tourSlug: string;
  /** Path under /public/images — swap the file in place for real
   * commissioned photography later; no code change needed. */
  image: string;
  /** Whether the photo has open water prominent enough to warrant the
   * cinematic scene's water-shimmer layer (product ask — "where
   * appropriate", not on every destination: rice terraces aren't ocean). */
  hasWater: boolean;
  /**
   * Reserved for Phase 2: camera position/look-at target for the real-time
   * 3D hero (product vision §07). Intentionally absent until that content
   * type exists — added then, not guessed at now.
   */
  cameraWaypoint?: never;
}

export const destinations: Destination[] = [
  {
    slug: "nusaPenida",
    tourSlug: "nusa-penida",
    image: "/images/destinations/nusa-penida/Nusa Penida Hero.jpg",
    hasWater: true,
  },
  {
    slug: "ubud",
    tourSlug: "ubud",
    image: "/images/destinations/ubud/Ubud Hero.png",
    hasWater: false,
  },
  {
    slug: "uluwatu",
    tourSlug: "uluwatu-jimbaran",
    // One shared photo for the combined Uluwatu & Jimbaran experience —
    // the same file the "jimbaran" entry below points to.
    image: "/images/destinations/uluwatu-jimbaran/Uluwatu Jimbaran Hero.png",
    hasWater: true,
  },
  {
    slug: "jimbaran",
    tourSlug: "uluwatu-jimbaran",
    image: "/images/destinations/uluwatu-jimbaran/Uluwatu Jimbaran Hero.png",
    hasWater: true,
  },
  {
    slug: "nusaLembongan",
    tourSlug: "nusa-lembongan",
    image: "/images/destinations/nusa-lembongan/Nusa Lembongan Hero.jpg",
    hasWater: true,
  },
  {
    slug: "giliIslands",
    tourSlug: "gili-islands",
    image: "/images/destinations/gili-islands/Gili Island Hero.jpg",
    hasWater: true,
  },
];
