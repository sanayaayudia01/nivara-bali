import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageIntro } from "@/components/marketing/PageIntro";
import { ExperienceCard } from "@/components/tours/ExperienceCard";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { getExperiences } from "@/lib/content";

// Cycled per card so the grid reads as a curated Pinterest-style masonry
// (varied crops, uneven column bottoms) rather than a uniform row of
// identical tiles (product ask, 2026-08-03 — "aesthetic ala pinterest").
const CARD_ASPECT_CYCLE = ["aspect-[3/4]", "aspect-square", "aspect-[4/3]", "aspect-[4/5]"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "toursIndex" });
  return {
    title: `${t("headline")} · Nivara Bali`,
    description: t("subheadline"),
  };
}

export default async function ToursIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("toursIndex");
  const experiences = getExperiences();

  return (
    <main>
      <SetPageWhatsAppContext message={t("whatsappMessage")} />

      <PageIntro eyebrow={t("eyebrow")} headline={t("headline")} intro={t("subheadline")} />

      <section className="mood-clay">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.slug}
                slug={experience.slug}
                revealIndex={index}
                imageAspectClassName={CARD_ASPECT_CYCLE[index % CARD_ASPECT_CYCLE.length]}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
