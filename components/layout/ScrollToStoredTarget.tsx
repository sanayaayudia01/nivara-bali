"use client";

import { useEffect } from "react";

import { useLenis } from "@/components/providers/SmoothScrollProvider";

export const SCROLL_TARGET_STORAGE_KEY = "nivara-scroll-target";

/**
 * Completes a cross-page "scroll to section" navigation: SiteHeader stores
 * the target element id in sessionStorage before routing home (a plain
 * "/#hash" href risks next-intl's locale-prefixing interacting oddly with
 * fragments, so this sidesteps that entirely). Mounted once on the
 * homepage, it reads the stored id after mount and scrolls to it — through
 * Lenis when available, so the motion matches an in-page click instead of
 * a jarring native jump.
 */
export function ScrollToStoredTarget() {
  const lenis = useLenis();

  useEffect(() => {
    const targetId = window.sessionStorage.getItem(SCROLL_TARGET_STORAGE_KEY);
    if (!targetId) return;
    window.sessionStorage.removeItem(SCROLL_TARGET_STORAGE_KEY);

    const el = document.getElementById(targetId);
    if (!el) return;

    const raf = requestAnimationFrame(() => {
      if (lenis) {
        lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [lenis]);

  return null;
}
