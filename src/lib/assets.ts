import type { SiteData } from "@content/site";

/**
 * The production database still stores the original, very heavy artwork
 * (a 1.8 MB PNG logo, a 1 MB JPG favicon and a hero hosted on a third-party
 * CDN). Rather than mutate the client's saved settings, we transparently
 * resolve those exact legacy URLs to the optimised, self-hosted copies in
 * /public. Any URL the client changes later is used as-is.
 */
const LEGACY_ASSETS: Record<string, string> = {
  "https://cdn.salla.sa/jjQNV/WKMhRyr66hmVOiXmPO6K6tge9F4SOGiPVzi043hx.jpg":
    "/images/photos/campaign.webp",
  "https://e1lczavvdkssifel.public.blob.vercel-storage.com/art-energy/1794041887874-art-0266e2.png":
    "/images/brand/art-energy-logo.webp",
  "https://e1lczavvdkssifel.public.blob.vercel-storage.com/art-energy/1794040897761-%D8%A7%D9%84%D8%B4%D8%B9%D8%A7%D8%B1-%D8%AE%D9%84%D9%81%D9%8A%D8%A9-%D8%A8%D9%8A%D8%B6%D8%A7%D8%A1-cc3081.jpg":
    "/favicon-32.png",
  "https://e1lczavvdkssifel.public.blob.vercel-storage.com/art-energy/1794041919870-3d-%D8%A7%D9%84%D8%B4%D8%B9%D8%A7%D8%B1-%D8%AE%D9%84%D9%81%D9%8A%D8%A9-%D8%A8%D9%8A%D8%B6%D8%A7-42b0d2.jpg":
    "/og-image.jpg",
};

const LEGACY_HERO = "/images/hero/art-energy-hero.webp";

function resolve(value: string | undefined, fallback: string) {
  if (!value) return fallback;
  if (value === LEGACY_HERO) return "/images/photos/campaign.webp";
  return LEGACY_ASSETS[value] ?? value;
}

export function withOptimizedAssets(data: SiteData): SiteData {
  const settings = data.settings;
  return {
    ...data,
    settings: {
      ...settings,
      logoUrl: resolve(settings.logoUrl, "/images/brand/art-energy-logo.webp"),
      heroImage: resolve(settings.heroImage, "/images/photos/campaign.webp"),
      ogImage: resolve(settings.ogImage, "/og-image.jpg"),
      favicon: resolve(settings.favicon, "/favicon-32.png"),
    },
  };
}
