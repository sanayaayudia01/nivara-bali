# Editorial image generation

Generates Nivara's photography via the Gemini API, optimizes it, and drops
each file exactly where the app already expects it. No code changes are
needed when this runs — every output path matches a path already read by
content/destinations.ts.

Photography is deliberately scoped to just the six full-screen homepage hero
destinations (Ubud, Uluwatu, Jimbaran, Nusa Penida, Nusa Lembongan, Gili
Islands) — a "premium editorial" design decision, not a temporary gap.
Everywhere else on the site (Tour hub pages, activities, journeys, Private
Driver, About, Contact) is typography-led by design, with no `image` field
in its content at all — see content/activities.ts and content/journeys.ts.

## Setup

Paste your Google AI Studio API key into `.env.local`:

```
GEMINI_API_KEY=your-key-here
```

## Commands

- `npm run images:list` — print every shot the manifest knows about (no API calls, no key needed).
- `npm run images:dry-run` — print the exact composed prompt for each shot (no API calls, no key needed).
- `npm run images:generate` — generate everything missing (skips any output file already present and larger than 15KB, so it won't clobber a real photo you've placed by hand).
- `npm run images:generate -- --only=destinations/ubud` — generate just one shot, or a comma-separated list of exact ids.
- `npm run images:generate -- --force` — regenerate even files that already exist.
- `npm run images:generate -- --anchor=destinations/ubud` — (re)designate this shot's result as the style anchor used for consistency, regardless of run order.

## How consistency works

Two layers, both automatic, neither optional per-shot:

1. **Global creative direction** (`creative-direction.mjs`) — a structured
   config, not a paragraph you'd have to remember to copy: photographic
   language, camera height, focal length, lighting philosophy, color
   grading, lens characteristics, atmospheric perspective, composition
   principles, luxury editorial aesthetic, quiet luxury mood, natural
   imperfections, realistic textures, and premium quality bar, plus a strict
   avoid-list. `composePrompt()` prepends this to every single shot's
   subject line — there is no code path that generates an image without it.
   Tune one dimension (e.g. `lightingPhilosophy`) in one place and every
   future generation inherits the change.
2. **Style-anchor image** — the first image generated in a run is saved to
   `style-anchor.jpg` in this folder. Every generation after that — in the
   same run or a later one — sends that photo alongside the new prompt, with
   an instruction to match its camera, lighting, grain, and color grade
   exactly. To reset the visual direction, delete `style-anchor.jpg` and
   regenerate your preferred shot first (or pass `--anchor=<id>` to force a
   specific one).

Together these mean every one of the 6 images — and any shot added later —
is anchored to the same brief and, after the first shot, the same reference
photo, so the site reads as one continuous shoot rather than independent
generations.

## Adding a new shot later

1. Add one entry to `manifest.mjs` (id, outputPath, promptFile, aspectRatio, imageSize, maxWidth).
2. Add the matching prompt file under `prompts/` — a short, specific scene description; the global creative direction in `creative-direction.mjs` is composed in automatically.
3. Run `npm run images:generate -- --only=<the new id>`.

## Notes

- Output is always optimized JPEG (mozjpeg, resized, metadata stripped) — Next.js's built-in image optimizer already re-serves WebP/AVIF to browsers on the fly, so no separate WebP step is needed here.
- Model IDs (`gemini-3-pro-image` / `gemini-3.1-flash-image`, overridable via `GEMINI_IMAGE_MODEL` / `GEMINI_IMAGE_MODEL_FALLBACK`) are current as of this writing — if generation starts failing with a "model not found" style error, check https://ai.google.dev/gemini-api/docs/image-generation for renamed/updated model ids.
