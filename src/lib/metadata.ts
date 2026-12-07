import type { Metadata } from "next";
import type { Locale } from "@content/model";
import type { SiteData } from "@content/site";

function absolute(base: string, value: string, fallback: string) {
  const path = value || fallback;
  if (/^https?:\/\//i.test(path)) return path;
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

function iconType(url: string) {
  if (/\.svg($|\?)/i.test(url)) return "image/svg+xml";
  if (/\.png($|\?)/i.test(url)) return "image/png";
  if (/\.webp($|\?)/i.test(url)) return "image/webp";
  if (/\.ico($|\?)/i.test(url)) return "image/x-icon";
  return "image/jpeg";
}

export function buildMetadata(locale: Locale, data: SiteData): Metadata {
  const dict = data.content[locale];
  const settings = data.settings;
  const isAr = locale === "ar";
  const path = isAr ? "/" : "/en";
  const siteName = isAr ? settings.nameAr : settings.nameEn;
  const og = settings.ogImage || "/og-image.jpg";
  const favicon = settings.favicon || "/favicon-32.png";
  const keywords = isAr ? settings.keywordsAr : settings.keywordsEn;

  return {
    metadataBase: new URL(settings.url),
    title: {
      default: dict.meta.title,
      template: `%s | ${siteName}`,
    },
    description: dict.meta.description,
    applicationName: "ART ENERGY",
    authors: [{ name: "ART ENERGY" }],
    creator: "ART ENERGY",
    publisher: "ART ENERGY",
    keywords,
    alternates: {
      canonical: path,
      languages: {
        "ar-SA": "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: isAr ? "ar_SA" : "en_US",
      alternateLocale: isAr ? "en_US" : "ar_SA",
      url: path,
      siteName,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: og,
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
          type: /\.webp($|\?)/i.test(og) ? "image/webp" : "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ url: og, alt: dict.meta.ogAlt }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: favicon, type: iconType(favicon), sizes: "32x32" },
        { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      shortcut: [{ url: "/favicon-32.png", type: "image/png" }],
      apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    },
    category: "business",
    other: {
      "format-detection": "telephone=yes",
    },
  };
}

export function organizationJsonLd(locale: Locale, data: SiteData) {
  const isAr = locale === "ar";
  const settings = data.settings;
  const dict = data.content[locale];
  const base = settings.url.replace(/\/$/, "");
  const name = isAr ? settings.nameAr : settings.nameEn;
  const legalName =
    (isAr ? settings.companyAr : settings.companyEn) || settings.legalName;
  const og = absolute(base, settings.ogImage, "/og-image.jpg");
  const logo = absolute(
    base,
    settings.logoUrl || settings.favicon,
    "/images/brand/art-energy-logo.png",
  );
  const address = {
    "@type": "PostalAddress",
    addressCountry: settings.country || "SA",
    addressRegion: isAr ? "المملكة العربية السعودية" : "Saudi Arabia",
  };
  const social = Object.values(settings.social || {}).filter(
    (value): value is string => typeof value === "string" && value.length > 0,
  );
  const identifiers = [
    settings.commercialRegistration
      ? {
          "@type": "PropertyValue",
          name: isAr ? "السجل التجاري" : "Commercial registration",
          propertyID: "CR",
          value: settings.commercialRegistration,
        }
      : null,
    settings.vatNumber
      ? {
          "@type": "PropertyValue",
          name: isAr ? "الرقم الضريبي" : "VAT number",
          propertyID: "VAT",
          value: settings.vatNumber,
        }
      : null,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name,
        legalName,
        alternateName: isAr ? settings.nameEn : settings.nameAr,
        url: base,
        logo: {
          "@type": "ImageObject",
          url: logo,
          width: 512,
          height: 512,
        },
        image: og,
        email: settings.email,
        telephone: settings.phoneDisplay,
        taxID: settings.vatNumber,
        vatID: settings.vatNumber,
        identifier: identifiers,
        description: dict.meta.description,
        address,
        areaServed: {
          "@type": "Country",
          name: isAr ? "المملكة العربية السعودية" : "Saudi Arabia",
          identifier: settings.country || "SA",
        },
        sameAs: social,
        knowsAbout: dict.services.items.map((service) => service.title),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: settings.phoneDisplay,
            email: settings.email,
            contactType: "sales",
            availableLanguage: ["ar", "en"],
            areaServed: settings.country || "SA",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name,
        inLanguage: isAr ? "ar-SA" : "en",
        publisher: { "@id": `${base}/#organization` },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${base}/#localbusiness`,
        name,
        legalName,
        url: base,
        image: og,
        logo,
        telephone: settings.phoneDisplay,
        email: settings.email,
        taxID: settings.vatNumber,
        vatID: settings.vatNumber,
        identifier: identifiers,
        address,
        areaServed: {
          "@type": "Country",
          name: isAr ? "المملكة العربية السعودية" : "Saudi Arabia",
          identifier: settings.country || "SA",
        },
        priceRange: `SAR ${settings.campaignMin} – SAR ${settings.campaignMax}+`,
        currenciesAccepted: "SAR",
        parentOrganization: { "@id": `${base}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: isAr ? "خدمات ارت إنيرجي" : "ART ENERGY services",
          itemListElement: dict.services.items.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title },
          })),
        },
        makesOffer: dict.packages.plans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          price: plan.price,
          priceCurrency: "SAR",
          description: plan.features.join("، "),
        })),
      },
    ],
  };
}
