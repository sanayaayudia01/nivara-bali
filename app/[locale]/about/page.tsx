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
  // markup, not rich — the <title> tag needs a plain string, so the <em>
  // marker in the message is stripped down to its plain text instead of
  // rendered as a React element (see the page body below for that).
  const headlinePlain = t.markup("headline", { em: (chunks) => chunks });
  return {
    title: `${headlinePlain} · Nivara Bali`,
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

      <PageIntro
        eyebrow={t("eyebrow")}
        headline={t.rich("headline", { em: (chunks) => <em className="italic">{chunks}</em> })}
        intro={t("intro")}
      />

      <section className="mood-clay">
        <div className="mx-auto max-w-2xl px-6 py-16 text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-bone/80">
              {t("promiseHeading")}
            </p>
            <blockquote className="mt-4 text-balance font-serif text-2xl italic leading-snug text-bone">
              “{t("promiseQuote")}”
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="mood-sage">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <Reveal>
            <h2 className="text-center font-serif text-2xl text-bone">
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
        </div>
      </section>

      <section className="mood-earth">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <Reveal>
            <p className="text-bone/80">{t("closing")}</p>
            <div className="mt-6">
              <WhatsAppButton message={t("whatsappMessage")} placement="inline" />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
