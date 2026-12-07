// Builds the site favicon from the official Android adaptive-icon foreground.
// Trims the transparent safe-zone padding and rescales the mark so it reads
// clearly at 16–32px in a browser tab.
import sharp from "sharp";

const SRC = "assets/android-icon-foreground.png";
const OUT = "app/icon.png";
const SIZE = 512;
const PADDING = 0.07;

const trimmed = await sharp(SRC)
  .trim({ threshold: 1 })
  .toBuffer({ resolveWithObject: true });

const { width, height } = trimmed.info;
const scale = Math.min(
  (SIZE * (1 - PADDING * 2)) / width,
  (SIZE * (1 - PADDING * 2)) / height,
);
const w = Math.round(width * scale);
const h = Math.round(height * scale);

const art = await sharp(trimmed.data)
  .resize(w, h, { fit: "fill", kernel: "lanczos3" })
  .toBuffer();

await sharp({
  create: {
    width: SIZE,
    height: SIZE,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([
    {
      input: art,
      left: Math.round((SIZE - w) / 2),
      top: Math.round((SIZE - h) / 2),
    },
  ])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`favicon: ${OUT} ${SIZE}x${SIZE}, mark ${w}x${h}`);
