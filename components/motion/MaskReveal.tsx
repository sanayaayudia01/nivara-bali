"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  /** "mount" plays immediately (Hero, above the fold) — "inView" waits for
   * scroll (everything below the fold). Never both, so nothing plays twice. */
  trigger?: "mount" | "inView";
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
}

// A slow, decisive expo-out — content arrives once and settles, no bounce,
// no overshoot. Distinct from Reveal's ease (which is tuned for a much
// shorter opacity fade) since a mask-reveal reads "heavier" at the same
// duration and wants more time to feel unhurried rather than snappy.
const MASK_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

/**
 * Editorial line/paragraph reveal — content slides up from behind a hard
 * clip, as if emerging from underneath the fold, rather than materializing
 * via opacity. A deliberate callback to the homepage opening's ink-bloom
 * wordmark (NivaraOpening): everything readable on this page "arrives"
 * the same way type does — already there, just uncovered — instead of
 * fading into existence. Used for headlines/paragraphs; see MagneticCta
 * for the parallel language used on actionable elements (a drawn-in
 * border instead of a mask).
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  duration = 1.1,
  trigger = "inView",
  as = "div",
}: MaskRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Wrapper = as;

  if (prefersReducedMotion) {
    return <Wrapper className={className}>{children}</Wrapper>;
  }

  const motionProps =
    trigger === "mount"
      ? { initial: { y: "100%" }, animate: { y: "0%" } }
      : {
          initial: { y: "100%" },
          whileInView: { y: "0%" },
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <Wrapper className="overflow-hidden">
      {/* Always a <span>, never a <div> — as can be "p", and a block-level
          div nested inside a <p> is invalid HTML (and a React hydration
          error). "block" makes the span behave like one for the translateY
          clip to work. */}
      <motion.span
        {...motionProps}
        transition={{ duration, delay, ease: MASK_EASE }}
        className={cn("block", className)}
      >
        {children}
      </motion.span>
    </Wrapper>
  );
}
