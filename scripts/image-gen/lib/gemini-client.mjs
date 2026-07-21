import { GoogleGenAI } from "@google/genai";

// Current documented @google/genai pattern (ai.models.generateContent with
// config.imageConfig, image bytes returned as inlineData on a response
// part). Model IDs are very recent (Gemini 3 image family) — if calls start
// failing with a "model not found"-style error, reconfirm names/shape
// against https://ai.google.dev/gemini-api/docs/image-generation before
// assuming the pipeline itself is broken.

const DEFAULT_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-3-pro-image";
const FALLBACK_MODEL =
  process.env.GEMINI_IMAGE_MODEL_FALLBACK || "gemini-3.1-flash-image";

let client = null;
function getClient() {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is not set. Paste your Google AI Studio key into .env.local (see scripts/image-gen/README.md)."
      );
    }
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

function isModelNotFoundError(error) {
  const message = String(error?.message || error);
  return /not found|unsupported model|invalid model/i.test(message);
}

function isRetryableError(error) {
  const message = String(error?.message || error);
  const status = error?.status ?? error?.code;
  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    /rate limit|resource exhausted|internal|unavailable/i.test(message)
  );
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generates one image for `prompt`, optionally anchored by a reference image
 * (`anchorImagePart`, an inline-data content part) for style consistency.
 * Returns a raw image Buffer (whatever MIME type the model returned — the
 * caller re-encodes via lib/optimize.mjs).
 */
export async function generateImage({
  prompt,
  anchorImagePart,
  aspectRatio,
  imageSize,
  retries = 2,
}) {
  const ai = getClient();
  const contents = [
    ...(anchorImagePart ? [anchorImagePart] : []),
    { text: prompt },
  ];
  const config = { imageConfig: { aspectRatio, imageSize } };

  let modelName = DEFAULT_MODEL;
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents,
        config,
      });

      const parts = response?.candidates?.[0]?.content?.parts || [];
      for (const part of parts) {
        if (part.inlineData?.data) {
          return {
            buffer: Buffer.from(part.inlineData.data, "base64"),
            mimeType: part.inlineData.mimeType || "image/png",
            modelUsed: modelName,
          };
        }
      }
      throw new Error("No image data in response (no inlineData part found).");
    } catch (error) {
      lastError = error;

      // If the premium model name itself is the problem, fall back once and
      // keep using the fallback for the rest of this call's retries.
      if (modelName === DEFAULT_MODEL && isModelNotFoundError(error)) {
        modelName = FALLBACK_MODEL;
        continue;
      }

      if (attempt < retries && isRetryableError(error)) {
        await sleep(attempt === 0 ? 2000 : 5000);
        continue;
      }

      throw error;
    }
  }

  throw lastError;
}
