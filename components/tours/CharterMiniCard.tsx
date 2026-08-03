"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { usePathname } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { useTilt } from "@/lib/motion/useTilt";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface CharterMiniCardProps {
  title: string;
  description: string;
  whatsappMessage: string;
  revealIndex?: number;
}

/**
 * A Private Driver charter tier — shown on the homepage's Private Driver
 * section and as the primary content on /private-driver. Image-free by
 * design (text only), matching InfoCard's no-image treatment elsewhere in
 * the system. The entire card is the WhatsApp CTA (no "Book Now"/"Reserve"
 * button, no form) — hover lift/shadow and a plain arrow icon (never a
 * labeled button) carry the "this opens WhatsApp directly" affordance.
 */
export function CharterMiniCard({
  title,
  description,
  whatsappMessage,
  revealIndex = 0,
}: CharterMiniCardProps) {
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt();
  const pathname = usePathname();

  return (
    <Reveal delay={Math.min(revealIndex * 0.08, 0.4)}>
      <div className="[perspective:1000px]">
        <motion.a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick({ location: pathname, placement: "inline" })}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ rotateX, rotateY }}
          className="group block cursor-pointer border border-bone/20 bg-black/10 p-8 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-shadow duration-300 hover:border-gold/60 hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.4)]"
        >
          <h3 className="font-serif text-lg text-bone">{title}</h3>
          <p className="mt-2 text-sm text-bone/70">{description}</p>
          <ArrowRight
            className="mt-4 h-4 w-4 text-bone/50 transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:text-gold"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </motion.a>
      </div>
    </Reveal>
  );
}
