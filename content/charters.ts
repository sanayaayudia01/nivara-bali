/**
 * The three Private Driver charter tiers — shown both in the header's quick
 * Private Driver dropdown and as the primary content on /private-driver.
 * Translated copy lives in messages/*.json under `privateDriver.charters.<slug>`.
 */

export type CharterSlug = "8-hours-charter" | "full-day-charter" | "custom-multi-day-charter";

export interface Charter {
  slug: CharterSlug;
  order: number;
}

export const charters: Charter[] = [
  { slug: "8-hours-charter", order: 1 },
  { slug: "full-day-charter", order: 2 },
  { slug: "custom-multi-day-charter", order: 3 },
];
