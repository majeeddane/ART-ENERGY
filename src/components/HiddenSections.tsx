"use client";

import { SectionLabel } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Gift, Lock, Sparkle } from "@/components/ui/Icons";
import { Icon3D } from "@/components/ui/Icon3D";
import {
  useDict,
  useFlags,
  useSiteData,
} from "@/components/providers/SiteDataProvider";
import type { Locale } from "@content/model";
import type {
  ClientItem,
  JournalItem,
  WorkItem,
} from "@content/model";

function pick(locale: Locale, ar: string, en: string) {
  return locale === "ar" ? ar || en : en || ar;
}

function Head({
  label,
  title,
  text,
  tone,
}: {
  label: string;
  title: string;
  text: string;
  tone: "light" | "dark";
}) {
  return (
    <>
      <SectionLabel tone={tone === "dark" ? "light" : "dark"}>
        {label}
      </SectionLabel>
      <Reveal>
        <h2 className="section-title mt-4 max-w-2xl font-display">{title}</h2>
      </Reveal>
      <p
        className={
          tone === "dark"
            ? "mt-3 max-w-lg text-small text-white/55"
            : "mt-3 max-w-lg text-small text-muted"
        }
      >
        {text}
      </p>
    </>
  );
}

function Placeholder({
  id,
  label,
  title,
  text,
  tone = "light",
}: {
  id: string;
  label: string;
  title: string;
  text: string;
  tone?: "light" | "dark";
}) {
  return (
    <section
      id={id}
      className={
        tone === "dark"
          ? "on-dark border-y border-white/10 bg-[#0B2730] py-20 text-[#F7F2E9]"
          : "border-y border-line bg-surface py-20 text-foreground"
      }
    >
      <div className="container">
        <Head label={label} title={title} text={text} tone={tone} />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {["/images/photos/work-1.webp", "/images/photos/journal-3.webp", "/images/photos/team-2.webp"].map((src, i) => (
            <div
              key={i}
              className={
                tone === "dark"
                  ? "rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-5"
                  : "rounded-2xl border border-dashed border-line bg-card p-5"
              }
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04181E]/70 to-transparent" />
                <span className="absolute bottom-3 start-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/50 bg-[#0B2730]/85">
                  <Icon3D name={i === 0 ? "movie-camera" : i === 1 ? "pencil" : "handshake"} size={17} />
                </span>
              </div>
              <div className="mt-4 space-y-2">
                <span className="block h-2 w-2/3 rounded-full bg-current opacity-10" />
                <span className="block h-1.5 w-1/2 rounded-full bg-current opacity-[0.07]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({
  item,
  locale,
}: {
  item: WorkItem;
  locale: Locale;
}) {
  const title = pick(locale, item.titleAr, item.titleEn);
  const category = pick(locale, item.categoryAr, item.categoryEn);
  const description = pick(locale, item.descriptionAr, item.descriptionEn);
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500/15 via-gold/10 to-transparent">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <img src="/images/photos/work-3.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#04181E]/85 to-transparent p-4 text-[#F7F2E9]">
          <span className="text-small font-medium">{category}</span>
          <span className="font-grotesk text-small text-white/60" dir="ltr">
            {item.year}
          </span>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-subtitle font-bold  transition group-hover:text-teal-600">
            {title}
          </h3>
          {description && (
            <p className="mt-2  text-small  text-muted">
              {description}
            </p>
          )}
        </div>
        {item.href && (
          <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition group-hover:border-teal-500 group-hover:bg-teal-500 group-hover:text-white">
            <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </span>
        )}
      </div>
    </>
  );

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {body}
    </a>
  ) : (
    <article className="group">{body}</article>
  );
}

function ClientCard({ item }: { item: ClientItem }) {
  const card = (
    <div className="flex h-32 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-gold/40 hover:bg-white/[0.06]">
      {item.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.logo}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="max-h-14 max-w-[80%] object-contain opacity-80 transition hover:opacity-100"
        />
      ) : (
        <span className="flex flex-col items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/45 bg-[#0B2730]">
            <Icon3D name="briefcase" size={18} />
          </span>
          <span className="font-display text-subtitle text-[#F2E04E]/80">{item.name}</span>
        </span>
      )}
    </div>
  );

  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener noreferrer">
      {card}
    </a>
  ) : (
    card
  );
}

type GiftPackage = {
  number: string;
  title: string;
  text: string;
  features: string[];
};

function GiftCard({ pkg, badge }: { pkg: GiftPackage; badge: string }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card p-6 shadow-soft transition duration-500 hover:border-gold/50 hover:shadow-soft-hover">
      <span className="absolute end-5 top-5 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-small font-semibold tracking-[0.14em] text-gold-700">
        {badge}
      </span>
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-700">
        <Gift size={22} />
      </span>
      <span
        className="mt-5 font-grotesk text-small tracking-[0.2em] text-muted"
        dir="ltr"
      >
        {pkg.number}
      </span>
      <h3 className="mt-1 text-subtitle font-bold">{pkg.title}</h3>
      <p className="mt-2 text-small  text-muted">{pkg.text}</p>
      <ul className="mt-5 space-y-2 border-t border-line pt-4">
        {pkg.features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-small text-foreground/75"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            {feature}
          </li>
        ))}
      </ul>
      <span className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-line bg-canvas py-3 text-small font-semibold text-muted">
        <Lock size={13} />
        {badge}
      </span>
    </article>
  );
}

