// Identity description for the recurring character in the homepage's
// cinematic scroll journey — the "soul of Bali" figure the visitor follows
// from chapter to chapter (product vision — see components/journey/). Kept
// separate from the destination-photography pipeline in creative-direction.mjs
// / manifest.mjs, which it deliberately does not touch.
//
// Consistency here works the same two-layer way as the landscape pipeline
// (see scripts/image-gen/README.md) plus a third layer specific to a
// recurring person: every prompt repeats the same written identity
// description below, AND (after the first generation) every subsequent shot
// sends that first portrait back to the model as a reference with an
// explicit "same woman" instruction — see generate-character.mjs.

export const CHARACTER_IDENTITY =
  "A Balinese woman in her late twenties. Natural warm brown skin with a " +
  "healthy, sun-touched glow. Dark, gentle eyes and soft natural brows. " +
  "Long black hair worn naturally, sometimes loosely gathered. A calm, " +
  "unguarded expression — she is not posing, not performing for the " +
  "camera, and rarely looks directly into the lens. Natural build, no " +
  "visible makeup beyond healthy skin, authentic Indonesian/Balinese " +
  "facial features. She reads as a real local woman quietly moving " +
  "through her own island, not a model or influencer.";

export const CHARACTER_IDENTITY_ANCHOR_INSTRUCTION =
  "The attached reference photograph shows the exact same woman who must " +
  "appear in this new scene — match her face, eyes, skin tone, hair, and " +
  "build precisely, as if this were the same person photographed on a " +
  "different day. Only her setting, pose, light, and wardrobe change.";

export const REFERENCE_PROMPT =
  `${CHARACTER_IDENTITY}\n\nScene: a quiet, natural three-quarter portrait, ` +
  "standing in open shade near a stone temple wall softened by moss, " +
  "wearing simple earth-toned traditional Balinese dress. She looks off " +
  "past the edge of the frame, mid-thought, as if someone just called her " +
  "name and she hasn't quite turned yet. Generous negative space to one " +
  "side of the frame.";

/** One still per journey chapter — the wardrobe brief for each destination
 * (product vision — wardrobe evolves naturally per chapter, never a costume
 * change that breaks the palette). No entry for Custom Itinerary: that
 * chapter is deliberately typography-led, no character or photo. */
export const CHAPTER_PROMPTS = {
  ubud: `${CHARACTER_IDENTITY}\n\nScene: standing at the edge of an emerald ` +
    "rice terrace at first light, thin mist still low in the paddies. " +
    "Earth-toned traditional styling — a simple woven wrap in tan and " +
    "moss tones. One hand reaching to gently touch a rice stalk beside " +
    "the path. Positioned off-center, generous negative space around her, " +
    "soft golden morning side light.",

  uluwatu: `${CHARACTER_IDENTITY}\n\nScene: standing at a clifftop near ` +
    "Uluwatu's sea temple at golden hour, an elegant flowing resort dress " +
    "in warm bone and tan tones moving gently in the sea breeze. She has " +
    "paused to look out at the ocean and the sky beginning to turn " +
    "amber, back partially to camera. Dramatic warm side light, generous " +
    "negative space toward the horizon.",

  "nusa-penida": `${CHARACTER_IDENTITY}\n\nScene: standing barefoot on a ` +
    "dramatic clifftop above turquoise water, a flowing luxury tropical " +
    "linen dress in bone and tan catching the wind. She is quietly " +
    "observing the view below, sandals held loosely in one hand. Bright " +
    "open sky light, generous negative space toward the cliff edge.",

  "nusa-lembongan": `${CHARACTER_IDENTITY}\n\nScene: walking barefoot along ` +
    "a quiet mangrove-lined shoreline, relaxed earthy tropical styling in " +
    "soft moss and tan tones. She glances down at the shallow water near " +
    "her feet, unhurried, mid-step. Soft overcast coastal light, generous " +
    "negative space along the shoreline ahead of her.",

  "gili-islands": `${CHARACTER_IDENTITY}\n\nScene: sitting on a rustic wooden ` +
    "beach swing over clear shallow water, luxury tropical styling in a " +
    "pale bone linen dress. A soft, quiet smile while looking toward the " +
    "open water, not at camera. Late-afternoon light, generous negative " +
    "space toward the horizon.",
};
