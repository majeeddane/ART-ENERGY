import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ThemeScript } from "@/components/ThemeScript";
import { Analytics } from "@/components/Analytics";
import { SiteDataProvider } from "@/components/providers/SiteDataProvider";
import { buildMetadata, organizationJsonLd } from "@/lib/metadata";
import type { Locale } from "@content/model";
import type { SiteData } from "@content/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F1" },
    { media: "(prefers-color-scheme: dark)", color: "#061F27" },
  ],
};

export function rootMetadata(locale: Locale, data: SiteData): Metadata {
  return buildMetadata(locale, data);
}

export function RootDocument({
  locale,
  data,
  children,
}: {
  locale: Locale;
  data: SiteData;
  children: ReactNode;
}) {
  const isAr = locale === "ar";
  const jsonLd = organizationJsonLd(locale, data);
  // Send only the active language dictionary to the client. The dashboard
  // still receives the full store; the public bundle no longer ships both
  // Arabic and English copy (roughly halves the RSC payload).
  const dict = data.content[locale];
  const hidden = isAr
    ? {
        work: data.hidden.work.map((item) => ({
          ...item,
          titleEn: item.titleAr,
          categoryEn: item.categoryAr,
          descriptionEn: item.descriptionAr,
        })),
        clients: data.hidden.clients,
        team: data.hidden.team.map((item) => ({
          ...item,
          nameEn: item.nameAr,
          roleEn: item.roleAr,
          bioEn: item.bioAr,
        })),
        journal: data.hidden.journal.map((item) => ({
          ...item,
          titleEn: item.titleAr,
          excerptEn: item.excerptAr,
          bodyEn: item.bodyAr,
        })),
      }
    : {
        work: data.hidden.work.map((item) => ({
          ...item,
          titleAr: item.titleEn,
          categoryAr: item.categoryEn,
          descriptionAr: item.descriptionEn,
        })),
        clients: data.hidden.clients,
        team: data.hidden.team.map((item) => ({
          ...item,
          nameAr: item.nameEn,
          roleAr: item.roleEn,
          bioAr: item.bioEn,
        })),
        journal: data.hidden.journal.map((item) => ({
          ...item,
          titleAr: item.titleEn,
          excerptAr: item.excerptEn,
          bodyAr: item.bodyEn,
        })),
      };
  const clientData: SiteData = {
    ...data,
    content: { ar: dict, en: dict },
    media: [],
    hidden,
  };

  return (
    <html
      lang={isAr ? "ar" : "en"}
      dir={isAr ? "rtl" : "ltr"}
      data-theme="light"
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-canvas font-arabic text-foreground antialiased">
        <SiteDataProvider data={clientData}>{children}</SiteDataProvider>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
