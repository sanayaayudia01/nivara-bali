import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/Reveal";

interface PageIntroProps {
  eyebrow: string;
  /** A plain string for most pages; pass the result of t.rich(...) instead
   * when a page wants an <em> mid-sentence for emphasis (product ask — mix
   * normal and italic within one headline, not the whole line italic). */
  headline: ReactNode;
  intro?: string;
  children?: ReactNode;
}

/** The shared "why should I trust you" opener used at the top of About,
 * Private Driver, Contact, and the Tours index (product vision §10 — every
 * page answers trust before it answers "book this"). */
export function PageIntro({ eyebrow, headline, intro, children }: PageIntroProps) {
  return (
    <div className="mood-sand">
      <div className="mx-auto max-w-2xl px-6 pt-20 pb-12 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-bone/80">{eyebrow}</p>
          <h1 className="mt-5 text-balance font-serif text-4xl text-bone sm:text-6xl">
            {headline}
          </h1>
          {intro ? <p className="mt-6 text-bone/70">{intro}</p> : null}
        </Reveal>
        {children ? <Reveal delay={0.15}>{children}</Reveal> : null}
      </div>
    </div>
  );
}
