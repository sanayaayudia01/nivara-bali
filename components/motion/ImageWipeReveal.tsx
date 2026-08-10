"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ImageWipeRevealProps {
  /** The photograph — a Next <Image fill .../>, placed inside the (taller,
   * when parallax is on) moving layer. */
  children: ReactNode;
  /** Captions/labels that sit on top of the photo but must stay put — kept
   * out of the parallax layer so they don't drift with the image. */
  overlay?: ReactNode;
  className?: string;
  /** Curtain color — should match the ground it's revealing the photo onto. */
  curtainClassName?: string;
  /** Which edge the reveal proceeds from. */
  revealFrom?: "left" | "right";
  delay?: number;
  parallax?: boolean;
}

/**
 * The photographic half of the site's two-part motion language (see
 * MaskReveal for the readable-content half): a solid curtain the same
 * color as the surrounding ground retreats to uncover the photo, rather
 * than the photo fading or sliding in on its own — the image reads as
 * something that was already there, briefly hidden. Once revealed, a slow
 * scroll-linked parallax (GSAP ScrollTrigger, GPU transform only) gives the
 * photo real depth against the page moving past it.
 */
export function ImageWipeReveal({
  children,
  overlay,
  className,
  curtainClassName = "bg-[#F7F4EF]",
  revealFrom = "left",
  delay = 0,
  parallax = true,
}: ImageWipeRevealProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;
    const frame = frameRef.current;
    const layer = layerRef.current;
    const curtain = curtainRef.current;
    if (!frame) return;

    const ctx = gsap.context(() => {
      if (curtain) {
        gsap.set(curtain, {
          transformOrigin: revealFrom === "left" ? "right center" : "left center",
        });
        gsap.to(curtain, {
          scaleX: 0,
          duration: 1.1,
          delay,
          ease: "expo.inOut",
          scrollTrigger: { trigger: frame, start: "top 85%", once: true },
        });
      }

      if (parallax && layer) {
        gsap.fromTo(
          layer,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.6 },
          }
        );
      }
    }, frame);

    return () => ctx.revert();
  }, [prefersReducedMotion, parallax, revealFrom, delay]);

  return (
    <div ref={frameRef} className={cn("relative overflow-hidden", className)}>
      <div
        ref={layerRef}
        className={parallax ? "absolute inset-x-0 -inset-y-[8%]" : "absolute inset-0"}
      >
        {children}
      </div>

      {overlay}

      {!prefersReducedMotion ? (
        <div
          ref={curtainRef}
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0 z-10", curtainClassName)}
        />
      ) : null}
    </div>
  );
}
