// Converts the raw PNG/JPG sources in _originals/ into compressed WebP files in src/assets/.
// Run: node scripts/optimize-images.mjs   (only jobs whose source exists are processed)
import sharp from "sharp";
import { mkdirSync, existsSync } from "node:fs";

const jobs = [
  ["Jaideep.png", "Jaideep.webp", 1200],
  ["cafe.png", "cafe.webp", 1200],
  ["gym.png", "gym.webp", 1200],
  ["realestate.png", "realestate.webp", 1200],
  ["testimonial-bg.jpg", "testimonial-bg.webp", 1600],
  // Live project screenshots (1440x810, captured with Playwright)
  ["mykalakriti.png", "mykalakriti.webp", 1200],
  ["devisiddhidatryai.png", "devisiddhidatryai.webp", 1200],
  ["scholarsedge.png", "scholarsedge.webp", 1200],
  ["soundarya.png", "soundarya.webp", 1200],
  ["kalpion.png", "kalpion.webp", 1200],
  ["moments.png", "moments.webp", 1200],
  ["vantage.png", "vantage.webp", 1200],
];

mkdirSync("src/assets", { recursive: true });
for (const [src, out, width] of jobs) {
  if (!existsSync(`_originals/${src}`)) continue;
  const info = await sharp(`_originals/${src}`)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(`src/assets/${out}`);
  console.log(out, info.width + "x" + info.height, Math.round(info.size / 1024) + " KB");
}
