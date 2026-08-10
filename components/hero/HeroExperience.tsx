"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import { MagneticCta } from "@/components/motion/MagneticCta";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { usePathname } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const HERO_IMAGE = "/images/hero/Hero.png";

/**
 * Editorial-luxury hero (2026-08-03 redesign — product ask: "this doesn't
 * feel like a travel website, it feels like a luxury brand"). Palette here
 * is intentionally local — Warm Ivory / Deep Espresso / Olive Moss as
 * arbitrary Tailwind values, not new design tokens — the rest of the site
 * keeps its existing cream/forest system untouched (scope decision: redesign
 * the Hero only, not the site).
 *
 * Motion is a single settle, not a loop: the image scales 102% -> 100% once
 * over 12s, then holds. Headline/subhead/CTA fade up in a 0/300/500ms
 * stagger. No ambient particles or sunlight sweep — removed from the
 * previous version, since they read as "flashy" once the rest of the frame
 * goes this quiet.
 */
export function HeroExperience() {
  const t = useTranslations("hero");
  const tMetadata = useTranslations("metadata");
  const prefersReducedMotion = useReducedMotion();

  const message = t("whatsappMessage");
  const href = buildWhatsAppLink(message);
  const pathname = usePathname();

  return (
    <section
      id="hero"
      // -mt-20/h-[...+5rem] pulls the photo up underneath the 80px sticky
      // header (which is transparent in this exact state — see
      // SiteHeader's isHomeHero) so the image reads edge-to-edge at the
      // true top of the viewport, with the header floating on top of it
      // rather than pushing it down.
      className="relative -mt-20 flex h-[calc(100svh+5rem)] items-end overflow-hidden bg-[#2C2623]"
    >
      {/* Photograph — the entire storytelling element. object-position keeps
          both the temple silhouette (right third) and the horizon glow
          (center) in frame across aspect ratios, so a tall mobile viewport
          never crops away the cliff or the sun the way a plain "center"
          object-position would. */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.02 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src={HERO_IMAGE}
          alt={tMetadata("ogImageAlt")}
          fill
          priority
          sizes="100vw"
          className="photo-grade object-cover object-[66%_42%]"
        />
      </motion.div>

      {/* One restrained scrim, anchored to the bottom third only, so the sky
          and cliff keep their real color — not the full-frame colored wash
          the previous version used. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
      />

      {/* Content block — left-aligned, bottom-anchored, pinned to the same
          1440px content width as the rest of the site. The top ~55% of the
          viewport stays entirely clear of UI. */}
      <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 sm:px-10 md:pb-28 lg:px-16">
        <div>
          <MaskReveal
            as="p"
            trigger="mount"
            duration={0.8}
            className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-[#F7F4EF]/70"
          >
            Nivara Bali
          </MaskReveal>

          {/* Proportions per the 2026-08-03 refinement pass (product ask:
              "the headline currently feels oversized... reduce its visual
              dominance ~20%, the photograph should become the primary focus
              again") — same font family/weight as before, only size/line-
              height/tracking/max-width tuned down. clamp() replaces the old
              breakpoint ladder (text-5xl -> sm/lg/xl) since it already scales
              continuously across viewport widths on its own.

              Motion: the headline arrives as a mask-reveal (sliding up from
              behind the clip) rather than fading — a callback to the
              opening's ink-bloom wordmark, so the first readable line on the
              page "arrives" the same way NIVARA just did. */}
          <MaskReveal
            as="h1"
            trigger="mount"
            duration={1.3}
            delay={0.15}
            className="mt-5 max-w-[720px] text-balance font-serif font-normal leading-[0.95] tracking-[-0.03em] text-[#F7F4EF] text-[clamp(56px,5vw,88px)]"
          >
            {t.rich("headline", { em: (chunks) => <em className="italic">{chunks}</em> })}
          </MaskReveal>

          <MaskReveal
            as="p"
            trigger="mount"
            duration={1.1}
            delay={0.4}
            className="mt-[28px] max-w-[540px] text-balance font-sans text-[18px] leading-[1.8] text-[#F7F4EF]/80"
          >
            {t("subheadline")}
          </MaskReveal>

          {/* CTA: the site's other motion language — a drawn-in box rather
              than a mask-revealed line, since this is the first actionable
              element a visitor meets (see MagneticCta). It also leans very
              slightly toward the cursor on hover. */}
          <div className="mt-[48px]">
            <MagneticCta trigger="mount" delay={0.65} duration={0.9}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ location: pathname, placement: "inline" })}
                className="group inline-flex h-[52px] items-center justify-center border border-[#F7F4EF]/50 bg-transparent px-9 text-xs uppercase tracking-[0.24em] text-[#F7F4EF] transition-colors duration-700 ease-out hover:border-[#F7F4EF] hover:bg-[#2C2623] hover:text-[#F7F4EF]"
              >
                {t("ctaLabel")}
              </a>
            </MagneticCta>
          </div>
        </div>
      </div>

      <span className="sr-only">{t("scrollHint")}</span>
    </section>
  );
}
