import type { ReactNode } from "react";

import { getExperiences } from "@/lib/content";

/**
 * A page.tsx doesn't cascade its generateStaticParams to nested child
 * routes — only a shared layout does, since only layouts wrap children in
 * the render tree. This pass-through layout exists purely so
 * tours/[slug]/[activitySlug]/page.tsx's generateStaticParams receives a
 * resolved `slug` (not just `locale`) and can enumerate real static paths
 * instead of silently falling back to on-demand rendering for every one.
 */
export function generateStaticParams() {
  return getExperiences().map((experience) => ({ slug: experience.slug }));
}

export default function TourSlugLayout({ children }: { children: ReactNode }) {
  return children;
}
