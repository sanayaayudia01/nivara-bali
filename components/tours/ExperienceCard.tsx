"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import { Reveal } from "@/components/motion/Reveal";
import { CinematicScene } from "@/components/tours/CinematicScene";
import { Link } from "@/i18n/navigation";
import type { ExperienceSlug } from "@/content/experiences";
import { getExperienceScene } from "@/lib/content";
import { useTilt } from "@/lib/motion/useTilt";

interface ExperienceCardProps {
  slug: ExperienceSlug;
  /** Stagger position within a grid — purely cosmetic entrance timing. */
  revealIndex?: number;
  /** Image aspect ratio — varied per card by the grid that renders these
   * (see /tours), so the masonry reads as a curated Pinterest-style layout
   * rather than a uniform row of identical tiles. */
  imageAspectClassName?: string;
}

export function ExperienceCard({
  slug,
  revealIndex = 0,
  imageAspectClassName = "aspect-[4/3]",
}: ExperienceCardProps) {
  const t = useTranslations("experiences");
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt();
  // null for Custom Itinerary (no fixed place) — falls back to the
  // original photo-free layout rather than generating a placeholder image.
  const scene = getExperienceScene(slug);

  return (
    <Reveal delay={Math.min(revealIndex * 0.08, 0.4)} className="mb-6 break-inside-avoid">
      <Link
        href={`/tours/${slug}`}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group block [perspective:1000px]"
      >
        <motion.div
          style={{ rotateX, rotateY }}
          className="overflow-hidden border border-border/70 transition-colors duration-300 hover:border-gold/60"
        >
          {scene ? (
            <CinematicScene
              image={scene.image}
              alt={`${t(`${slug}.title`)} — ${t(`${slug}.hook`)}`}
              hasWater={scene.hasWater}
              variant="card"
              priority={revealIndex === 0}
              className={imageAspectClassName}
            />
          ) : null}
          <div className="bg-black/10 p-6 backdrop-blur-sm">
            <span className="font-mono text-xs uppercase tracking-widest text-bone/80">
              {t(`${slug}.category`)}
            </span>
            <h3 className="mt-3 font-serif text-2xl text-bone">{t(`${slug}.title`)}</h3>
            <p className="mt-2 text-sm text-bone/70">{t(`${slug}.hook`)}</p>
            <span className="mt-4 inline-block text-xs uppercase tracking-wide text-bone/50 transition-colors group-hover:text-gold">
              →
            </span>
          </div>
        </motion.div>
      </Link>
    </Reveal>
  );
}
