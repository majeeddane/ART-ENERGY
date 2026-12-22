"use client";

import type { ComponentType } from "react";
import type { SocialLinks as SocialLinksMap } from "@content/model";
import { useSettings } from "@/components/providers/SiteDataProvider";
import {
  Instagram,
  Snapchat,
  TikTok,
  XBrand,
  YouTube,
} from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

const PLATFORMS: Array<{
  key: keyof SocialLinksMap;
  label: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
}> = [
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "x", label: "X", Icon: XBrand },
  { key: "snapchat", label: "Snapchat", Icon: Snapchat },
  { key: "tiktok", label: "TikTok", Icon: TikTok },
  { key: "youtube", label: "YouTube", Icon: YouTube },
];

/**
 * Brand links rendered from the editable settings. Platforms with an empty
 * URL are skipped, so the row always reflects what the admin filled in.
 */
export function SocialLinks({
  className,
  label,
  size = "md",
}: {
  className?: string;
  label?: string;
  size?: "sm" | "md";
}) {
  const settings = useSettings();
  const items = PLATFORMS.filter((platform) =>
    Boolean(settings.social?.[platform.key]),
  );
  if (!items.length) return null;

  return (
    <ul
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-2.5", className)}
    >
      {items.map(({ key, label: name, Icon }) => (
        <li key={key}>
          <a
            href={settings.social[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className={cn(
              "group inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/65 transition duration-300 hover:-translate-y-0.5 hover:border-[#F2E04E]/60 hover:bg-[#F2E04E]/10 hover:text-[#F2E04E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2E04E]",
              size === "sm" ? "h-9 w-9" : "h-11 w-11",
            )}
          >
            <Icon size={size === "sm" ? 15 : 18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
