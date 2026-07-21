// Single source of truth for every editorial photo the site needs. Each
// entry's outputPath must match a path already read by the app (see
// content/destinations.ts) — adding an entry here does NOT wire up a new
// image slot in the app, it only fills one that already exists.
//
// Photography is deliberately scoped to just these six homepage hero
// waypoints (design system — "premium editorial" revision): every other
// section (Tour hub pages, activities, journeys, Private Driver, About,
// Contact) is typography-led by design and reads its content with no
// `image` field at all — see content/activities.ts and content/journeys.ts.
//
// To add a new shot later: add one entry here + one matching promptFile.

const HERO = { aspectRatio: "16:9", imageSize: "2K", maxWidth: 2400 };

export const MANIFEST = [
  {
    id: "destinations/nusa-penida",
    outputPath: "public/images/destinations/nusa-penida/hero.jpg",
    promptFile: "prompts/destinations/nusa-penida.md",
    ...HERO,
  },
  {
    id: "destinations/ubud",
    outputPath: "public/images/destinations/ubud/hero.jpg",
    promptFile: "prompts/destinations/ubud.md",
    ...HERO,
  },
  {
    id: "destinations/uluwatu",
    outputPath: "public/images/destinations/uluwatu/hero.jpg",
    promptFile: "prompts/destinations/uluwatu.md",
    ...HERO,
  },
  {
    id: "destinations/jimbaran",
    outputPath: "public/images/destinations/jimbaran/hero.jpg",
    promptFile: "prompts/destinations/jimbaran.md",
    ...HERO,
  },
  {
    id: "destinations/nusa-lembongan",
    outputPath: "public/images/destinations/nusa-lembongan/hero.jpg",
    promptFile: "prompts/destinations/nusa-lembongan.md",
    ...HERO,
  },
  {
    id: "destinations/gili-islands",
    outputPath: "public/images/destinations/gili-islands/hero.jpg",
    promptFile: "prompts/destinations/gili-islands.md",
    ...HERO,
  },
];
