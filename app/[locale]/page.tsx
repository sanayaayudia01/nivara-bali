import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CinematicJourney } from "@/components/journey/CinematicJourney";
import { HeroExperience } from "@/components/hero/HeroExperience";
import { NivaraOpening } from "@/components/intro/NivaraOpening";
import { ScrollToStoredTarget } from "@/components/layout/ScrollToStoredTarget";
import { Reveal } from "@/components/motion/Reveal";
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
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-[#2C2623]/50">
              {t("overviewEyebrow")}
            </p>
            <h2 className="mt-6 text-balance font-serif text-3xl font-normal leading-tight tracking-[-0.01em] text-[#2C2623] sm:text-4xl">
              {t.rich("overviewHeadline", { em: (chunks) => <em className="italic">{chunks}</em> })}
            </h2>
            <p className="mx-auto mt-6 max-w-md text-balance leading-relaxed text-[#57514B]">
              {t("overviewParagraph")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* About — full-bleed editorial split, photo one side, ivory text
          block the other (Aman/Kinfolk two-column convention), replacing
          the flat centered mood-sage block. */}
      <section id="about" className="scroll-mt-20 bg-[#F7F4EF]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[420px] lg:h-auto lg:min-h-[640px]">
            <Image
              src="/images/home/OurHome.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="photo-grade object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-16 sm:px-10 lg:px-16 lg:py-0">
            <Reveal className="max-w-md">
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-[#2C2623]/50">
                {tAbout("eyebrow")}
              </p>
              <h2 className="mt-6 text-balance font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-[#2C2623] sm:text-4xl">
                {tAbout.rich("headline", { em: (chunks) => <em className="italic">{chunks}</em> })}
              </h2>
              <p className="mt-6 leading-relaxed text-[#57514B]">{tAbout("dropdownSummary")}</p>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 border-b border-[#2C2623]/30 pb-1 text-sm uppercase tracking-widest text-[#2C2623] transition-colors hover:border-[#2C2623]"
              >
                {tCommon("learnMore")}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Private Driver — a photographic header band (eyebrow/headline over
          a real destination photo, same restrained bottom-only scrim as
          the Hero) followed by the three charters as hairline cards on
          ivory ground, matching the Hero's CTA language. */}
      <section id="private-driver" className="scroll-mt-20">
        <div className="relative flex h-[50vh] min-h-[380px] items-end overflow-hidden bg-[#2C2623]">
          <Image
            src="/images/home/PrivateDriverHero.png"
            alt=""
            fill
            sizes="100vw"
            className="photo-grade object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <Reveal className="relative mx-auto w-full max-w-[1440px] px-6 pb-12 sm:px-10 lg:px-16">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-[#F7F4EF]/70">
              {tPrivateDriver("eyebrow")}
            </p>
            <h2 className="mt-4 max-w-xl text-balance font-serif text-3xl font-normal leading-[1.1] tracking-[-0.01em] text-[#F7F4EF] sm:text-4xl">
              {tPrivateDriver("headline")}
            </h2>
          </Reveal>
        </div>

        <div className="bg-[#F7F4EF]">
          <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-16">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 gap-px bg-[#2C2623]/10 sm:grid-cols-3">
                {charters.map((charter) => (
                  <CharterEditorialCard
                    key={charter.slug}
                    title={tPrivateDriver(`charters.${charter.slug}.title`)}
                    description={tPrivateDriver(`charters.${charter.slug}.description`)}
                    whatsappMessage={tPrivateDriver(`charters.${charter.slug}.whatsappMessage`)}
                  />
                ))}
              </div>
            </Reveal>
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
          <Reveal>
            <h2 className="text-balance font-serif text-3xl text-bone">
              {t.rich("highlightsHeading", { em: (chunks) => <em className="italic">{chunks}</em> })}
            </h2>
          </Reveal>
        </div>
      </section>

      <CinematicJourney chapters={journeyChapters} />

      {/* Resurfacing from the cinematic dive — back to the Hero's ivory
          ground and the same hairline ghost-button CTA, a considered
          bookend. */}
      <section className="bg-[#F7F4EF] py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <Reveal>
            <Link
              href="/tours"
              className="group inline-flex h-[52px] items-center justify-center border border-[#2C2623]/30 bg-transparent px-9 text-xs uppercase tracking-[0.24em] text-[#2C2623] transition-colors duration-700 ease-out hover:border-[#2C2623] hover:bg-[#2C2623] hover:text-[#F7F4EF]"
            >
              {t("highlightsCta")}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
