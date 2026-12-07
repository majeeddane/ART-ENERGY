import fs from "node:fs";
import sharp from "sharp";

const assets = {
  hero: "https://cdn.salla.sa/jjQNV/WKMhRyr66hmVOiXmPO6K6tge9F4SOGiPVzi043hx.jpg",
  logo: "https://e1lczavvdkssifel.public.blob.vercel-storage.com/art-energy/1794041887874-art-0266e2.png",
  favicon: "https://e1lczavvdkssifel.public.blob.vercel-storage.com/art-energy/1794040897761-%D8%A7%D9%84%D8%B4%D8%B9%D8%A7%D8%B1-%D8%AE%D9%84%D9%81%D9%8A%D8%A9-%D8%A8%D9%8A%D8%B6%D8%A7%D8%A1-cc3081.jpg",
  og: "https://e1lczavvdkssifel.public.blob.vercel-storage.com/art-energy/1794041919870-3d-%D8%A7%D9%84%D8%B4%D8%B9%D8%A7%D8%B1-%D8%AE%D9%84%D9%81%D9%8A%D8%A9-%D8%A8%D9%8A%D8%B6%D8%A7-42b0d2.jpg",
};

fs.mkdirSync(".asset-cache", { recursive: true });
for (const [name, url] of Object.entries(assets)) {
  const res = await fetch(url);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(`.asset-cache/${name}.bin`, buf);
  const meta = await sharp(buf).metadata();
  console.log(name, { bytes: buf.length, format: meta.format, width: meta.width, height: meta.height, alpha: meta.hasAlpha });
}
