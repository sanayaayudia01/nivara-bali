import { getTranslations } from "next-intl/server";

import { PageIntro } from "@/components/marketing/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { CinematicScene } from "@/components/tours/CinematicScene";
import { EditorialCard } from "@/components/tours/EditorialCard";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import type { ExperienceSlug } from "@/content/experiences";
import { getCategorizedActivities, getExperienceScene } from "@/lib/content";

interface DestinationHubProps {
  slug: ExperienceSlug;
}

// Cycled across a destination's category sections so a hub with several
// categories (Ubud has seven) still reads as a sequence of distinct
// atmospheres rather than one mood repeated block after block.
const CATEGORY_MOODS = ["mood-sand", "mood-sage", "mood-clay"];

/**
 * A destination Tour page opens a curated, categorized collection of
 * activities rather than a single static page — the destination-hub layer
 * sitting between the Tours index and individual activity detail pages.
 * Reuses the same PageIntro/Reveal/EditorialCard vocabulary as the rest of the
 * site; nothing here introduces a new visual language.
 */
export async function DestinationHub({ slug }: DestinationHubProps) {
  const t = await getTranslations("experiences");
  const tc = await getTranslations("categories");
  const ta = await getTranslations("activities");
  const categorized = getCategorizedActivities(slug);
  // null for itinerary-style experiences with no fixed place — none reach
  // DestinationHub today (Custom Itinerary has its own page), but this
  // stays graceful rather than assuming a scene always exists.
  const scene = getExperienceScene(slug);

  return (
    <>
      {scene ? (
        <CinematicScene
          image={scene.image}
          alt={`${t(`${slug}.title`)} — ${t(`${slug}.description`)}`}
          hasWater={scene.hasWater}
          variant="banner"
          priority
          className="h-[56vh] min-h-[360px] w-full"
        />
      ) : null}

      <PageIntro
        eyebrow={t(`${slug}.category`)}
        headline={t(`${slug}.title`)}
        intro={t(`${slug}.description`)}
      />

      {categorized.map(({ category, items }, categoryIndex) => (
        <section key={category} className={CATEGORY_MOODS[categoryIndex % CATEGORY_MOODS.length]}>
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Reveal>
              <h2 className="text-center font-serif text-2xl text-bone">{tc(category)}</h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((activity, index) => (
                <EditorialCard
                  key={activity.slug}
                  href={`/tours/${slug}/${activity.slug}`}
                  title={ta(`${slug}.${activity.slug}.title`)}
                  hook={ta(`${slug}.${activity.slug}.hook`)}
                  revealIndex={index}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="mood-earth">
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <Reveal>
            <p className="text-sm text-bone/70">{t(`${slug}.practicalNote`)}</p>
            <div className="mt-6">
              <WhatsAppButton message={t(`${slug}.whatsappMessage`)} placement="inline" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
