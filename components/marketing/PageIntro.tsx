import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";

interface PageIntroProps {
  eyebrow: string;
  headline: string;
  intro?: string;
  children?: ReactNode;
}

/** The shared "why should I trust you" opener used at the top of About,
 * Private Driver, Contact, and the Tours index (product vision §10 — every
 * page answers trust before it answers "book this"). */
export function PageIntro({ eyebrow, headline, intro, children }: PageIntroProps) {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-20 pb-12 text-center">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-forest">{eyebrow}</p>
        <h1 className="mt-5 text-balance font-serif text-4xl text-charcoal sm:text-6xl">
          {headline}
        </h1>
        {intro ? <p className="mt-6 text-charcoal/70">{intro}</p> : null}
      </Reveal>
      {children ? <Reveal delay={0.15}>{children}</Reveal> : null}
    </div>
  );
}
