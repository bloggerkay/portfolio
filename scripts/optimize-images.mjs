// One-off helper: converts originals in /source-assets into web-ready WebP files in /src/assets.
// Usage: node scripts/optimize-images.mjs
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { extname, basename } from "node:path";

const jobs = [
  { dir: "source-assets/graphics", out: "src/assets/graphics", widths: [{ w: 1400, suffix: "" }, { w: 640, suffix: "-sm" }], q: 78 },
];
for (const j of jobs) {
  mkdirSync(j.out, { recursive: true });
  for (const f of readdirSync(j.dir)) {
    if (![".png", ".jpg", ".jpeg"].includes(extname(f).toLowerCase())) continue;
    const name = basename(f, extname(f)).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    for (const { w, suffix } of j.widths) {
      const info = await sharp(`${j.dir}/${f}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: j.q }).toFile(`${j.out}/${name}${suffix}.webp`);
      console.log(`${name}${suffix}.webp`, info.width + "x" + info.height, Math.round(info.size / 1024) + "KB");
    }
  }
}
await sharp("src/assets/eric-photo.jpg").resize({ width: 640 }).webp({ quality: 82 }).toFile("src/assets/eric-photo.webp");
console.log("eric-photo.webp done");
