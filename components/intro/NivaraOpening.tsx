"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { gsap } from "@/lib/gsap";

const SESSION_KEY = "nivara-opening-seen";
const FILTER_ID = "nivara-ink-bloom";

// Everything runs on the sine family — the gentlest curves GSAP ships —
// so nothing in the sequence accelerates or decelerates sharply enough to
// read as "engineered."
const EASE_SOFT_OUT = "sine.out";
const EASE_SOFT_INOUT = "sine.inOut";

const HOLD_EMPTY_MS = 400;
const DOT_APPEAR = 0.35;
const BLOOM_DUR = 1.4;
const TEXT_EMERGE_DUR = 0.6;
const RESOLVE_DUR = 2.8;
const WORD_HOLD = 1.9;
const DISSOLVE_DUR = 1.2;

// feDisplacementMap scale (px) and feTurbulence baseFrequency the wordmark
// starts at — high enough that the letters read as an unreadable, wet ink
// mass, with a low enough frequency that the distortion reads as large
// organic blobs rather than fine static-like grain — and settles to (0 /
// a subtler frequency) as it dries into crisp type. Driven by a plain
// tweened object rather than GSAP's attr plugin, since baseFrequency is a
// two-number string, not a single interpolatable value.
const DISTORT_START = { scale: 115, freq: 0.010 };
const DISTORT_END = { scale: 0, freq: 0.006 };
// The wordmark itself is also slightly less opaque while wet, settling to
// fully solid as it dries — ink gaining density, not just losing blur.
const WET_OPACITY = 0.78;
const DRY_OPACITY = 1;

/**
 * The signature opening moment for the homepage — an ink bloom, not a
 * construction sequence. The ground is the site's one brand terracotta
 * (`.opening-bg`, the same gradient every section below uses) from the very
 * first frame, so there's no separate "intro palette" handing off to a
 * differently-colored site. A drop of cream ink lands, blooms into a soft
 * stain, and the wordmark emerges inside that stain already wet — letters
 * distorted into an organic, liquid mass via an SVG turbulence/displacement
 * filter — then dries into crisp typography as the stain recedes. Plays
 * once per browser session; skipped entirely under prefers-reduced-motion,
 * same convention as `Reveal`.
 */
