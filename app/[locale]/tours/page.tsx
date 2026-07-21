import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageIntro } from "@/components/marketing/PageIntro";
import { ExperienceCard } from "@/components/tours/ExperienceCard";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { getExperiences } from "@/lib/content";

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

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.slug} slug={experience.slug} revealIndex={index} />
          ))}
        </div>
      </section>
    </main>
  );
}
