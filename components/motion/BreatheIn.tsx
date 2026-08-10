"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface BreatheInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: "div" | "p";
}

const BREATHE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * A slow scale+opacity settle, not a slide — content is already in place
 * and simply comes into focus, the way a held breath releases. Reserved for
 * quiet supporting copy that follows a MaskReveal headline, so the two
 * beats read as two different things happening, not the same motion twice.
 */
export function BreatheIn({
  children,
  className,
  delay = 0,
  duration = 1.3,
  as = "p",
}: BreatheInProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as === "p" ? motion.p : motion.div;

  if (prefersReducedMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: BREATHE_EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}
