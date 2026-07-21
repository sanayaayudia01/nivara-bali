"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { gsap } from "@/lib/gsap";

const SESSION_KEY = "nivara-opening-seen";

const LETTERS = ["N", "I", "V", "A", "R", "A"];

const LINE_WIDTH = 200; // px — the opening beat's line width (product ask, literal)
const LINE_THICKNESS = 2; // px, the line/segments' resting "thin" height
const SEGMENT_WIDTH = 3; // px, each segment's constant width (never scales horizontally)
const BEAM_HEIGHT_RATIO = 0.66; // segment's grown height, relative to the wordmark's font-size

// Everything runs on the sine family — the gentlest curves GSAP ships,
// deliberately chosen over power2/power3 so nothing in the sequence
// accelerates or decelerates sharply enough to read as "engineered."
const EASE_SOFT_OUT = "sine.out";
const EASE_SOFT_INOUT = "sine.inOut";
const EASE_RESOLVE = "sine.in";

const HOLD_EMPTY_MS = 700;
const LINE_APPEAR = 0.6;
const LINE_HOLD = 1.7;
const ASSEMBLE_DUR = 1.7;
const ASSEMBLE_STAGGER = 0.13;
const SWAP_DUR = 0.3;
const WORD_HOLD = 2.0;
const DISSOLVE_DUR = 1.1;

type Rect = { left: number; top: number; width: number; height: number };

