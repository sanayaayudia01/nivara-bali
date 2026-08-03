"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { JourneyChapterMeta } from "@/lib/journey";
import { cn } from "@/lib/utils";

interface CinematicJourneyProps {
  chapters: JourneyChapterMeta[];
}

// How much of each chapter's slot is spent crossfading into/out of its
// neighbors — 0.18 means the fade spans ~36% of the chapter's own scroll
// distance, split evenly between the entering and exiting edges.
const FADE_BAND = 0.18;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Trapezoid crossfade: 0 outside the slot, ramping up/down at each edge,
 * held at 1 through the middle — so adjacent chapters dissolve into one
 * another instead of cutting. `local` is scroll progress measured in
 * "chapters" relative to this chapter's own start (0 = its start, 1 = its
 * end). */
function chapterOpacity(local: number): number {
  if (local <= -FADE_BAND || local >= 1 + FADE_BAND) return 0;
  if (local < FADE_BAND) return clamp01((local + FADE_BAND) / (2 * FADE_BAND));
  if (local > 1 - FADE_BAND) return clamp01((1 + FADE_BAND - local) / (2 * FADE_BAND));
  return 1;
}

export function CinematicJourney({ chapters }: CinematicJourneyProps) {
  const tJourney = useTranslations("journey");
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bgRefs = useRef<Array<HTMLDivElement | null>>([]);
  const charRefs = useRef<Array<HTMLDivElement | null>>([]);
  const textRefs = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          const raw = self.progress * chapters.length;

          chapters.forEach((_, i) => {
            const local = raw - i;
            const opacity = chapterOpacity(local);
            const eased = clamp01(local);

            const layer = layerRefs.current[i];
            if (layer) {
              layer.style.opacity = String(opacity);
              layer.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
            }
            const bg = bgRefs.current[i];
            if (bg) bg.style.transform = `scale(${1.02 + eased * 0.08})`;

            const char = charRefs.current[i];
            if (char) {
              char.style.transform = `translateY(${(1 - eased) * 28}px) scale(${1 + eased * 0.05})`;
            }
            const text = textRefs.current[i];
            if (text) text.style.transform = `translateY(${(1 - opacity) * 16}px)`;
          });

          const nearest = Math.min(chapters.length - 1, Math.max(0, Math.round(raw - 0.5)));
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        },
      });

      return () => trigger.kill();
    }, track);

    return () => ctx.revert();
  }, [prefersReducedMotion, chapters]);

  if (prefersReducedMotion) {
    return (
      <section id="journey" className="relative bg-cafe-noir">
        {chapters.map((chapter, i) => (
          <div key={chapter.key} className="relative flex min-h-[70vh] items-end overflow-hidden">
            <ChapterVisual chapter={chapter} index={i} total={chapters.length} />
            <ChapterText
              chapter={chapter}
              index={i}
              total={chapters.length}
              label={tJourney(`chapters.${chapter.key}.title`)}
              lines={tJourney.raw(`chapters.${chapter.key}.lines`) as string[]}
              cta={tJourney("discoverCta")}
            />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section id="journey" className="relative bg-cafe-noir">
      <div ref={trackRef} style={{ height: `${chapters.length * 100}vh` }} className="relative">
        <div className="sticky top-0 h-svh w-full overflow-hidden">
          {chapters.map((chapter, i) => (
            <div
              key={chapter.key}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <ChapterVisual
                chapter={chapter}
                index={i}
                total={chapters.length}
                bgRef={(el) => {
                  bgRefs.current[i] = el;
                }}
                charRef={(el) => {
                  charRefs.current[i] = el;
                }}
              />
              <ChapterText
                chapter={chapter}
                index={i}
                total={chapters.length}
                textRef={(el) => {
                  textRefs.current[i] = el;
                }}
                label={tJourney(`chapters.${chapter.key}.title`)}
                lines={tJourney.raw(`chapters.${chapter.key}.lines`) as string[]}
                cta={tJourney("discoverCta")}
              />
            </div>
          ))}

          <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex">
            {chapters.map((chapter, i) => (
              <span
                key={chapter.key}
                className={cn(
                  "h-px origin-right transition-all duration-500",
                  i === activeIndex ? "w-10 bg-tan" : "w-6 bg-bone/30"
                )}
              />
            ))}
          </div>

          <p
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-6 text-center text-xs uppercase tracking-[0.3em] text-bone/50 transition-opacity duration-500",
              activeIndex === 0 ? "opacity-100" : "opacity-0"
            )}
          >
            {tJourney("scrollHint")}
          </p>
        </div>
      </div>
    </section>
  );
}

interface ChapterVisualProps {
  chapter: JourneyChapterMeta;
  index: number;
  total: number;
  bgRef?: (el: HTMLDivElement | null) => void;
  charRef?: (el: HTMLDivElement | null) => void;
}

/** The photographic layers of one chapter — environment background, the
 * palette-locked grade, and (once generated) the character foreground
 * layer, bottom-masked so it reads as part of the scene rather than a
 * pasted cutout. Alternates sides per chapter for rhythm. */
function ChapterVisual({ chapter, index, bgRef, charRef }: ChapterVisualProps) {
  return (
    <>
      <div ref={bgRef} className="absolute inset-0">
        {chapter.backgroundImage ? (
          <Image
            src={chapter.backgroundImage}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="photo-grade object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-kombu-green via-cafe-noir to-moss-green" />
        )}
      </div>

      {/* Palette-locked grade — every chapter's atmosphere stays inside
          Café Noir / Kombu Green, never a neutral black scrim. */}
      <div className="absolute inset-0 bg-gradient-to-t from-cafe-noir/80 via-cafe-noir/15 to-kombu-green/25" />

      {chapter.characterImage ? (
        <div
          ref={charRef}
          className={cn(
            "absolute bottom-0 h-[78%] w-[46%] max-w-sm overflow-hidden",
            index % 2 === 0 ? "right-[4%] sm:right-[9%]" : "left-[4%] sm:left-[9%]"
          )}
          style={{
            maskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
          }}
        >
          <Image
            src={chapter.characterImage}
            alt=""
            fill
            sizes="40vw"
            className="photo-grade object-cover object-top"
          />
        </div>
      ) : null}
    </>
  );
}

interface ChapterTextProps {
  chapter: JourneyChapterMeta;
  index: number;
  total: number;
  textRef?: (el: HTMLDivElement | null) => void;
  label: string;
  lines: string[];
  cta: string;
}

function ChapterText({ chapter, index, total, textRef, label, lines, cta }: ChapterTextProps) {
  return (
    <div ref={textRef} className="absolute inset-x-0 bottom-0 px-6 pb-16 sm:px-12 sm:pb-24">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-bone/70">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <h2 className="mt-4 max-w-xl text-balance font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1.05] text-bone">
        {label}
      </h2>
      <p className="mt-4 max-w-sm text-balance font-serif text-lg italic leading-snug text-bone/80">
        {lines.join("  ")}
      </p>
      {/* A real page, not a floating panel — every chapter's "Discover the
          Journey" opens that destination's own Tour page (product ask). */}
      <Link
        href={`/tours/${chapter.experienceSlug}`}
        className="group mt-8 inline-flex items-center gap-2 border-b border-tan/50 pb-1 text-sm uppercase tracking-widest text-bone transition-colors hover:border-tan hover:text-tan"
      >
        {cta}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}
