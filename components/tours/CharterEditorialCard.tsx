"use client";

import { ArrowRight } from "lucide-react";

import { usePathname } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface CharterEditorialCardProps {
  title: string;
  description: string;
  whatsappMessage: string;
}

/**
 * The homepage-only Private Driver card (2026-08-03 homepage refinement) —
 * hairline-bordered, ivory ground, matching the Hero's editorial language.
 * Deliberately a separate component from CharterMiniCard rather than a
 * restyle of it: CharterMiniCard's dark-glass treatment is still correct on
 * its other home, the dedicated /private-driver page, which keeps the
 * site's existing look untouched by this pass.
 */
export function CharterEditorialCard({
  title,
  description,
  whatsappMessage,
}: CharterEditorialCardProps) {
  const pathname = usePathname();

  return (
    <a
      href={buildWhatsAppLink(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ location: pathname, placement: "inline" })}
      className="group flex flex-col justify-between bg-[#F7F4EF] p-8 transition-colors duration-500 hover:bg-[#EEE6DB] sm:p-10"
    >
      <div>
        <h3 className="font-serif text-lg text-[#2C2623]">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-[#57514B]">{description}</p>
      </div>
      <ArrowRight
        className="mt-8 h-4 w-4 text-[#2C2623]/50 transition-all duration-300 ease-out group-hover:translate-x-[3px] group-hover:text-[#2C2623]"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </a>
  );
}
