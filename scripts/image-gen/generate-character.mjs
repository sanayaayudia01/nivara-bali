#!/usr/bin/env node
// Generates the recurring "soul of Bali" character for the homepage's
// cinematic scroll journey — one reference portrait, then one chapter still
// per destination, each sent the reference photo so the model matches the
// same woman's face/build across every shot. See character-brief.mjs for
// the identity description and README.md's "Adding a new shot later"
// section for the equivalent landscape-photo workflow this mirrors.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  CHAPTER_PROMPTS,
  CHARACTER_IDENTITY_ANCHOR_INSTRUCTION,
  REFERENCE_PROMPT,
} from "./character-brief.mjs";
import { buildCreativeDirectionBrief } from "./creative-direction.mjs";
import { generateImage } from "./lib/gemini-client.mjs";
import { optimizeToJpeg } from "./lib/optimize.mjs";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(SCRIPT_DIR, "..", "..");
const CHARACTER_ANCHOR_PATH = join(SCRIPT_DIR, "character-anchor.jpg");
const SKIP_MIN_BYTES = 15 * 1024;

try {
  process.loadEnvFile(join(ROOT_DIR, ".env.local"));
} catch {
  // Fine if missing; env vars may already be set another way.
}

const CHAPTER_SHOTS = Object.keys(CHAPTER_PROMPTS).map((slug) => ({
  id: `character/${slug}`,
  outputPath: `public/images/journey/${slug}/character.jpg`,
  slug,
}));

function parseArgs(argv) {
  const args = { only: null, dryRun: false, list: false, force: false };
  for (const raw of argv) {
    if (raw === "--dry-run") args.dryRun = true;
    else if (raw === "--list") args.list = true;
    else if (raw === "--force") args.force = true;
    else if (raw.startsWith("--only=")) args.only = raw.slice("--only=".length).split(",").map((s) => s.trim());
  }
  return args;
}

function shouldSkip(absPath, force) {
  if (force) return false;
  if (!existsSync(absPath)) return false;
  return statSync(absPath).size > SKIP_MIN_BYTES;
}

function composeCharacterPrompt(subject, { anchored }) {
  const parts = [buildCreativeDirectionBrief(), "", `Scene: ${subject.trim()}`];
  if (anchored) parts.push("", CHARACTER_IDENTITY_ANCHOR_INSTRUCTION);
  return parts.join("\n");
}

async function writeImage(buffer, mimeType, outAbs, maxWidth) {
  const optimized = await optimizeToJpeg(buffer, { maxWidth });
  mkdirSync(dirname(outAbs), { recursive: true });
  writeFileSync(outAbs, optimized);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const chapters = args.only
    ? CHAPTER_SHOTS.filter((s) => args.only.some((f) => s.id === f || s.slug === f))
    : CHAPTER_SHOTS;

  if (args.list) {
    console.log(`reference -> scripts/image-gen/character-anchor.jpg`);
    for (const shot of chapters) console.log(`${shot.id.padEnd(30)} -> ${shot.outputPath}`);
    return;
  }

  if (args.dryRun) {
    console.log(`=== reference portrait ===\n${composeCharacterPrompt(REFERENCE_PROMPT, { anchored: false })}`);
    for (const shot of chapters) {
      console.log(`\n=== ${shot.id} ===`);
      console.log(composeCharacterPrompt(CHAPTER_PROMPTS[shot.slug], { anchored: true }));
    }
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set. Paste your Google AI Studio key into .env.local, then rerun.");
    process.exitCode = 1;
    return;
  }

  // 1. Reference portrait — the identity lock for every chapter shot below.
  if (!shouldSkip(CHARACTER_ANCHOR_PATH, args.force)) {
    console.log("generating: reference portrait ...");
    const { buffer, mimeType } = await generateImage({
      prompt: composeCharacterPrompt(REFERENCE_PROMPT, { anchored: false }),
      anchorImagePart: null,
      aspectRatio: "3:4",
      imageSize: "2K",
    });
    const optimized = await optimizeToJpeg(buffer, { maxWidth: 1600 });
    writeFileSync(CHARACTER_ANCHOR_PATH, optimized);
    console.log(`saved: ${CHARACTER_ANCHOR_PATH}`);
  } else {
    console.log("skipped (exists): reference portrait");
  }

  const referenceImagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: readFileSync(CHARACTER_ANCHOR_PATH).toString("base64"),
    },
  };

  // 2. One anchored still per chapter.
  let generated = 0;
  let skipped = 0;
  const failed = [];

  for (const shot of chapters) {
    const outAbs = join(ROOT_DIR, shot.outputPath);
    if (shouldSkip(outAbs, args.force)) {
      console.log(`skipped (exists): ${shot.id}`);
      skipped++;
      continue;
    }

    try {
      console.log(`generating: ${shot.id} ...`);
      const { buffer } = await generateImage({
        prompt: composeCharacterPrompt(CHAPTER_PROMPTS[shot.slug], { anchored: true }),
        anchorImagePart: referenceImagePart,
        aspectRatio: "3:4",
        imageSize: "2K",
      });
      await writeImage(buffer, "image/jpeg", outAbs, 1600);
      console.log(`saved: ${shot.outputPath}`);
      generated++;
    } catch (error) {
      console.error(`failed: ${shot.id} — ${error?.message || error}`);
      failed.push(shot.id);
    }
  }

  console.log(`\nDone. ${generated} generated, ${skipped} skipped, ${failed.length} failed.`);
  if (failed.length) {
    console.log(`Failed: ${failed.join(", ")}`);
    process.exitCode = 1;
  }
}

main();
