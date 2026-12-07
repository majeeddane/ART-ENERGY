import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brand/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | ART ENERGY",
  description: "الصفحة التي تبحث عنها غير متوفرة. عد إلى الصفحة الرئيسية أو تواصل مع ارت إنيرجي.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <html lang="ar" dir="rtl" data-theme="light">
      <body className="min-h-screen bg-[#04181E] font-arabic text-[#F7F2E9] antialiased">
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(19,156,170,0.28),transparent_65%)] blur-2xl" />
            <div className="absolute -end-20 bottom-0 h-72 w-72 rounded-full bg-[#D1A246]/10 blur-3xl" />
            <div className="dot-grid absolute inset-0 opacity-[0.06]" />
          </div>

          <div className="relative w-full max-w-xl text-center">
            <BrandMark idPrefix="ae-404" className="mx-auto h-16 w-16 sm:h-20 sm:w-20" />

            <p
              className="mt-8 font-grotesk text-[11px] font-semibold uppercase tracking-[0.34em] text-[#F2E04E]/80"
              dir="ltr"
            >
              Error 404
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              الصفحة غير موجودة
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#F7F2E9]/60">
              ربما تغيّر الرابط أو حُذفت الصفحة. يمكنك العودة إلى الصفحة الرئيسية
              أو التواصل معنا مباشرة وسنساعدك.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="btn btn-primary">
                العودة إلى الرئيسية
              </Link>
              <Link
                href="/#contact"
                className="btn border border-white/30 bg-white/5 text-[#F7F2E9] backdrop-blur-sm transition hover:border-white/60 hover:bg-white/10"
              >
                تواصل معنا
              </Link>
            </div>

            <p
              className="mt-10 font-grotesk text-[10px] uppercase tracking-[0.24em] text-[#F7F2E9]/30"
              dir="ltr"
            >
              ART ENERGY — Advertising · Marketing · Media
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
