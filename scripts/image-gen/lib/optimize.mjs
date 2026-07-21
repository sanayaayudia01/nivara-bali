import sharp from "sharp";

/**
 * Resizes (never upscales) to a max edge and re-encodes as optimized
 * progressive mozjpeg — the format every content file in the app already
 * expects, so dropping a file at outputPath needs no code changes.
 */
export async function optimizeToJpeg(buffer, { maxWidth }) {
  // No .withMetadata() call — sharp strips EXIF/ICC/etc. from the output by
  // default, which is what we want (smaller files, no incidental metadata).
  return sharp(buffer)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .jpeg({ quality: 86, mozjpeg: true, progressive: true })
    .toBuffer();
}
