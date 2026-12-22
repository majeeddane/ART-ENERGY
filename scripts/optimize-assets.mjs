/**
 * One-off asset optimiser.
 * Downloads the production artwork, trims/compresses it and writes local,
 * self-hosted assets into /public so the site never depends on a third-party
 * CDN for above-the-fold art.
 *
 * Run with: node scripts/optimize-assets.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const cache = ".asset-cache";
const out = {
  hero: "public/images/hero",
  brand: "public/images/brand",
  public: "public",
};
for (const dir of Object.values(out)) fs.mkdirSync(dir, { recursive: true });

const src = {
  hero: path.join(cache, "hero.bin"),
  logo: path.join(cache, "logo.bin"),
};

const hero = sharp(src.hero).rotate();
const heroMeta = await hero.metadata();
console.log("hero source", heroMeta.width, "x", heroMeta.height);

// Hero: keep the original framing, upscale gently for large screens and
// convert to a modern format. next/image will serve AVIF/WebP variants.
await sharp(src.hero)
  .rotate()
  .resize({ width: 1600, kernel: "lanczos3", withoutEnlargement: false })
  .sharpen({ sigma: 0.6 })
  .webp({ quality: 80, effort: 6 })
  .toFile(path.join(out.hero, "art-energy-hero.webp"));

// Square brand logo: trim the generous white margin, keep a small safe pad,
// then export a compact WebP that is still crisp at 2x display size.
const trimmed = await sharp(src.logo)
  .trim({ threshold: 12 })
  .toBuffer({ resolveWithObject: true });
console.log("logo trimmed", trimmed.info.width, "x", trimmed.info.height);

const logoSize = 512;
const logo = await sharp(trimmed.data)
  .resize(logoSize, logoSize, {
    fit: "contain",
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .flatten({ background: "#ffffff" })
  .webp({ quality: 86, effort: 6 })
  .toFile(path.join(out.brand, "art-energy-logo.webp"));

const logoPng = await sharp(trimmed.data)
  .resize(logoSize, logoSize, {
    fit: "contain",
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .flatten({ background: "#ffffff" })
  .png({ compressionLevel: 9, palette: true })
  .toFile(path.join(out.brand, "art-energy-logo.png"));

// Favicons / PWA icons. Use the same artwork so the identity is unchanged.
for (const [size, name] of [
  [32, "favicon-32.png"],
  [48, "favicon-48.png"],
  [180, "apple-icon.png"],
  [192, "icon-192.png"],
  [512, "icon-512.png"],
]) {
  await sharp(trimmed.data)
    .resize(size, size, {
      fit: "contain",
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    })
    .flatten({ background: "#ffffff" })
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(out.public, name));
}

// 1200x630 social card. Brand gradient + logo + a quiet gold accent.
const ogLogo = await sharp(trimmed.data)
  .resize(430, 430, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#04181e"/>
      <stop offset="0.55" stop-color="#07262f"/>
      <stop offset="1" stop-color="#0e3f4d"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.18" cy="0.2" r="0.75">
      <stop offset="0" stop-color="#139caa" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#139caa" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <circle cx="1060" cy="120" r="180" fill="#d1a246" opacity="0.08"/>
  <rect x="72" y="248" width="6" height="134" rx="3" fill="#f2e04e"/>
  <text x="108" y="310" font-family="Helvetica, Arial, sans-serif" font-size="64" font-weight="700" fill="#f7f2e9" letter-spacing="2">ART ENERGY</text>
  <text x="110" y="360" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#d1a246" letter-spacing="4">ADVERTISING · MARKETING · MEDIA</text>
  <text x="110" y="404" font-family="Helvetica, Arial, sans-serif" font-size="20" fill="#9fb9bb" letter-spacing="1">Creative media agency — Saudi Arabia</text>
</svg>`;

await sharp(Buffer.from(ogSvg))
  .composite([{ input: ogLogo, left: 690, top: 100 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(out.public, "og-image.jpg"));

await sharp(Buffer.from(ogSvg))
  .composite([{ input: ogLogo, left: 690, top: 100 }])
  .webp({ quality: 84, effort: 6 })
  .toFile(path.join(out.public, "og-image.webp"));

const report = [
  "public/images/hero/art-energy-hero.webp",
  "public/images/brand/art-energy-logo.webp",
  "public/images/brand/art-energy-logo.png",
  "public/og-image.jpg",
  "public/og-image.webp",
  "public/favicon-32.png",
  "public/favicon-48.png",
  "public/apple-icon.png",
  "public/icon-192.png",
  "public/icon-512.png",
];
for (const file of report) {
  console.log(file, (fs.statSync(file).size / 1024).toFixed(1) + " KB");
}
console.log("logo webp bytes", logo.size, "logo png bytes", logoPng.size);
