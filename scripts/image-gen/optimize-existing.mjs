#!/usr/bin/env node
// For the manual/hand-generated workflow: re-encodes whatever file is
// already sitting at each manifest output path (any format — PNG, JPG,
// WebP, whatever Google AI Studio's web UI exported) into the same
// optimized progressive mozjpeg every automated generation produces, in
// place, at the exact same path. Doesn't call any API — safe to run anytime
// after you've manually placed downloaded images.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { MANIFEST } from "./manifest.mjs";
import { optimizeToJpeg } from "./lib/optimize.mjs";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(SCRIPT_DIR, "..", "..");

function parseArgs(argv) {
  const args = { only: null };
  for (const raw of argv) {
    if (raw.startsWith("--only=")) args.only = raw.slice("--only=".length).split(",").map((s) => s.trim());
  }
  return args;
}

function matchesOnly(entry, only) {
  if (!only) return true;
  return only.some((filter) => entry.id === filter || entry.id.startsWith(filter));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const entries = MANIFEST.filter((entry) => matchesOnly(entry, args.only));

  let optimized = 0;
  let missing = 0;
  const failed = [];

  for (const entry of entries) {
    const abs = join(ROOT_DIR, entry.outputPath);
    if (!existsSync(abs)) {
      missing++;
      continue;
    }
    try {
      const raw = readFileSync(abs);
      const result = await optimizeToJpeg(raw, { maxWidth: entry.maxWidth });
      writeFileSync(abs, result);
      console.log(`optimized: ${entry.id} (${(raw.length / 1024).toFixed(0)}KB -> ${(result.length / 1024).toFixed(0)}KB)`);
      optimized++;
    } catch (error) {
      console.error(`  FAILED: ${entry.id}: ${error.message}`);
      failed.push(entry.id);
    }
  }

  console.log(`\nOptimized: ${optimized}  Not placed yet: ${missing}  Failed: ${failed.length}`);
  if (failed.length > 0) {
    console.log(`Failed ids: ${failed.join(", ")}`);
    process.exitCode = 1;
  }
}

main();
