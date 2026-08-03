import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { SetPageWhatsAppContext } from "@/components/whatsapp/WhatsAppContext";
import type { ExperienceSlug } from "@/content/experiences";
import type { JourneySlug } from "@/content/journeys";
import { Link } from "@/i18n/navigation";
import {
  getActivityBySlug,
  getCategorizedActivities,
  getJourneyBySlug,
  getJourneys,
} from "@/lib/content";

/**
 * One template for two content types: a destination's individual activity
 * (e.g. /tours/ubud/atv-ride) and a Custom Itinerary journey
 * (/tours/custom-itinerary/honeymoon). They share enough shape — title,
 * hook, description, WhatsApp CTA — to stay one file; only
 * highlights/practicalNote exist for activities, not journeys.
 */
export function generateStaticParams({ params }: { params: { slug: string } }) {
  if (params.slug === "custom-itinerary") {
    return getJourneys().map((journey) => ({ activitySlug: journey.slug }));
  }
  return getCategorizedActivities(params.slug as ExperienceSlug).flatMap(({ items }) =>
    items.map((activity) => ({ activitySlug: activity.slug }))
  );
}

interface PageParams {
  locale: string;
  slug: string;
  activitySlug: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { locale, slug, activitySlug } = await params;

  if (slug === "custom-itinerary") {
    const t = await getTranslations({ locale, namespace: "journeys" });
    return {
      title: `${t(`${activitySlug}.title`)} · Nivara Bali`,
      description: t(`${activitySlug}.description`),
    };
  }

  const t = await getTranslations({ locale, namespace: "activities" });
  return {
    title: `${t(`${slug}.${activitySlug}.title`)} · Nivara Bali`,
    description: t(`${slug}.${activitySlug}.description`),
  };
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { locale, slug, activitySlug } = await params;
  setRequestLocale(locale);

  const isJourney = slug === "custom-itinerary";
  const record = isJourney
    ? getJourneyBySlug(activitySlug as JourneySlug)
    : getActivityBySlug(slug as ExperienceSlug, activitySlug);

  if (!record) {
    notFound();
  }

  const t = await getTranslations(isJourney ? "journeys" : "activities");
  const tExperiences = await getTranslations("experiences");
  const tCustomItinerary = await getTranslations("customItinerary");

  const base = isJourney ? activitySlug : `${slug}.${activitySlug}`;
  const highlights = isJourney ? [] : (t.raw(`${base}.highlights`) as string[]);
  const backHref = isJourney ? "/tours/custom-itinerary" : `/tours/${slug}`;
  const backLabel = isJourney ? tCustomItinerary("eyebrow") : tExperiences(`${slug}.title`);

  return (
    <main>
      <SetPageWhatsAppContext message={t(`${base}.whatsappMessage`)} />

      <section className="mood-sand">
        <div className="mx-auto max-w-2xl px-6 pt-24 pb-10 text-center sm:pt-28">
          <Reveal>
            <Link
              href={backHref}
              className="text-xs uppercase tracking-widest text-bone/80 hover:underline"
            >
              ← {backLabel}
            </Link>
            <h1 className="mt-5 text-balance font-serif text-4xl text-bone sm:text-6xl">
              {t(`${base}.title`)}
            </h1>
            <p className="mt-6 text-bone/70">{t(`${base}.description`)}</p>
          </Reveal>
        </div>
      </section>

      {highlights.length > 0 ? (
        <section className="mood-sage">
          <div className="mx-auto max-w-xl px-6 py-10">
            <ul className="space-y-3">
              {highlights.map((highlight, index) => (
                <Reveal
                  key={highlight}
                  as="li"
                  delay={Math.min(index * 0.08, 0.4)}
                  className="flex gap-3 text-bone/80"
                >
                  <span aria-hidden="true" className="text-bone/60">
                    —
                  </span>
                  {highlight}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="mood-earth">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <Reveal>
            {!isJourney ? (
              <p className="text-sm text-bone/70">{t(`${base}.practicalNote`)}</p>
            ) : null}
            <div className="mt-6">
              <WhatsAppButton message={t(`${base}.whatsappMessage`)} placement="inline" />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
