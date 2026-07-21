"use client";

import { useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";

// Deliberately restrained (product vision §09/§10 — no bouncy hover scale,
// no theatrics): a couple of degrees of tilt reads as considered, not
// gimmicky. Mouse-only — touch devices have no hover state to tilt from.
const TILT_RANGE_DEG = 5;
const SPRING = { stiffness: 200, damping: 22, mass: 0.4 };

/**
 * Pointer-tracked 3D tilt for cards (Phase 1c enhancement — CSS/GSAP-driven,
 * no WebGL, distinct from the Phase 2 handcrafted 3D hero). Returns motion
 * values to spread onto a `motion.div`'s `style`, plus the pointer handlers
 * that drive them. A no-op under prefers-reduced-motion or on touch input.
 */
export function useTilt() {
  const prefersReducedMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [TILT_RANGE_DEG, -TILT_RANGE_DEG]), SPRING);
  const rotateY = useSpring(useTransform(px, [0, 1], [-TILT_RANGE_DEG, TILT_RANGE_DEG]), SPRING);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  }

  function onPointerLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return { rotateX, rotateY, onPointerMove, onPointerLeave };
}
