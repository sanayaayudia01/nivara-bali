"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger offset in seconds — used when several Reveals sit in one grid. */
  delay?: number;
  /** Starting vertical offset in px before the entrance settles to 0. */
  y?: number;
  /** Wrapping element — "li" keeps list semantics intact when revealing
   * individual list items instead of defaulting to a div inside a ul. */
  as?: "div" | "li";
}

/**
 * Quiet, once-only scroll entrance for content sections and cards (product
 * vision §09/§10 — restraint is the luxury signal, never a bouncy or
 * attention-seeking reveal). Under prefers-reduced-motion the content is
 * simply present from the start, not a slowed-down version of the motion.
 */
export function Reveal({ children, className, delay = 0, y = 16, as = "div" }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  const MotionTag = as === "li" ? motion.li : motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
