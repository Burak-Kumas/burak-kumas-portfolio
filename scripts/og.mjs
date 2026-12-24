// Paylaşım görselleri (1200x630 JPG): public/og/<slug>.jpg. Kapaklar değişince: node scripts/og.mjs
// home.jpg buradan çıkmaz: pasajın girişinden alınmış karedir.
import sharp from "sharp";
import { readFileSync } from "node:fs";

const W = 1200, H = 630;
const src = readFileSync("src/lib/work.ts", "utf8");
const slugs = [...src.matchAll(/slug: "([^"]+)"/g)].map(m => m[1]);

for (const s of slugs)
  await sharp(`public/work/${s}.webp`).resize(W, H, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/${s}.jpg`);

console.log(`${slugs.length} proje`);
