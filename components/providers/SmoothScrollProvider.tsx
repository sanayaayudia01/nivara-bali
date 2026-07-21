"use client";

import Lenis from "lenis";
import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);

/** The active Lenis instance, or null under prefers-reduced-motion (where
 * Lenis never mounts at all) or before it's finished initializing. Callers
 * that need to scroll programmatically (e.g. the header's Tours anchor)
 * should prefer `lenis.scrollTo(...)` over native `scrollIntoView` — native
 * scrolling fights Lenis's inertia rather than animating through it. */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

/**
 * The signature "premium resort" scroll cadence (product vision — Lenis,
 * globally, across every route). Mounted once in the locale layout.
 *
 * Reduced motion isn't "smoother, but less" here — it's off entirely.
 * Lenis exists purely to add inertia on top of native scrolling; a visitor
 * who has asked for reduced motion gets plain native scroll, full stop,
 * same as if this provider weren't mounted at all.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const instance = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    instance.on("scroll", ScrollTrigger.update);

    const syncLenisToGsapTicker = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(syncLenisToGsapTicker);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    // Locale-specific webfonts can shift layout slightly once they swap in
    // (font-display: swap) — refresh so ScrollTrigger's measured offsets
    // stay accurate after that happens.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(syncLenisToGsapTicker);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
