import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageIntro } from "@/components/marketing/PageIntro";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: `${t("headline")} · Nivara Bali`,
    description: t("intro"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  return (
    <main>
      <SetPageWhatsAppContext message={t("whatsappMessage")} />

      <PageIntro eyebrow={t("eyebrow")} headline={t("headline")} intro={t("intro")}>
        <div className="mt-8 flex flex-col items-center gap-3">
          <WhatsAppButton message={t("whatsappMessage")} placement="inline" />
          <p className="text-xs text-charcoal/50">{t("reassurance")}</p>
        </div>
      </PageIntro>
    </main>
  );
}