export function NivaraOpening() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const startTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [skip, setSkip] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();

  // Deciding whether to skip runs in a *layout* effect, not a plain effect,
  // and — critically — the component below never returns null while this
  // is still unresolved. Previously it returned null until this ran, which
  // meant the server-rendered (and pre-hydration) HTML had no overlay in it
  // at all: on any real network delay before JS loaded, visitors saw the
  // homepage itself first and the ink-bloom only arrived after ("website
  // udah keliatan, baru opening" — reported bug). Now the overlay is part
  // of the very first paint unconditionally, and this effect only ever
  // decides how it resolves from there — instantly for a skip, animated
  // for a first view — never whether it exists.
  useLayoutEffect(() => {
    const alreadySeen = sessionStorage.getItem(SESSION_KEY);
    if (alreadySeen || prefersReducedMotion) {
      setSkip(true);
      setDone(true);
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
    if (!wordRef.current || !dotRef.current || !haloRef.current || !overlayRef.current) return;

    const distortion = { ...DISTORT_START };
    displacementRef.current?.setAttribute("scale", String(distortion.scale));
    turbulenceRef.current?.setAttribute(
      "baseFrequency",
      `${distortion.freq} ${distortion.freq * 2.2}`
    );

    gsap.set(dotRef.current, { opacity: 0, scale: 0 });
    gsap.set(haloRef.current, { opacity: 0, scale: 0.15 });
    gsap.set(wordRef.current, { opacity: 0 });

    const tl = gsap.timeline({ paused: true, onComplete: finish });
    tlRef.current = tl;

    // 1. A single drop of ink lands — a small dot appearing, alone, before
    // anything else happens.
    tl.to(dotRef.current, { opacity: 1, scale: 1, duration: DOT_APPEAR, ease: EASE_SOFT_OUT });

    // 2. It blooms into a soft stain — the dot dissolving into the halo as
    // it spreads across the paper.
    const bloomStart = tl.duration() - DOT_APPEAR * 0.4;
    tl.to(
      dotRef.current,
      { opacity: 0, scale: 2.5, duration: BLOOM_DUR * 0.5, ease: EASE_SOFT_INOUT },
      bloomStart
    );
    tl.to(
      haloRef.current,
      { opacity: 0.28, scale: 1, duration: BLOOM_DUR, ease: EASE_SOFT_OUT },
      bloomStart
    );

    // 3. The wordmark emerges inside the stain while it's still wet — full
    // distortion, an organic ink mass rather than legible type, and not
    // yet fully saturated.
    const emergeStart = tl.duration() - BLOOM_DUR * 0.35;
    tl.to(
      wordRef.current,
      { opacity: WET_OPACITY, duration: TEXT_EMERGE_DUR, ease: EASE_SOFT_OUT },
      emergeStart
    );

    // 4. It dries into crisp typography — the displacement filter resolves
    // to zero, the ink gains full density, and the stain recedes, all
    // settling together.
    const resolveStart = tl.duration();
    tl.to(
      distortion,
      {
        scale: DISTORT_END.scale,
        freq: DISTORT_END.freq,
        duration: RESOLVE_DUR,
        ease: EASE_SOFT_INOUT,
        onUpdate: () => {
          displacementRef.current?.setAttribute("scale", String(distortion.scale));
          turbulenceRef.current?.setAttribute(
            "baseFrequency",
            `${distortion.freq} ${distortion.freq * 2.2}`
          );
        },
      },
      resolveStart
    );
    tl.to(
      wordRef.current,
      { opacity: DRY_OPACITY, duration: RESOLVE_DUR, ease: EASE_SOFT_INOUT },
      resolveStart
    );
    tl.to(
      haloRef.current,
      { opacity: 0, scale: 1.35, duration: RESOLVE_DUR, ease: EASE_SOFT_INOUT },
      resolveStart
    );

    // 5. Hold the completed wordmark — the signature moment, left alone on
    // screen long enough to actually register.
    tl.to({}, { duration: WORD_HOLD });

    // 6. The whole overlay dissolves as one unit to reveal the homepage —
    // header included — already sitting in its resting state underneath.
    tl.to(overlayRef.current, { opacity: 0, duration: DISSOLVE_DUR, ease: EASE_SOFT_INOUT });

    startTimerRef.current = setTimeout(() => tl.play(), HOLD_EMPTY_MS);

    return () => {
      if (startTimerRef.current) clearTimeout(startTimerRef.current);
      tlRef.current?.kill();
    };
  }, [skip]);

  // Gate on `done` only — see the layout effect above for why. While `skip`
  // is still unresolved (or resolved to `false`, still playing), the
  // overlay stays mounted and covering the page.
  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      onClick={finish}
      className="opening-bg fixed inset-0 z-[999] flex h-dvh w-full items-center justify-center overflow-hidden"
    >
      {/* The turbulence/displacement filter that gives the wordmark its
          wet, organic ink edge — referenced via CSS filter: url(#id) on
          the plain HTML wordmark below, not applied to SVG content. */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <filter id={FILTER_ID} x="-75%" y="-75%" width="250%" height="250%">
          <feTurbulence
            ref={turbulenceRef}
            type="fractalNoise"
            baseFrequency={`${DISTORT_START.freq} ${DISTORT_START.freq * 2.2}`}
            numOctaves={3}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            ref={displacementRef}
            in="SourceGraphic"
            in2="noise"
            scale={DISTORT_START.scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {/* A radial-gradient glow, not a solid circle + `blur()` — some mobile
          browsers clip a blurred element's soft edge to its own box instead
          of letting it fade past it, which showed up as a visible hard-
          edged square on phones ("kotak di tengah layar"). A gradient
          fades to transparent by construction, so there's no blur-filter
          compositing to go wrong. */}
      <div
        ref={haloRef}
        className="pointer-events-none absolute h-[70vmax] w-[70vmax] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--bone) / 0.9) 0%, hsl(var(--bone) / 0) 70%)",
        }}
      />
      <div ref={dotRef} className="pointer-events-none absolute h-2.5 w-2.5 rounded-full bg-bone opacity-0" />

      <div
        ref={wordRef}
        style={{ filter: `url(#${FILTER_ID})` }}
        className="font-serif text-[clamp(2.5rem,8vw,5rem)] font-medium leading-none text-bone opacity-0"
      >
        NIVARA
      </div>
    </div>
  );
}
