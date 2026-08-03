import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";

import { CookieConsentGate } from "@/components/analytics/CookieConsentGate";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ConsentBannerVisibilityProvider } from "@/components/providers/ConsentBannerContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import { WhatsAppMessageProvider } from "@/components/whatsapp/WhatsAppContext";
import { WhatsAppFloatingButton } from "@/components/whatsapp/WhatsAppFloatingButton";
import { routing, type AppLocale } from "@/i18n/routing";
import { getLocaleFontVariables } from "@/lib/fonts";
import { absoluteUrl, OG_LOCALE, SITE_NAME, SITE_URL } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Matches --forest (#1C261D), the site's dark wall color (header/footer/
  // mood sections) — was the old terracotta desert-palette accent.
  themeColor: "#1C261D",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteUrl(l)])
  ) as Record<string, string>;

  const title = t("title");
  const description = t("description");
  const ogImage = {
    url: "/images/hero/Hero.png",
    width: 1672,
    height: 941,
    alt: t("ogImageAlt"),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: absoluteUrl(locale),
      languages: { ...languages, "x-default": absoluteUrl(routing.defaultLocale) },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale as AppLocale],
      url: absoluteUrl(locale),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Opts this request into static rendering for the locale (next-intl
  // App Router pattern) — do this before any translation calls below.
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "common" });
  const tMetadata = await getTranslations({ locale, namespace: "metadata" });

  return (
    <html lang={locale} className={getLocaleFontVariables(locale as AppLocale)}>
      <body>
        <StructuredData locale={locale} description={tMetadata("description")} />
        <CustomCursor />
        <NextIntlClientProvider messages={messages}>
          <ConsentBannerVisibilityProvider>
            <SmoothScrollProvider>
              <WhatsAppMessageProvider defaultMessage={t("defaultWhatsappMessage")}>
                <SiteHeader />
                {children}
                <SiteFooter />
                <WhatsAppFloatingButton />
              </WhatsAppMessageProvider>
            </SmoothScrollProvider>
            <CookieConsentGate />
          </ConsentBannerVisibilityProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
