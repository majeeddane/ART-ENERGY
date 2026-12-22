"use client";

import { m as motion } from "framer-motion";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/Section";
import { Check } from "@/components/ui/Icons";
import { Icon3D } from "@/components/ui/Icon3D";
import { Reveal } from "@/components/ui/Reveal";
import { useDict } from "@/components/providers/SiteDataProvider";
import type { Locale } from "@content/model";

export function WhyUs({ locale }: { locale: Locale }) {
  const dict = useDict(locale);

  return (
    <section id="why" className="relative overflow-hidden bg-canvas py-16 sm:py-20">
      <div className="pointer-events-none absolute -start-24 top-1/3 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="container relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <SectionLabel>{dict.why.label}</SectionLabel>
          <Reveal>
            <h2 className="section-title mt-5 max-w-lg font-display">
              {dict.why.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="gold-text">
                {dict.why.title.split(" ").slice(-1)}
              </span>
            </h2>
          </Reveal>

          <div className="relative mt-12 hidden w-64 lg:block">
            <div className="relative h-72 overflow-hidden rounded-[1.75rem] border border-gold/45 shadow-soft">
              <Image
                src="/images/photos/work-5.webp"
                alt=""
                fill
                sizes="256px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,30,0.05)_35%,rgba(4,24,30,0.82)_100%)]" />
              <span className="absolute left-4 top-4 h-3 w-3 border-l border-t border-white/70" />
              <span className="absolute right-4 top-4 h-3 w-3 border-r border-t border-white/70" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <span className="font-grotesk text-small tracking-[0.24em] text-white/85" dir="ltr">
                  FOCUS / IMPACT
                </span>
                <Icon3D name="trophy" size={56} />
              </div>
            </div>
            <span className="absolute -end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-[#FBF8F1] shadow-soft dark:bg-[#0B2730]">
              <Icon3D name="sparkles" size={16} />
            </span>
          </div>
        </div>

        <div>
          {dict.why.items.map((item, i) => (
            <motion.div
              key={item}
              initial="show"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-4 border-b border-line py-6 transition-colors first:border-t sm:gap-7 sm:py-7"
            >
              <span className="font-grotesk text-small tracking-[0.2em] text-muted/60 transition group-hover:text-gold-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-subtitle font-semibold transition group-hover:translate-x-1 sm:text-subtitle rtl:group-hover:-translate-x-1">
                {item}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-700 transition duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-[#0B2730]">
                <Check size={15} />
              </span>
            </motion.div>
          ))}
          <div className="mt-8 flex items-center gap-3 text-small uppercase tracking-[0.22em] text-muted" dir="ltr">
            <span className="h-px w-8 bg-gold" />
            {String(dict.why.items.length).padStart(2, "0")} / REASONS
          </div>
        </div>
      </div>
    </section>
  );
}