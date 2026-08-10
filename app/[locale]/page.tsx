import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CinematicJourney } from "@/components/journey/CinematicJourney";
import { HeroExperience } from "@/components/hero/HeroExperience";
import { NivaraOpening } from "@/components/intro/NivaraOpening";
import { ScrollToStoredTarget } from "@/components/layout/ScrollToStoredTarget";
import { BreatheIn } from "@/components/motion/BreatheIn";
import { FocusIn } from "@/components/motion/FocusIn";
import { ImageWipeReveal } from "@/components/motion/ImageWipeReveal";
import { MagneticCta } from "@/components/motion/MagneticCta";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { CharterEditorialCard } from "@/components/tours/CharterEditorialCard";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { Link } from "@/i18n/navigation";
import { getCharters } from "@/lib/content";
import { getJourneyChapters } from "@/lib/journey";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const th = await getTranslations("hero");
  const tAbout = await getTranslations("about");
  const tPrivateDriver = await getTranslations("privateDriver");
  const tCommon = await getTranslations("common");
  const charters = getCharters();
  const journeyChapters = getJourneyChapters();

  return (
    <main>
      <NivaraOpening />
      <SetPageWhatsAppContext message={th("whatsappMessage")} />
      <ScrollToStoredTarget />

      <HeroExperience />

      {/* 2026-08-03 homepage refinement — the sections below extend the
          Hero/Opening's quiet editorial language (Warm Ivory / Deep
          Espresso, local arbitrary values, same as Hero) down the page
          rather than dropping straight into the site's existing dark
          "mood" walls. Local to this file only — .mood-sand/sage/clay/earth
          stay untouched in globals.css, so /about, /tours, /private-driver
          etc. keep their current look. CinematicJourney below is left
          entirely alone: it's already a distinct, considered centerpiece,
          not something this pass needed to touch. */}

      {/* Manifesto — text only, no image. A quiet breath on the same paper
          tone as the Hero's palette, between the photograph above and the
          photographic About split below. */}
      <section className="bg-[#F7F4EF] py-28 sm:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <MaskReveal
            as="p"
            duration={0.7}
            className="font-mono text-xs uppercase tracking-[0.32em] text-[#2C2623]/50"
          >
            {t("overviewEyebrow")}
          </MaskReveal>
          <MaskReveal
            as="h2"
            delay={0.12}
            duration={1}
            className="mt-6 text-balance font-serif text-3xl font-normal leading-tight tracking-[-0.01em] text-[#2C2623] sm:text-4xl"
          >
            {t.rich("overviewHeadline", { em: (chunks) => <em className="italic">{chunks}</em> })}
          </MaskReveal>
          <BreatheIn
            delay={0.45}
            duration={1.4}
            className="mx-auto mt-6 max-w-md text-balance leading-relaxed text-[#57514B]"
          >
            {t("overviewParagraph")}
          </BreatheIn>
        </div>
      </section>

      {/* About — full-bleed editorial split, photo one side, ivory text
          block the other (Aman/Kinfolk two-column convention), replacing
          the flat centered mood-sage block. */}
      <section id="about" className="scroll-mt-20 bg-[#F7F4EF]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
          <ImageWipeReveal
            className="h-[420px] lg:h-auto lg:min-h-[640px]"
            curtainClassName="bg-[#F7F4EF]"
            revealFrom="left"
            overlay={
              <span className="pointer-events-none absolute bottom-6 left-6 font-mono text-[11px] uppercase tracking-[0.28em] text-[#F7F4EF]/80 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                Tegalalang, Ubud
              </span>
            }
          >
            <Image
              src="/images/editorial/ubud-terrace-portrait.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="photo-grade object-cover"
            />
          </ImageWipeReveal>
          <div className="flex items-center px-6 py-16 sm:px-10 lg:px-16 lg:py-0">
            <div className="max-w-md">
              <MaskReveal
                as="p"
                duration={0.7}
                className="font-mono text-xs uppercase tracking-[0.32em] text-[#2C2623]/50"
              >
                {tAbout("eyebrow")}
              </MaskReveal>
              <MaskReveal
                as="h2"
                delay={0.15}
                duration={1.1}
                className="mt-6 text-balance font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-[#2C2623] sm:text-4xl"
              >
                {tAbout.rich("headline", { em: (chunks) => <em className="italic">{chunks}</em> })}
              </MaskReveal>
              <BreatheIn delay={0.5} duration={1.3} className="mt-6 leading-relaxed text-[#57514B]">
                {tAbout("dropdownSummary")}
              </BreatheIn>
              <MaskReveal as="div" delay={0.75} duration={0.8} className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 border-b border-[#2C2623]/30 pb-1 text-sm uppercase tracking-widest text-[#2C2623] transition-colors hover:border-[#2C2623]"
                >
                  {tCommon("learnMore")}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </MaskReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Private Driver — a photographic header band (eyebrow/headline over
          a real destination photo, same restrained bottom-only scrim as
          the Hero) followed by the three charters as hairline cards on
          ivory ground, matching the Hero's CTA language. */}
      <section id="private-driver" className="scroll-mt-20">
        <ImageWipeReveal
          className="flex h-[50vh] min-h-[380px] items-end bg-[#2C2623]"
          curtainClassName="bg-[#2C2623]"
          revealFrom="right"
          overlay={
            <>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-12 sm:px-10 lg:px-16">
                <MaskReveal
                  as="p"
                  duration={0.7}
                  className="font-mono text-xs uppercase tracking-[0.32em] text-[#F7F4EF]/70"
                >
                  {tPrivateDriver("eyebrow")}
                </MaskReveal>
                <MaskReveal
                  as="h2"
                  delay={0.15}
                  duration={1.1}
                  className="mt-4 max-w-xl text-balance font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-[#F7F4EF] sm:text-4xl"
                >
                  {tPrivateDriver("headline")}
                </MaskReveal>
              </div>
            </>
          }
        >
          <Image
            src="/images/home/PrivateDriverHero.jpg"
            alt=""
            fill
            sizes="100vw"
            className="photo-grade object-cover"
          />
        </ImageWipeReveal>

        <div className="bg-[#F7F4EF]">
          <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16">
            <div className="grid grid-cols-1 gap-px bg-[#2C2623]/10 sm:grid-cols-3">
              {charters.map((charter, index) => (
                <CharterEditorialCard
                  key={charter.slug}
                  index={index}
                  title={tPrivateDriver(`charters.${charter.slug}.title`)}
                  description={tPrivateDriver(`charters.${charter.slug}.description`)}
                  whatsappMessage={tPrivateDriver(`charters.${charter.slug}.whatsappMessage`)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The transition beat (product ask — "at this exact moment... the
          experience completely transforms"): one quiet heading, then the
          website gives way to the cinematic scroll journey below. Nothing
          else shares this beat — no grid, no cards. The deepest, earthiest
          mood — visually preparing the eye for the dark cinematic dive
          that follows. */}
      <section id="destinations" className="mood-earth scroll-mt-20">
        <div className="mx-auto max-w-2xl px-6 pb-16 pt-24 text-center">
          <FocusIn as="h2" className="text-balance font-serif text-3xl text-bone">
            {t.rich("highlightsHeading", { em: (chunks) => <em className="italic">{chunks}</em> })}
          </FocusIn>
        </div>
      </section>

      <CinematicJourney chapters={journeyChapters} />

      {/* Resurfacing from the cinematic dive — back to the Hero's ivory
          ground and the same hairline ghost-button CTA, a considered
          bookend. */}
      <section className="bg-[#F7F4EF] py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <MagneticCta delay={0.1} duration={0.9}>
            <Link
              href="/tours"
              className="group inline-flex h-[52px] items-center justify-center border border-[#2C2623]/30 bg-transparent px-9 text-xs uppercase tracking-[0.24em] text-[#2C2623] transition-colors duration-700 ease-out hover:border-[#2C2623] hover:bg-[#2C2623] hover:text-[#F7F4EF]"
            >
              {t("highlightsCta")}
            </Link>
          </MagneticCta>
        </div>
      </section>
    </main>
  );
}
