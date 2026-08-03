"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Same small-ring-that-expands-over-links language as the original
// Hero-only cursor, now sitewide (product ask — "samain dengan yang di
// hero", the cursor should read the same everywhere, not just there).
// mix-blend-difference (instead of a fixed color) is what makes one ring
// read correctly over both the site's light ivory sections and its dark
// forest/cinematic ones, since Hero's plain white ring only worked against
// its own dark photo.
const INTERACTIVE_SELECTOR = "a, button, input, textarea, select, [role='button'], [data-cursor-expand]";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false, expanded: false });

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);
    // Hides the native OS cursor sitewide only once this effect confirms a
    // fine pointer — see the matching html.custom-cursor rule in
    // globals.css. Never done via a static class, so touch devices (and
    // any pre-hydration paint) always keep a real, visible cursor.
    document.documentElement.classList.add("custom-cursor");

    function handleMove(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const expanded = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setCursor((c) => ({ ...c, x: event.clientX, y: event.clientY, expanded }));
    }
    function handleEnter() {
      setCursor((c) => ({ ...c, active: true }));
    }
    function handleLeave() {
      setCursor((c) => ({ ...c, active: false }));
    }

    window.addEventListener("mousemove", handleMove);
    document.documentElement.addEventListener("mouseenter", handleEnter);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden rounded-full border border-white mix-blend-difference sm:block"
      animate={{
        x: cursor.x - (cursor.expanded ? 22 : 6),
        y: cursor.y - (cursor.expanded ? 22 : 6),
        width: cursor.expanded ? 44 : 12,
        height: cursor.expanded ? 44 : 12,
        opacity: cursor.active ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
    />
  );
}
