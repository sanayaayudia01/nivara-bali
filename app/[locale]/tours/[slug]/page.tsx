import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CustomItineraryConcierge } from "@/components/tours/CustomItineraryConcierge";
import { DestinationHub } from "@/components/tours/DestinationHub";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import type { ExperienceSlug } from "@/content/experiences";
import { getExperienceBySlug, getExperiences } from "@/lib/content";

export function generateStaticParams() {
  return getExperiences().map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "experiences" });
  return {
    title: `${t(`${slug}.title`)} · Nivara Bali`,
    description: t(`${slug}.description`),
  };
}

/**
 * Every destination Tour opens a curated, categorized collection of
 * activities rather than a single static page (DestinationHub) — except
 * Custom Itinerary, which is deliberately not a destination hub at all, but
 * a concierge journey-planning page (CustomItineraryConcierge). Both share
 * the same PageIntro/Reveal/EditorialCard vocabulary; only this one branch
 * decides which is shown.
 */
export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const experience = getExperienceBySlug(slug as ExperienceSlug);
  if (!experience) {
    notFound();
  }

  const t = await getTranslations("experiences");

  return (
    <main>
      <SetPageWhatsAppContext message={t(`${slug}.whatsappMessage`)} />
      {slug === "custom-itinerary" ? (
        <CustomItineraryConcierge />
      ) : (
        <DestinationHub slug={slug as ExperienceSlug} />
      )}
    </main>
  );
}
