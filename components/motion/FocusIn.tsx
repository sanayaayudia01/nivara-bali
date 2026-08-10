"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface FocusInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: "div" | "h2";
}

/**
 * Used exactly once — the single heading that bridges the homepage's quiet
 * editorial sections into the dark cinematic scroll journey. Content starts
 * slightly oversized and out of focus and racks sharp as it scrolls in,
 * literally enacting "coming into focus" right before the dive — a
 * transition beat, not a reusable reveal.
 */
export function FocusIn({ children, className, delay = 0, duration = 1.6, as = "div" }: FocusInProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as === "h2" ? motion.h2 : motion.div;

  if (prefersReducedMotion) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Tag
      initial={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
}
