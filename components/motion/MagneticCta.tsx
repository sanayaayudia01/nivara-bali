"use client";

import { Slot } from "@radix-ui/react-slot";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type MouseEvent, type ReactElement } from "react";

const MASK_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];
const MotionSlot = motion.create(Slot);

interface MagneticCtaProps {
  /** A single interactive element (an <a> or a next-intl <Link>) — this
   * component attaches motion behavior to it via Slot rather than wrapping
   * it in an extra DOM node, so the original href/onClick/target all keep
   * working untouched. */
  children: ReactElement;
  delay?: number;
  duration?: number;
  trigger?: "mount" | "inView";
}

/**
 * The site's language for "actionable elements" — a parallel to MaskReveal,
 * which is reserved for readable content. Two things happen here, neither
 * a fade: the button's box uncovers itself from the center outward (an
 * aperture opening, not appearing), and once resting, it leans very
 * slightly toward the cursor on hover. Used exactly twice — the Hero CTA
 * and the homepage's closing CTA — deliberately the same primitive both
 * times, since the closing section is written as a considered bookend to
 * the Hero, not a new idea.
 */
export function MagneticCta({
  children,
  delay = 0,
  duration = 1,
  trigger = "inView",
}: MagneticCtaProps) {
  const ref = useRef<HTMLElement>(null);
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;
    setPull({ x: relX * 0.22, y: relY * 0.35 });
  }

  function handleMouseLeave() {
    setPull({ x: 0, y: 0 });
  }

  if (prefersReducedMotion) {
    return children;
  }

  const clipInitial = { clipPath: "inset(50% 50% 50% 50%)" };
  const clipTarget = { clipPath: "inset(0% 0% 0% 0%)" };
  const transition = {
    x: { type: "spring" as const, stiffness: 150, damping: 14, mass: 0.4 },
    y: { type: "spring" as const, stiffness: 150, damping: 14, mass: 0.4 },
    clipPath: { duration, delay, ease: MASK_EASE },
  };

  if (trigger === "mount") {
    return (
      <MotionSlot
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ ...clipInitial, x: 0, y: 0 }}
        animate={{ ...clipTarget, x: pull.x, y: pull.y }}
        transition={transition}
        style={{ willChange: "transform, clip-path" }}
      >
        {children}
      </MotionSlot>
    );
  }

  return (
    <MotionSlot
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ ...clipInitial, x: 0, y: 0 }}
      whileInView={clipTarget}
      animate={{ x: pull.x, y: pull.y }}
      viewport={{ once: true, margin: "-40px" }}
      transition={transition}
      style={{ willChange: "transform, clip-path" }}
    >
      {children}
    </MotionSlot>
  );
}
