import { getTranslations } from "next-intl/server";

import { PageIntro } from "@/components/marketing/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialCard } from "@/components/tours/EditorialCard";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { getJourneys } from "@/lib/content";

/**
 * Custom Itinerary is deliberately not a destination hub — there's no place
 * to show a curated activity list for. Instead it's a concierge planning
 * page: seven journey archetypes, then a closing "tell us, don't fill in a
 * form" section ending in the "Design My Journey" CTA. Same PageIntro/
 * Reveal/EditorialCard vocabulary as every other page.
 */
export async function CustomItineraryConcierge() {
  const t = await getTranslations("customItinerary");
  const tj = await getTranslations("journeys");
  const journeys = getJourneys();

  return (
    <>
      <PageIntro eyebrow={t("eyebrow")} headline={t("headline")} intro={t("intro")} />

      <section className="mood-sage">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal>
            <h2 className="text-center font-serif text-2xl text-bone">
              {t("journeysHeading")}
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journeys.map((journey, index) => (
              <EditorialCard
                key={journey.slug}
                href={`/tours/custom-itinerary/${journey.slug}`}
                title={tj(`${journey.slug}.title`)}
                hook={tj(`${journey.slug}.hook`)}
                revealIndex={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mood-earth">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-bone/80">
              {t("conciergeHeading")}
            </p>
            <p className="mt-4 text-bone/80">{t("conciergeText")}</p>
            <div className="mt-8">
              <WhatsAppButton
                message={t("whatsappMessage")}
                placement="inline"
                label={t("ctaLabel")}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
