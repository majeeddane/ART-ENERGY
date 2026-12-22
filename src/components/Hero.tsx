"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clapperboard,
} from "@/components/ui/Icons";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn, scrollToSection } from "@/lib/utils";
import { useDict, useSettings } from "@/components/providers/SiteDataProvider";
import type { Locale } from "@content/model";

/**
 * Hero — editorial split composition.
 *
 * Copy sits on the start side over a calm deep-petrol field; the imagery is
 * framed (main production still + a smaller team card overlapping it)
 * instead of a faded full-bleed background competing with the headline.
 * A services strip closes the section and anchors it to the marquee below.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = useDict(locale);
  const settings = useSettings();
  const heroImage = settings.heroImage || "/images/photos/campaign.webp";
  const reduced = useReducedMotionSafe();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Compose the hero behind the preloader so the curtain reveals a finished scene.
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // The headline is written as two deliberate lines instead of letting the
  // browser choose its own breaks. Arabic: "حلول متكاملة من الفكرة" then
  // "إلى التأثير". English keeps the semantic order: "Integrated solutions"
  // then "from idea to impact".
  const lines =
    locale === "ar"
      ? [`${dict.hero.titleA} ${dict.hero.titleB}`, dict.hero.titleC]
      : [dict.hero.titleA, `${dict.hero.titleB} ${dict.hero.titleC}`];
  const ease = [0.16, 1, 0.3, 1] as const;

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 26 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[var(--night-bg)] text-[#F7F2E9]"
    >
      {/* calm studio backdrop: two soft glows over a fine grid, nothing that
          fights the headline for attention */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(52rem_34rem_at_88%_-10%,rgba(19,156,170,0.22),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(44rem_30rem_at_6%_108%,rgba(209,162,70,0.14),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(247,242,233,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(247,242,233,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(75%_65%_at_50%_38%,black,transparent)]" />
      </div>

      <div className="container relative z-10 pb-10 pt-32 sm:pt-36 lg:pb-12 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* ── copy ─────────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <motion.div {...rise(0.08)}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pe-4 ps-3 backdrop-blur-sm">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2E04E]"
                />
                <span
                  className="whitespace-nowrap font-grotesk text-[0.68rem] font-semibold uppercase tracking-[0.14em] sm:text-small sm:tracking-[0.18em] text-[#F7F2E9]/90"
                  dir="ltr"
                >
                  ART ENERGY
                </span>
                <span aria-hidden className="h-3 w-px bg-white/20" />
                <span
                  className="whitespace-nowrap font-grotesk text-[0.68rem] uppercase tracking-[0.14em] text-[#F0D48A] sm:text-small sm:tracking-[0.18em]"
                  dir="ltr"
                >
                  {dict.hero.eyebrow}
                </span>
              </span>
            </motion.div>

            <h1 className="hero-title mt-7 text-balance font-display text-[#F7F2E9]">
              {lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <motion.span
                    className={cn(
                      "block",
                      i === 1 &&
                        "bg-[linear-gradient(100deg,#F0D48A_10%,#D1A246_55%,#F28C28_110%)] bg-clip-text text-transparent",
                    )}
                    initial={reduced ? false : { y: "110%" }}
                    animate={ready ? { y: "0%" } : {}}
                    transition={{ duration: 1.05, delay: 0.18 + i * 0.1, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div {...rise(0.44)} className="mt-6 max-w-xl">
              <p className="text-balance text-body font-medium text-[#F7F2E9]/90 sm:text-subtitle">
                {dict.hero.subtitle}
              </p>
              <p className="mt-2.5 text-balance text-small text-[#F7F2E9]/75 sm:text-body">
                {dict.hero.body}
              </p>
            </motion.div>

            <motion.div
              {...rise(0.56)}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="btn btn-primary hero-cta"
              >
                {dict.hero.ctaPrimary}
                <ArrowUpRight className="rtl:-scale-x-100" size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("services")}
                className="btn hero-cta border border-white/30 bg-white/[0.04] text-[#F7F2E9] backdrop-blur-sm transition hover:border-[#F0D48A]/70 hover:bg-white/10"
              >
                {dict.hero.ctaSecondary}
              </button>
            </motion.div>
          </div>

          {/* ── framed imagery ───────────────────────────────────── */}
          <motion.div
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            initial={reduced ? false : { opacity: 0, y: 34 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.05, delay: 0.3, ease }}
          >
            {/* offset gold frame behind the main still */}
            <div
              aria-hidden
              className="absolute -inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-[#D1A246]/35 rtl:-translate-x-4"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/12 shadow-[0_44px_90px_-36px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={heroImage}
                  alt={dict.meta.ogAlt}
                  fill
                  priority
                  fetchPriority="high"
                  quality={82}
                  sizes="(min-width: 1024px) 38vw, (min-width: 640px) 70vw, 92vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(200deg,transparent_55%,rgba(4,24,30,0.55)_100%)]"
                />
              </div>

              {/* production badge over the still */}
              <span className="absolute start-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#04181E]/70 py-1.5 pe-3.5 ps-2.5 text-small font-medium text-[#F7F2E9] backdrop-blur-md">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D1A246]/20 text-[#F0D48A]">
                  <Clapperboard size={13} />
                </span>
                {dict.hero.marquee[3]}
              </span>
            </div>

            {/* smaller team card overlapping the main frame */}
            <motion.div
              className="absolute -bottom-8 -start-3 hidden w-52 sm:block lg:-start-10 lg:w-60"
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.95, delay: 0.62, ease }}
            >
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/photos/journal-2.webp"
                    alt=""
                    fill
                    quality={78}
                    sizes="240px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── services strip ─────────────────────────────────────── */}
        <motion.div
          {...rise(0.72)}
          className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6 lg:mt-20"
        >
          {dict.hero.marquee.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 text-small font-medium text-[#F7F2E9]/80"
            >
              <Check size={15} className="shrink-0 text-[#F0D48A]" />
              {item}
            </span>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="ms-auto hidden items-center gap-2 text-small text-[#F7F2E9]/70 transition hover:text-[#F7F2E9] lg:inline-flex"
          >
            {dict.ui.scroll}
            <ArrowDown size={13} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