function JournalRow({ item, locale }: { item: JournalItem; locale: Locale }) {
  const title = pick(locale, item.titleAr, item.titleEn);
  const excerpt = pick(locale, item.excerptAr, item.excerptEn);
  const body = (
    <div className="grid gap-5 border-b border-white/10 py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
      <div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image}
              alt={title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <img src="/images/photos/journal-1.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
          )}
        </div>
        <span className="mt-2 block font-grotesk text-small tracking-[0.2em] text-[#F2E04E]/70" dir="ltr">
          {item.date}
        </span>
      </div>
      <div>
        <h3 className="text-subtitle font-bold transition group-hover:text-[#F2E04E] sm:text-subtitle">
          {title}
        </h3>
        {excerpt && (
          <p className="mt-2 max-w-2xl text-small  text-white/55">
            {excerpt}
          </p>
        )}
        {item.href && (
          <span className="mt-3 inline-flex items-center gap-1.5 text-small font-semibold text-[#F2E04E]/80">
            {locale === "ar" ? "اقرأ المزيد" : "Read more"}
            <ArrowUpRight size={13} className="rtl:-scale-x-100" />
          </span>
        )}
      </div>
    </div>
  );

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {body}
    </a>
  ) : (
    <article className="group">{body}</article>
  );
}

/**
 * Sections that are hidden by default and filled from the dashboard.
 * If a section is enabled but has no entries, a tasteful placeholder is shown.
 */
export function HiddenSections({ locale }: { locale: Locale }) {
  const dict = useDict(locale);
  const flags = useFlags();
  const { hidden } = useSiteData();

  return (
    <>
      {flags.work &&
        (hidden.work.length > 0 ? (
          <section
            id="work"
            className="border-y border-line bg-surface py-20 text-foreground sm:py-24"
          >
            <div className="container">
              <Head
                label={dict.hidden.work.label}
                title={dict.hidden.work.title}
                text={dict.hidden.work.text}
                tone="light"
              />
              <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2">
                {hidden.work.map((item, index) => (
                  <Reveal key={item.id} delay={index * 0.05}>
                    <WorkCard item={item} locale={locale} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <Placeholder
            id="work"
            label={dict.hidden.work.label}
            title={dict.hidden.work.title}
            text={dict.hidden.work.text}
          />
        ))}

      {flags.clients &&
        (hidden.clients.length > 0 ? (
          <section
            id="clients"
            className="on-dark border-y border-white/10 bg-[#0B2730] py-20 text-[#F7F2E9] sm:py-24"
          >
            <div className="container">
              <Head
                label={dict.hidden.clients.label}
                title={dict.hidden.clients.title}
                text={dict.hidden.clients.text}
                tone="dark"
              />
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {hidden.clients.map((item, index) => (
                  <Reveal key={item.id} delay={index * 0.04}>
                    <ClientCard item={item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <Placeholder
            id="clients"
            label={dict.hidden.clients.label}
            title={dict.hidden.clients.title}
            text={dict.hidden.clients.text}
            tone="dark"
          />
        ))}

      {false && flags.team && (
        <section
          id="gifts"
          className="border-y border-line bg-canvas py-20 text-foreground sm:py-24"
        >
          <div className="container">
            <Head
              label={dict.gifts.label}
              title={dict.gifts.title}
              text={dict.gifts.text}
              tone="light"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dict.gifts.items.map((pkg, index) => (
                <Reveal key={pkg.number} delay={index * 0.05}>
                  <GiftCard pkg={pkg} badge={dict.gifts.badge} />
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-gold/40 bg-gold/[0.06] px-5 py-4 text-small text-foreground/70">
              <Sparkle size={16} className="mt-0.5 shrink-0 text-gold-700" />
              <p className="">{dict.gifts.note}</p>
            </div>
          </div>
        </section>
      )}

      {flags.journal &&
        (hidden.journal.length > 0 ? (
          <section
            id="journal"
            className="on-dark border-y border-white/10 bg-[#07262F] py-20 text-[#F7F2E9] sm:py-24"
          >
            <div className="container">
              <Head
                label={dict.hidden.journal.label}
                title={dict.hidden.journal.title}
                text={dict.hidden.journal.text}
                tone="dark"
              />
              <div className="mt-8">
                {hidden.journal.map((item, index) => (
                  <Reveal key={item.id} delay={index * 0.04}>
                    <JournalRow item={item} locale={locale} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <Placeholder
            id="journal"
            label={dict.hidden.journal.label}
            title={dict.hidden.journal.title}
            text={dict.hidden.journal.text}
            tone="dark"
          />
        ))}
    </>
  );
}
