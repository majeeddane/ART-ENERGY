"use client";

import Script from "next/script";
import { useEffect } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

type EventProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: EventProps }) => void;
  }
}

/** Fire a conversion event to whichever analytics provider is configured. */
export function trackEvent(name: string, props: EventProps = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", name, props);
    window.plausible?.(name, { props });
  } catch {
    /* analytics must never break the page */
  }
}

/**
 * Optional GA4 / Plausible wiring plus conversion tracking for calls,
 * WhatsApp, email and the contact form. Nothing loads unless the matching
 * environment variable is present.
 */
export function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackEvent("call_click", { href });
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackEvent("whatsapp_click", { href });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { href });
      }
    };

    const onSuccess = () => trackEvent("contact_submit", { status: "success" });

    document.addEventListener("click", onClick, true);
    window.addEventListener("ae:contact-success", onSuccess);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("ae:contact-success", onSuccess);
    };
  }, []);

  if (!GA_ID && !PLAUSIBLE_DOMAIN) return null;

  return (
    <>
      {GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {PLAUSIBLE_DOMAIN ? (
        <Script
          defer
          data-domain={PLAUSIBLE_DOMAIN}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}
