// The single, global creative-direction configuration inherited by every
// shot in the manifest — this is what keeps all 63 images (and any added
// later) reading as one continuous editorial shoot by one photographer,
// rather than independent, unrelated generations. Do not vary this per
// shot; only the subject description in each prompts/**/*.md file changes.
//
// Each field below is deliberately named and editable independently — this
// is the project's creative brief as data, not just a paragraph of prose.
// buildCreativeDirectionBrief() is the only place that turns it into the
// text actually sent to the model, so tightening one dimension (say,
// lightingPhilosophy) never risks silently drifting any other dimension.
export const CREATIVE_DIRECTION = {
  photographicLanguage:
    "A single continuous editorial travel story — every frame reads as one chapter of the same assignment for the same publication, never a standalone stock photo.",

  cameraHeight:
    "Eye level, approximately 1.6 meters off the ground — the exact height of a person standing and looking naturally at the scene. Never a drone overhead shot, a crane angle, or a low worm's-eye angle.",

  focalLength:
    "A 35mm or 50mm prime-lens equivalent field of view — natural and undistorted, the way a person actually sees a scene. Never an ultra-wide, fisheye, or telephoto-compressed frame.",

  lightingPhilosophy:
    "Natural available light only: soft open shade, or low warm golden-hour side light. Light motivates and shapes the frame rather than decorating it — no flash, no artificial fill, no fabricated studio light sources.",

  colorGrading:
    "Warm, muted, and filmic. Rich but desaturated greens and teals, warm skin and stone tones, soft contrast with gentle film grain. Never crushed blacks, blown highlights, or oversaturated tropical-postcard color.",

  lensCharacteristics:
    "A fast prime lens shot around f/2.8-f/4: shallow-to-moderate depth of field with a soft, natural falloff and a gentle natural vignette. Never an artificial, computationally smoothed bokeh.",

  atmosphericPerspective:
    "Genuine tropical haze and distance softening in wider scenes — elements further from camera cool slightly and lose a touch of contrast, giving the frame real depth instead of uniform front-to-back sharpness.",

  compositionPrinciples:
    "Asymmetric, understated, editorial framing with generous negative space. The composition invites the eye to travel forward through the scene — never a centered, symmetrical, snapshot composition.",

  luxuryEditorialAesthetic:
    "The visual register of Aman Resorts, Four Seasons, Black Tomato, Condé Nast Traveller, and National Geographic Travel — considered and restrained, never a loud advertisement.",

  quietLuxuryMood:
    "Calm and unhurried. Luxury is implied entirely through space, light, and material — never through logos, staged opulence, or an obviously 'wealthy' visual cue.",

  naturalImperfections:
    "Genuine, unposed, candid-feeling moments — a stray hair, an uneven shadow, a slightly imperfect frame. The honest evidence of a real photograph, not a synthetic ideal.",

  realisticTextures:
    "Skin, stone, water, and foliage keep their real, tactile texture and micro-detail — never smoothed, waxy, plastic-looking, or artificially sharpened.",

  premiumQuality:
    "Photorealistic and technically flawless at the level of a published travel-magazine cover — indistinguishable from a real photograph shot by a working professional.",

  avoid: [
    "any CGI or 3D-render appearance",
    "plastic or overly smooth skin",
    "oversaturated or neon colors",
    "unrealistic HDR",
    "fantasy or artificial lighting",
    "perfect symmetry",
    "generic stock-photo posing",
    "artificial sharpening or over-crisp edges",
    "watermarks, text, or logos",
    "any visual sign of AI generation",
  ],
};

const ANCHOR_INSTRUCTION =
  "Match the exact camera characteristics, lens compression, lighting quality, film grain, and color grade of the attached reference photograph exactly, applying them to this new scene.";

/** Assembles the structured creative direction into the fluent prose brief
 * sent to the model — grouped logically (camera → light → color →
 * atmosphere → composition → aesthetic → texture → quality bar → avoid). */
export function buildCreativeDirectionBrief() {
  const cd = CREATIVE_DIRECTION;
  return [
    `${cd.photographicLanguage} Shot on a full-frame mirrorless camera. Camera height: ${cd.cameraHeight} Lens: ${cd.focalLength} ${cd.lensCharacteristics}`,
    `Light: ${cd.lightingPhilosophy}`,
    `Color: ${cd.colorGrading}`,
    `Atmosphere: ${cd.atmosphericPerspective}`,
    `Composition: ${cd.compositionPrinciples}`,
    `Aesthetic: ${cd.luxuryEditorialAesthetic} ${cd.quietLuxuryMood}`,
    `Texture and authenticity: ${cd.naturalImperfections} ${cd.realisticTextures}`,
    `Quality bar: ${cd.premiumQuality}`,
    `Strictly avoid: ${cd.avoid.join(", ")}.`,
  ].join("\n\n");
}

/** Composes the final prompt sent to the model for one shot. */
export function composePrompt(subject, { hasAnchor } = {}) {
  const parts = [buildCreativeDirectionBrief(), "", `Scene: ${subject.trim()}`];
  if (hasAnchor) {
    parts.push("", ANCHOR_INSTRUCTION);
  }
  return parts.join("\n");
}
