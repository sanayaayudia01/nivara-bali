import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { InfoCard } from "@/components/marketing/InfoCard";
import { PageIntro } from "@/components/marketing/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { CharterMiniCard } from "@/components/tours/CharterMiniCard";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { getCharters } from "@/lib/content";

interface Pillar {
  title: string;
  description: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privateDriver" });
  return {
    title: `${t("headline")} · Nivara Bali`,
    description: t("intro"),
  };
}

export default async function PrivateDriverPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("privateDriver");
  const pillars = t.raw("pillars") as Pillar[];
  const charters = getCharters();

  return (
    <main>
      <SetPageWhatsAppContext message={t("whatsappMessage")} />

      <PageIntro eyebrow={t("eyebrow")} headline={t("headline")} intro={t("intro")} />

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Reveal>
          <h2 className="text-center font-serif text-2xl text-charcoal">
            {t("chartersHeading")}
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {charters.map((charter, index) => (
            <CharterMiniCard
              key={charter.slug}
              title={t(`charters.${charter.slug}.title`)}
              description={t(`charters.${charter.slug}.description`)}
              whatsappMessage={t(`charters.${charter.slug}.whatsappMessage`)}
              revealIndex={index}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <Reveal>
          <h2 className="text-center font-serif text-2xl text-charcoal">
            {t("pillarsHeading")}
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {pillars.map((pillar, index) => (
            <InfoCard
              key={pillar.title}
              title={pillar.title}
              description={pillar.description}
              revealIndex={index}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-xl px-6 pb-24 text-center">
        <Reveal>
          <p className="text-sm text-charcoal/60">{t("practicalNote")}</p>
          <div className="mt-6">
            <WhatsAppButton message={t("whatsappMessage")} placement="inline" />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
