import { getTranslations, setRequestLocale } from "next-intl/server";

import { HeroExperience } from "@/components/hero/HeroExperience";
import { NivaraOpening } from "@/components/intro/NivaraOpening";
import { ScrollToStoredTarget } from "@/components/layout/ScrollToStoredTarget";
import { Reveal } from "@/components/motion/Reveal";
import { CharterMiniCard } from "@/components/tours/CharterMiniCard";
import { ExperienceCard } from "@/components/tours/ExperienceCard";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { Link } from "@/i18n/navigation";
import { getCharters, getExperiences } from "@/lib/content";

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
  const experiences = getExperiences();
  const charters = getCharters();

  return (
    <main>
      <NivaraOpening />
      <SetPageWhatsAppContext message={th("whatsappMessage")} />
      <ScrollToStoredTarget />

      <HeroExperience />

      {/* Section rhythm: every section below uses the same symmetric py-24
          (6rem) outer padding, so the gap between any two sections is the
          same considered 12rem beat regardless of which two happen to be
          adjacent — the thing that was previously inconsistent (some
          sections had bottom-only padding relying on their neighbor for
          top spacing, producing an uneven scroll rhythm). */}
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-forest">
            {t("overviewEyebrow")}
          </p>
          <h2 className="mt-5 text-balance font-serif text-3xl text-charcoal">
            {t("overviewHeadline")}
          </h2>
          <p className="mt-5 text-charcoal/70">{t("overviewParagraph")}</p>
        </Reveal>
      </section>

      <section id="about" className="mx-auto max-w-2xl scroll-mt-24 px-6 py-24 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-forest">
            {tAbout("eyebrow")}
          </p>
          <h2 className="mt-5 text-balance font-serif text-3xl text-charcoal">
            {tAbout("headline")}
          </h2>
          <p className="mt-5 text-charcoal/70">{tAbout("dropdownSummary")}</p>
          <Link
            href="/about"
            className="mt-6 inline-block text-sm uppercase tracking-wide text-forest hover:underline"
          >
            {tCommon("learnMore")} →
          </Link>
        </Reveal>
      </section>

      <section
        id="private-driver"
        className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 text-center"
      >
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-forest">
            {tPrivateDriver("eyebrow")}
          </p>
          <h2 className="mt-5 text-balance font-serif text-3xl text-charcoal">
            {tPrivateDriver("headline")}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {charters.map((charter, index) => (
              <CharterMiniCard
                key={charter.slug}
                title={tPrivateDriver(`charters.${charter.slug}.title`)}
                description={tPrivateDriver(`charters.${charter.slug}.description`)}
                whatsappMessage={tPrivateDriver(`charters.${charter.slug}.whatsappMessage`)}
                revealIndex={index}
              />
            ))}
          </div>
        </Reveal>
      </section>

      <section id="destinations" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
        <Reveal>
          <h2 className="text-center font-serif text-2xl text-charcoal">
            {t("highlightsHeading")}
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.slug} slug={experience.slug} revealIndex={index} />
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            href="/tours"
            className="text-sm uppercase tracking-wide text-forest hover:underline"
          >
            {t("highlightsCta")} →
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
