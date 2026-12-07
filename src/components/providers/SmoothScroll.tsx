"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/utils";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Native touch scrolling is smoother and cheaper than a JS scroll loop.
    // The whole Lenis/GSAP stack is loaded only for fine-pointer desktops,
    // so phones never pay for it in the initial bundle.
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.innerWidth < 1024
    ) {
      return;
    }

    let disposed = false;
    let instance: Lenis | null = null;
    let ticker: ((time: number) => void) | null = null;
    let gsapLib: typeof import("gsap").gsap | null = null;

    (async () => {
      const [{ default: LenisCtor }, gsapModule, triggerModule] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      if (disposed) return;

      gsapLib = gsapModule.gsap;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsapLib.registerPlugin(ScrollTrigger);

      instance = new LenisCtor({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });
      setLenis(instance);
      (window as unknown as { __lenis?: Lenis }).__lenis = instance;

      instance.on("scroll", ScrollTrigger.update);
      ticker = (time: number) => instance?.raf(time * 1000);
      gsapLib.ticker.add(ticker);
      gsapLib.ticker.lagSmoothing(0);
    })();

    return () => {
      disposed = true;
      if (gsapLib && ticker) gsapLib.ticker.remove(ticker);
      instance?.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
