#!/usr/bin/env node
// Editorial image-generation CLI. See scripts/image-gen/README.md for usage.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { MANIFEST } from "./manifest.mjs";
import { composePrompt } from "./creative-direction.mjs";
import { generateImage } from "./lib/gemini-client.mjs";
import { optimizeToJpeg } from "./lib/optimize.mjs";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(SCRIPT_DIR, "..", "..");
const ANCHOR_PATH = join(SCRIPT_DIR, "style-anchor.jpg");
const SKIP_MIN_BYTES = 15 * 1024; // below this, a file is treated as a blank placeholder, not a real photo

// .env.local is a Next.js convention, not something plain `node` reads on
// its own — load it explicitly so GEMINI_API_KEY etc. are available here.
try {
  process.loadEnvFile(join(ROOT_DIR, ".env.local"));
} catch {
  // Fine if the file is missing; env vars may already be set another way.
}

function parseArgs(argv) {
  const args = { only: null, dryRun: false, list: false, force: false, anchor: null };
  for (const raw of argv) {
    if (raw === "--dry-run") args.dryRun = true;
    else if (raw === "--list") args.list = true;
    else if (raw === "--force") args.force = true;
    else if (raw.startsWith("--only=")) args.only = raw.slice("--only=".length).split(",").map((s) => s.trim());
    else if (raw.startsWith("--anchor=")) args.anchor = raw.slice("--anchor=".length).trim();
  }
  return args;
}

function matchesOnly(entry, only) {
  if (!only) return true;
  return only.some((filter) => entry.id === filter || entry.id.startsWith(filter));
}

function shouldSkip(entry, force) {
  if (force) return false;
  const abs = join(ROOT_DIR, entry.outputPath);
  if (!existsSync(abs)) return false;
  return statSync(abs).size > SKIP_MIN_BYTES;
}

function loadPrompt(entry) {
  const abs = join(SCRIPT_DIR, entry.promptFile);
  const subject = readFileSync(abs, "utf8");
  return subject;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const entries = MANIFEST.filter((entry) => matchesOnly(entry, args.only));

  if (args.list) {
    for (const entry of entries) {
      console.log(`${entry.id.padEnd(45)} -> ${entry.outputPath}`);
    }
    console.log(`\n${entries.length} shot(s) listed (of ${MANIFEST.length} total in manifest).`);
    return;
  }

  let hasAnchor = existsSync(ANCHOR_PATH);
  let anchorImagePart = hasAnchor
    ? { inlineData: { mimeType: "image/jpeg", data: readFileSync(ANCHOR_PATH).toString("base64") } }
    : null;

  if (args.dryRun) {
    for (const entry of entries) {
      const subject = loadPrompt(entry);
      const prompt = composePrompt(subject, { hasAnchor });
      console.log(`\n=== ${entry.id} ===`);
      console.log(`output: ${entry.outputPath}`);
      console.log(`aspectRatio: ${entry.aspectRatio}  imageSize: ${entry.imageSize}  maxWidth: ${entry.maxWidth}`);
      console.log(`anchor: ${hasAnchor ? "yes" : "no (first real generation will set one)"}`);
      console.log(`--- prompt ---\n${prompt}`);
    }
    console.log(`\n${entries.length} shot(s) previewed (of ${MANIFEST.length} total in manifest). No API calls made.`);
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    console.error(
      "GEMINI_API_KEY is not set. Paste your Google AI Studio key into .env.local, then rerun.\nSee scripts/image-gen/README.md."
    );
    process.exitCode = 1;
    return;
  }

  const forcedAnchorId = args.anchor;
  let generated = 0;
  let skipped = 0;
  const failed = [];

  for (const entry of entries) {
    if (shouldSkip(entry, args.force) && forcedAnchorId !== entry.id) {
      console.log(`skipped (exists): ${entry.id}`);
      skipped++;
      continue;
    }

    const subject = loadPrompt(entry);
    const prompt = composePrompt(subject, { hasAnchor });

    try {
      console.log(`generating: ${entry.id} ...`);
      const { buffer, mimeType, modelUsed } = await generateImage({
        prompt,
        anchorImagePart,
        aspectRatio: entry.aspectRatio,
        imageSize: entry.imageSize,
      });

      const optimized = await optimizeToJpeg(buffer, { maxWidth: entry.maxWidth });

      const outAbs = join(ROOT_DIR, entry.outputPath);
      mkdirSync(dirname(outAbs), { recursive: true });
      writeFileSync(outAbs, optimized);

      // Establish (or explicitly force) the style anchor so every
      // subsequent generation in this run — and future runs — stays
      // visually consistent with this one.
      if (!hasAnchor || forcedAnchorId === entry.id) {
        writeFileSync(ANCHOR_PATH, optimized);
        anchorImagePart = { inlineData: { mimeType: "image/jpeg", data: optimized.toString("base64") } };
        hasAnchor = true;
        console.log(`  (set as style anchor)`);
      }

      console.log(`  done via ${modelUsed}, source ${mimeType} -> ${entry.outputPath}`);
      generated++;
    } catch (error) {
      console.error(`  FAILED: ${entry.id}: ${error.message}`);
      failed.push(entry.id);
    }
  }

  console.log(`\nGenerated: ${generated}  Skipped: ${skipped}  Failed: ${failed.length}`);
  if (failed.length > 0) {
    console.log(`Failed ids: ${failed.join(", ")}`);
    console.log(`Retry just these with: npm run images:generate -- --only=${failed.join(",")}`);
    process.exitCode = 1;
  }
}

main();
