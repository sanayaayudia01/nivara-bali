import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { InfoCard } from "@/components/marketing/InfoCard";
import { PageIntro } from "@/components/marketing/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

interface Step {
  title: string;
  description: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: `${t("headline")} · Nivara Bali`,
    description: t("intro"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const steps = t.raw("steps") as Step[];

  return (
    <main>
      <SetPageWhatsAppContext message={t("whatsappMessage")} />

      <PageIntro eyebrow={t("eyebrow")} headline={t("headline")} intro={t("intro")} />

      <section className="mx-auto max-w-2xl px-6 pb-16 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-forest">
            {t("promiseHeading")}
          </p>
          <blockquote className="mt-4 text-balance font-serif text-2xl italic leading-snug text-charcoal">
            “{t("promiseQuote")}”
          </blockquote>
        </Reveal>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <Reveal>
          <h2 className="text-center font-serif text-2xl text-charcoal">
            {t("howItWorksHeading")}
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <InfoCard
              key={step.title}
              title={step.title}
              description={step.description}
              index={index + 1}
              revealIndex={index}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-xl px-6 pb-24 text-center">
        <Reveal>
          <p className="text-charcoal/70">{t("closing")}</p>
          <div className="mt-6">
            <WhatsAppButton message={t("whatsappMessage")} placement="inline" />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
