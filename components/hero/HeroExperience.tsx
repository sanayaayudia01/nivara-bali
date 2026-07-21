"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { SCENE_PARTICLES } from "@/lib/motion/scene-particles";

const HERO_IMAGE = "/images/hero/Hero.png";

/**
 * The hero — one full-viewport cinematic photograph, not a destination
 * carousel (product ask — destination discovery now happens further down,
 * in the "Where we can take you" grid, not as a scroll-driven story pinned
 * to the hero). The only motion here is ambient and looping: a slow Ken
 * Burns breathe on the image, a warm light sweeping across it, and a
 * handful of soft motes drifting through the frame — three independent
 * layers for a sense of depth, entirely time-based, never tied to scroll.
 *
 * Everything in this file is opted out entirely under prefers-reduced-
 * motion (not slowed down, not simplified — absent), same convention as
 * the rest of the site.
 */
export function HeroExperience() {
  const t = useTranslations("hero");
  const tMetadata = useTranslations("metadata");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex h-svh items-center justify-center overflow-hidden text-center"
    >
      {/* The three ambient layers below are always rendered — never
          React-conditional on prefers-reduced-motion, since that hook
          resolves differently on the server (always false) than on a
          client that actually has it enabled, which produced a genuine
          hydration mismatch here. Instead the animations themselves are
          disabled via the `@media (prefers-reduced-motion: reduce)` rule
          in globals.css, which the server and client agree on identically
          — a plain CSS media query, not a JS branch. */}
      <div className="absolute inset-0">
        <div className="animate-scene-zoom relative h-full w-full">
          <Image
            src={HERO_IMAGE}
            alt={tMetadata("ogImageAlt")}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="animate-scene-sunlight absolute inset-0 opacity-0"
        style={{
          background: "radial-gradient(circle, hsl(var(--gold) / 0.55), transparent 60%)",
          mixBlendMode: "soft-light",
        }}
      />

      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {SCENE_PARTICLES.map((particle, i) => (
          <span
            key={i}
            className="animate-scene-particle absolute rounded-full bg-paper opacity-0 blur-[1px]"
            style={
              {
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
                "--particle-drift-x": `${particle.driftX}px`,
                "--particle-opacity": particle.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Premium dark overlay — heavier toward the bottom, where the
          headline/CTA sit, so the photograph still reads at the top and
          edges. */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-charcoal/30 to-charcoal/60" />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative px-6"
      >
        <h1 className="max-w-xl text-balance font-serif text-4xl font-medium text-paper sm:text-5xl">
          {t("headline")}
        </h1>

        <p className="mx-auto mt-5 max-w-md text-balance text-paper/80">{t("subheadline")}</p>

        <div className="mt-8">
          <WhatsAppButton
            message={t("whatsappMessage")}
            placement="inline"
            variant="glass"
            label={t("ctaLabel")}
            className="border-paper/30 bg-paper/10 text-paper hover:border-paper/45 hover:bg-paper/20"
          />
        </div>
      </motion.div>

      <p className="absolute bottom-8 text-xs uppercase tracking-widest text-paper/60">
        {t("scrollHint")}
      </p>
    </section>
  );
}
