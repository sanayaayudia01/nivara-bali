import { activities, type Activity, type CategoryKey } from "@/content/activities";
import { charters, type Charter } from "@/content/charters";
import { destinations, type Destination, type DestinationSlug } from "@/content/destinations";
import { experiences, type Experience, type ExperienceSlug } from "@/content/experiences";
import { journeys, type Journey, type JourneySlug } from "@/content/journeys";

/**
 * The single seam every page/component reads structural content through
 * (product vision §07/§08). Phase 1 backs this with local files; Phase 2
 * can repoint these functions at Sanity without touching a single caller.
 */

export function getDestinations(): Destination[] {
  return destinations;
}

export function getDestinationBySlug(slug: DestinationSlug): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export function getExperiences(): Experience[] {
  return [...experiences].sort((a, b) => a.order - b.order);
}

export function getExperienceBySlug(slug: ExperienceSlug): Experience | undefined {
  return experiences.find((experience) => experience.slug === slug);
}

export interface ExperienceScene {
  image: string;
  hasWater: boolean;
}

/** The photo (and whether it has open water) an Experience's cinematic
 * scene should use — resolved from its first linked destination waypoint.
 * Returns null for itinerary-style experiences with no fixed place (Custom
 * Itinerary), which is exactly the signal callers use to render a
 * photo-free card instead of generating a placeholder image. */
export function getExperienceScene(slug: ExperienceSlug): ExperienceScene | null {
  const experience = getExperienceBySlug(slug);
  const destinationSlug = experience?.destinationSlugs[0];
  if (!destinationSlug) return null;

  const destination = getDestinationBySlug(destinationSlug);
  if (!destination) return null;

  return { image: destination.image, hasWater: destination.hasWater };
}

/** A destination hub's activities, grouped by category in first-appearance
 * order — the shape the curated category sections render directly. */
export function getCategorizedActivities(
  destinationSlug: ExperienceSlug
): Array<{ category: CategoryKey; items: Activity[] }> {
  const items = activities
    .filter((activity) => activity.destinationSlug === destinationSlug)
    .sort((a, b) => a.order - b.order);

  const categoryOrder: CategoryKey[] = [];
  const grouped = new Map<CategoryKey, Activity[]>();
  for (const item of items) {
    if (!grouped.has(item.category)) {
      grouped.set(item.category, []);
      categoryOrder.push(item.category);
    }
    grouped.get(item.category)!.push(item);
  }

  return categoryOrder.map((category) => ({ category, items: grouped.get(category)! }));
}

export function getActivityBySlug(
  destinationSlug: ExperienceSlug,
  slug: string
): Activity | undefined {
  return activities.find(
    (activity) => activity.destinationSlug === destinationSlug && activity.slug === slug
  );
}

export function getJourneys(): Journey[] {
  return [...journeys].sort((a, b) => a.order - b.order);
}

export function getJourneyBySlug(slug: JourneySlug): Journey | undefined {
  return journeys.find((journey) => journey.slug === slug);
}

export function getCharters(): Charter[] {
  return [...charters].sort((a, b) => a.order - b.order);
}
