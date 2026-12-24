// Makes the lighter copies of large photos that the site serves from public/.
// Originals stay in image-originals/ (outside public/, so they are never uploaded).
// Run from the project folder after replacing an original: node scripts/optimize-images.mjs
import { statSync } from "node:fs";
import sharp from "sharp";

// width: target width in px. The mobile slider is also shown on laptops below
// 1600 px (useIsDesktop), so its photos keep 1440 px. city.webp is the offer page hero.
const IMAGES = [
  { file: "slider1.webp", width: 1440, quality: 60 },
  { file: "slider2.webp", width: 1440, quality: 60 },
  { file: "slider4.webp", width: 1440, quality: 60 },
  { file: "city.webp", width: 1920, quality: 70 },
];

const kb = (path) => `${Math.round(statSync(path).size / 1024)} KB`;

for (const { file, width, quality } of IMAGES) {
  const src = `image-originals/${file}`;
  const out = `public/${file}`;
  await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toFile(out);
  console.log(`${file}: ${kb(src)} -> ${kb(out)} (${width} px, quality ${quality})`);
}
