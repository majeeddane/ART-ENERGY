"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { m as motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { Sparkle, Check } from "@/components/ui/Icons";
import { Icon3D } from "@/components/ui/Icon3D";
import { SectionLabel } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useDict } from "@/components/providers/SiteDataProvider";
import type { Locale } from "@content/model";

function IdeaVisual({ top, bottom }: { top: string; bottom: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "center 0.3"],
  });

  const qOpacity = useTransform(scrollYProgress, [0, 0.52, 0.62], [1, 1, 0]);
  const qScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.82]);
  const qRotate = useTransform(scrollYProgress, [0, 0.6], [0, -24]);
  const qY = useTransform(scrollYProgress, [0, 0.6], [0, -18]);

  const ideaOpacity = useTransform(scrollYProgress, [0.45, 0.72], [0, 1]);
  const ideaScale = useTransform(scrollYProgress, [0.45, 0.9], [0.78, 1]);
  const ideaRotate = useTransform(scrollYProgress, [0.45, 0.9], [12, 0]);

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[440px]">
      <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-gold/30" />
      <div className="absolute inset-5 overflow-hidden rounded-full border border-gold/40 shadow-[0_40px_90px_-55px_rgba(11,39,48,0.65)]">
        <motion.div
          className="absolute inset-0"
          style={reduced ? { opacity: 1 } : { opacity: qOpacity, scale: qScale, y: qY }}
        >
          <Image
            src="/images/photos/journal-2.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 85vw, 440px"
            className="object-cover"
          />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          style={reduced ? { opacity: 0 } : { opacity: ideaOpacity, scale: ideaScale }}
        >
          <Image
            src="/images/photos/work-6.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 85vw, 440px"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,30,0.04)_45%,rgba(4,24,30,0.42)_100%)]" />
        <span className="absolute inset-3 rounded-full border border-white/25" />
      </div>

      <motion.div
        className="absolute bottom-10 start-8"
        style={reduced ? { opacity: 1 } : { opacity: qOpacity, rotate: qRotate }}
      >
        <Icon3D name="magnifier" size={64} />
      </motion.div>
      <motion.div
        className="absolute bottom-10 start-8"
        style={reduced ? { opacity: 0 } : { opacity: ideaOpacity, rotate: ideaRotate }}
      >
        <Icon3D name="light-bulb" size={64} />
      </motion.div>

      <span className="absolute -start-3 top-8 rounded-full border border-ink/15 bg-[#FBF8F1] px-3 py-1.5 font-grotesk text-small tracking-[0.24em] text-ink/70" dir="ltr">
        {top}
      </span>
      <span className="absolute -end-2 bottom-8 rounded-full bg-[#0B2730] px-3 py-1.5 font-grotesk text-small tracking-[0.24em] text-[#F2E04E]" dir="ltr">
        {bottom}
      </span>
      <Sparkle className="absolute end-10 top-12 text-ink/50" size={20} />
    </div>
  );
}

function FlipCard({
  label,
  text,
  index,
  hint,
  icon,
}: {
  label: string;
  text: string;
  index: string;
  hint: string;
  icon: "vision" | "mission";
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className="flip h-[250px] w-full"
      data-flipped={flipped}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((v) => !v);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${label} — ${hint}`}
    >
      <div className="flip-inner">
        <div className="flip-face flex flex-col justify-between border border-line bg-card p-7 shadow-soft">
          <div className="flex items-start justify-between">
            <span className="font-grotesk text-small tracking-[0.24em] text-gold-700">
              {index}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-white/60">
              <Icon3D name={icon === "vision" ? "eye" : "rocket"} size={26} />
            </span>
          </div>
          <div>
            <h3 className="text-section font-bold">{label}</h3>
            <p className="mt-3 inline-flex items-center gap-2 text-small text-muted">
              {hint}
              <span aria-hidden className="inline-block h-px w-6 bg-gold" />
            </p>
          </div>
        </div>
        <div className="flip-face flip-back flex flex-col justify-between bg-[var(--night-3)] p-7 text-[#F7F2E9]">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-[#F2E04E]">{label}</span>
            <span className="font-grotesk text-small tracking-[0.24em] text-white/70">
              {index}
            </span>
          </div>
          <p className="text-subtitle font-medium ">{text}</p>
          <span className="h-px w-full bg-gradient-to-r from-[#F2E04E]/60 to-transparent" />
        </div>
      </div>
    </div>
  );
}

export function About({ locale }: { locale: Locale }) {
  const dict = useDict(locale);
  return (
    <section id="about" className="relative overflow-hidden bg-canvas py-16 sm:py-20">
      <div className="pointer-events-none absolute -end-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionLabel>{dict.about.label}</SectionLabel>
            <Reveal>
              <p className="mt-6 flex items-center gap-3 font-grotesk text-small uppercase tracking-[0.3em] text-gold-700">
                <span className="h-px w-10 bg-gold" /> {dict.about.kicker}
              </p>
            </Reveal>
            <h2 className="section-title mt-3 max-w-2xl font-display">
              {dict.about.title}
            </h2>
            <Reveal>
              <p className="mt-7 max-w-2xl text-subtitle  text-muted sm:text-subtitle ">
                {dict.about.body}
              </p>
            </Reveal>

            <ul className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {dict.about.specialties.map((item, i) => (
                <li key={item}>
                  <Reveal
                    delay={i * 0.05}
                    className="flex items-center gap-3 border-b border-line pb-3 text-small font-medium"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-700">
                      <Check size={13} />
                    </span>
                    {item}
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <Reveal y={40} className="relative">
            <IdeaVisual top={dict.about.visualTop} bottom={dict.about.visualBottom} />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:mt-20">
          <Reveal>
            <FlipCard
              index="01"
              label={dict.about.visionLabel}
              text={dict.about.vision}
              hint={dict.about.flipHint}
              icon="vision"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FlipCard
              index="02"
              label={dict.about.missionLabel}
              text={dict.about.mission}
              hint={dict.about.flipHint}
              icon="mission"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}