function readRect(el: Element): Rect {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

/**
 * The signature opening moment for the homepage — a standalone cinematic
 * intro, deliberately NOT wired to the header/navbar (product ask: the
 * navbar "appears separately," the opening never morphs into it). Uses the
 * site's own background/paper and text/charcoal — no distinct intro
 * palette — so nothing changes when the overlay dissolves away. Plays once
 * per browser session; skipped entirely under prefers-reduced-motion, same
 * convention as `Reveal` (components/motion/Reveal.tsx).
 *
 * One GSAP timeline, four unhurried beats: a single hairline appears and
 * holds; it splits into six segments that drift to each letter's measured
 * position, narrow into a thin beam and grow to full height, then swap
 * (crossfade, never a draw/type/morph) for the real glyph the instant they
 * arrive; the completed "NIVARA" holds; then the whole overlay dissolves
 * as one unit — background and wordmark fading together — to reveal the
 * homepage (header included) underneath, already in its resting state.
 */
export function NivaraOpening() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const segmentRefs = useRef<Array<HTMLDivElement | null>>([]);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const startTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [skip, setSkip] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem(SESSION_KEY);
    if (alreadySeen || prefersReducedMotion) {
      setSkip(true);
      return;
    }
    sessionStorage.setItem(SESSION_KEY, "1");
    setSkip(false);
  }, [prefersReducedMotion]);

  const isPlaying = skip === false && !done;

  useEffect(() => {
    if (!isPlaying) return;

    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [isPlaying, lenis]);

  function finish() {
    tlRef.current?.kill();
    if (startTimerRef.current) clearTimeout(startTimerRef.current);
    setDone(true);
  }

  // Escape hatch — click, tap, or any key ends the moment immediately. Not
  // a visible control, just a considerate way out for anyone who'd rather
  // not wait.
  useEffect(() => {
    if (!isPlaying) return;
    window.addEventListener("keydown", finish);
    return () => window.removeEventListener("keydown", finish);
  }, [isPlaying]);

  useLayoutEffect(() => {
    if (skip !== false) return;
    let cancelled = false;

    async function run() {
      await document.fonts?.ready;
      if (cancelled) return;
      if (!wordRef.current || !overlayRef.current) return;

      // --- Measure ------------------------------------------------------
      // Word box, at its natural (untransformed) centered position.
      const wordRect = readRect(wordRef.current);
      const letterRects = letterRefs.current.map((el) => (el ? readRect(el) : null));

      const localWordCenterX = wordRect.width / 2;
      const localWordCenterY = wordRect.height / 2;
      const fontSize = parseFloat(getComputedStyle(wordRef.current).fontSize || "64");
      const beamHeight = fontSize * BEAM_HEIGHT_RATIO;
      const thinScaleY = LINE_THICKNESS / beamHeight;

      // --- Position each segment at its FINAL resting spot (under its
      // letter's center, sized as a thin 3px-wide beam), then gsap.set an
      // initial transform that both displaces AND reshapes it back into a
      // flat ~33px slice of the 200px line — so at rest the six segments
      // sit edge to edge and read as one continuous bar, not six dots.
      // The tween always animates back to the identity transform (x:0,
      // scaleX:1, scaleY:1) — only the starting offset/scale varies per
      // segment.
      const sliceWidth = LINE_WIDTH / LETTERS.length;
      LETTERS.forEach((_, i) => {
        const seg = segmentRefs.current[i];
        const letterRect = letterRects[i];
        if (!seg || !letterRect) return;

        const letterCenterX = letterRect.left - wordRect.left + letterRect.width / 2;
        seg.style.left = `${letterCenterX - SEGMENT_WIDTH / 2}px`;
        seg.style.top = `${localWordCenterY - beamHeight / 2}px`;
        seg.style.width = `${SEGMENT_WIDTH}px`;
        seg.style.height = `${beamHeight}px`;

        const sliceCenterX = localWordCenterX - LINE_WIDTH / 2 + (i + 0.5) * sliceWidth;
        gsap.set(seg, {
          x: sliceCenterX - letterCenterX,
          scaleX: sliceWidth / SEGMENT_WIDTH,
          scaleY: thinScaleY,
          opacity: 0,
        });
      });

      gsap.set(letterRefs.current, { opacity: 0 });
      gsap.set(wordRef.current, {
        x: window.innerWidth / 2 - wordRect.left - wordRect.width / 2,
        y: window.innerHeight / 2 - wordRect.top - wordRect.height / 2,
      });

      // --- Build the timeline ---------------------------------------------
      const tl = gsap.timeline({ paused: true, onComplete: finish });
      tlRef.current = tl;

      // 1. The line appears — a gentle emergence into visibility, never a
      // horizontal fill (that would read as a loading bar) — and holds,
      // giving the moment room to breathe before anything else happens.
      tl.to(segmentRefs.current, { opacity: 1, duration: LINE_APPEAR, ease: EASE_SOFT_OUT }).to(
        {},
        { duration: LINE_HOLD }
      );

      // 2. Assembly — each segment drifts to its letter's position, narrows
      // into a thin beam and grows to full height; the instant it arrives,
      // it swaps (crossfade, not a draw/type/morph) for the real glyph
      // underneath. Long, soft, staggered — each letter should feel like
      // it arrives in its own unhurried moment, not on a fixed beat.
      const assembleStart = tl.duration();
      LETTERS.forEach((_, i) => {
        const seg = segmentRefs.current[i];
        const letter = letterRefs.current[i];
        if (!seg || !letter) return;
        const segStart = assembleStart + i * ASSEMBLE_STAGGER;
        tl.to(
          seg,
          { x: 0, scaleX: 1, scaleY: 1, duration: ASSEMBLE_DUR, ease: EASE_SOFT_INOUT },
          segStart
        );
        const swapAt = segStart + ASSEMBLE_DUR - SWAP_DUR * 0.6;
        tl.to(seg, { opacity: 0, duration: SWAP_DUR, ease: EASE_RESOLVE }, swapAt);
        tl.to(letter, { opacity: 1, duration: SWAP_DUR, ease: EASE_SOFT_OUT }, swapAt);
      });

      // 3. Hold the completed wordmark — the signature moment, left alone
      // on screen long enough to actually register.
      tl.to({}, { duration: WORD_HOLD });

      // 4. The whole overlay dissolves as one unit (background and
      // wordmark fade together, since the wordmark is a child of the
      // overlay) to reveal the homepage — header included — already
      // sitting in its resting state underneath. Deliberately NOT a FLIP
      // into the header logo: the opening is a standalone moment, not a
      // construction of the navbar.
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: DISSOLVE_DUR,
        ease: EASE_SOFT_INOUT,
      });

      startTimerRef.current = setTimeout(() => tl.play(), HOLD_EMPTY_MS);
    }

    run();

    return () => {
      cancelled = true;
      if (startTimerRef.current) clearTimeout(startTimerRef.current);
      tlRef.current?.kill();
    };
  }, [skip]);

  if (skip !== false || done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      onClick={finish}
      className="fixed inset-0 z-[999] overflow-hidden bg-paper"
    >
      <div
        ref={wordRef}
        className="fixed left-0 top-0 inline-flex items-baseline gap-[0.14em] whitespace-nowrap font-serif text-[clamp(2.75rem,9vw,6rem)] leading-none text-charcoal"
      >
        {LETTERS.map((letter, i) => (
          <span
            key={i}
            ref={(el) => {
              letterRefs.current[i] = el;
            }}
            className="relative inline-block opacity-0"
          >
            {letter}
          </span>
        ))}
        {LETTERS.map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              segmentRefs.current[i] = el;
            }}
            className="absolute bg-charcoal opacity-0"
          />
        ))}
      </div>
    </div>
  );
}
