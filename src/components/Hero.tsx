"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "@/components/ui/Icons";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { cn, scrollToSection } from "@/lib/utils";
import { useDict, useSettings } from "@/components/providers/SiteDataProvider";
import type { Locale } from "@content/model";

export function Hero({ locale }: { locale: Locale }) {
  const dict = useDict(locale);
  const settings = useSettings();
  const heroImage = settings.heroImage || "/images/media-art.webp";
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

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[var(--night-bg)] text-[#F7F2E9]"
    >
      {/* full-bleed image */}
      <Image
        src={heroImage}
        alt={dict.meta.ogAlt}
        fill
        priority
        fetchPriority="high"
        quality={82}
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* cinematic scrims keep the copy readable on any photo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#04181E]/35" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,30,0.72)_0%,rgba(4,24,30,0.28)_34%,rgba(4,24,30,0.5)_62%,rgba(4,24,30,0.94)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(4,24,30,0.92)_0%,rgba(4,24,30,0.66)_36%,rgba(4,24,30,0.16)_72%,rgba(4,24,30,0.04)_100%)] rtl:bg-[linear-gradient(to_left,rgba(4,24,30,0.92)_0%,rgba(4,24,30,0.66)_36%,rgba(4,24,30,0.16)_72%,rgba(4,24,30,0.04)_100%)]" />
      </div>

      <div className="container relative z-10 flex min-h-[100svh] flex-col justify-end pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20">
        <div className="w-full lg:w-[58vw] lg:max-w-full">
          {/* brand lockup over the image */}
          <motion.div
            className="hero-reveal inline-flex flex-col items-start"
            initial={reduced ? false : { opacity: 1, y: 0 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease }}
          >
            <span
              className="whitespace-nowrap font-grotesk text-body font-semibold uppercase  tracking-[0.14em] text-[#F7F2E9] sm:text-subtitle sm:tracking-[0.18em]"
              dir="ltr"
            >
              ART ENERGY
            </span>
            <span className="mt-2 flex items-center gap-2" dir="ltr">
              <span className="h-px w-5 shrink-0 bg-[#F2E04E]/60" aria-hidden />
              <span className="whitespace-nowrap font-grotesk text-small uppercase  tracking-[0.22em] text-[#F2E04E]/90 sm:text-small sm:tracking-[0.26em]">
                Creative media agency
              </span>
            </span>
          </motion.div>

          {/* headline: exactly two balanced lines, the second in gold */}
          <h1 className="hero-title mt-6 font-display text-[#F7F2E9] text-balance">
            {lines.map((line, i) => (
              <span key={line} className="block">
                <motion.span
                  className={cn(
                    "hero-reveal block",
                    i === 1 && "text-[#F0D48A]",
                  )}
                  initial="show"
                  animate={ready ? { y: "0%" } : {}}
                  transition={{
                    duration: 1.05,
                    delay: 0.16 + i * 0.07,
                    ease,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="hero-reveal mt-6 w-full"
            initial="show"
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.42, ease }}
          >
            <p className="text-balance text-body font-medium text-[#F7F2E9]/85 sm:text-subtitle">
              {dict.hero.subtitle}
            </p>
            <p className="mt-2.5 text-balance text-small text-[#F7F2E9]/60 sm:text-body">
              {dict.hero.body}
            </p>
          </motion.div>

          <motion.div
            className="hero-reveal mt-8 flex flex-wrap items-center gap-3"
            initial="show"
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.52, ease }}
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
              className="btn hero-cta border border-white/35 bg-white/5 text-[#F7F2E9] backdrop-blur-sm transition hover:border-white/60 hover:bg-white/12"
            >
              {dict.hero.ctaSecondary}
            </button>
          </motion.div>
        </div>
      </div>

      {/* scroll cue - simplified, always visible text */}
      <button
        type="button"
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 end-8 z-20 lg:flex flex-col items-center gap-3 text-[#F7F2E9]/55 transition hover:text-[#F7F2E9]"
      >
        <span className="font-grotesk text-small uppercase tracking-[0.32em]" dir="ltr">
          Scroll
        </span>
        <span className="relative h-14 w-px overflow-hidden bg-white/25" />
        <ArrowDown size={13} />
        <span className="sr-only">{dict.ui.scroll}</span>
      </button>
    </section>
  );
}