"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { usePathname } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface CharterEditorialCardProps {
  title: string;
  description: string;
  whatsappMessage: string;
  /** Position in the grid — drives the stagger, and how far along the top
   * hairline has drawn before this card's own content starts rising. */
  index?: number;
}

const EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

/**
 * The homepage-only Private Driver card (2026-08-03 homepage refinement) —
 * hairline-bordered, ivory ground, matching the Hero's editorial language.
 * Deliberately a separate component from CharterMiniCard rather than a
 * restyle of it: CharterMiniCard's dark-glass treatment is still correct on
 * its other home, the dedicated /private-driver page, which keeps the
 * site's existing look untouched by this pass.
 *
 * Motion: each card's top hairline draws itself in left-to-right first —
 * an extension of the grid's own hairline-gap language (gap-px between
 * cards) rather than a generic fade — then its content rises in behind it,
 * staggered by index so the three cards read left-to-right in sequence.
 */
export function CharterEditorialCard({
  title,
  description,
  whatsappMessage,
  index = 0,
}: CharterEditorialCardProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const stagger = index * 0.12;

  return (
    <motion.a
      href={buildWhatsAppLink(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ location: pathname, placement: "inline" })}
      initial={prefersReducedMotion ? undefined : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={{ once: true, margin: "-60px" }}
      className="group relative flex flex-col justify-between bg-[#F7F4EF] p-8 transition-colors duration-500 hover:bg-[#EEE6DB] sm:p-10"
    >
      <motion.span
        aria-hidden="true"
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        transition={{ duration: 0.9, delay: stagger, ease: EASE }}
        style={{ transformOrigin: "left" }}
        className="absolute inset-x-0 top-0 h-px bg-[#2C2623]/30"
      />

      <motion.div
        variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, delay: stagger + 0.2, ease: EASE }}
      >
        <h3 className="font-serif text-lg text-[#2C2623]">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#57514B]">{description}</p>
      </motion.div>

      <motion.div
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
        transition={{ duration: 0.6, delay: stagger + 0.4 }}
      >
        <ArrowRight
          className="mt-8 h-4 w-4 text-[#2C2623]/50 transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:text-[#2C2623]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </motion.div>
    </motion.a>
  );
}
