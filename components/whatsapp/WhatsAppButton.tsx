"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { usePathname } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  /** Page-specific pre-filled message — the entire lead context (§18). */
  message: string;
  /** Which CTA this is, for analytics — the in-page one, distinct from the
   * persistent floating button. */
  placement: "inline" | "floating";
  className?: string;
  /** Override the default "Chat with us on WhatsApp" label — used sparingly,
   * e.g. Custom Itinerary's "Design My Journey" CTA. */
  label?: string;
  /** "solid" (default) is the sitewide forest CTA with a WhatsApp icon.
   * "glass" is the understated, icon-free treatment reserved for the
   * homepage hero — quiet glass surface, no brand-color fill, a trailing
   * arrow that nudges on hover instead of a leading WhatsApp icon. */
  variant?: "solid" | "glass";
}

export function WhatsAppButton({
  message,
  placement,
  className,
  label,
  variant = "solid",
}: WhatsAppButtonProps) {
  const t = useTranslations("common");
  const pathname = usePathname();

  const href = buildWhatsAppLink(message);
  const handleClick = () => trackWhatsAppClick({ location: pathname, placement });

  if (variant === "glass") {
    return (
      <Button
        asChild
        variant="glass"
        className={cn(
          "group h-8 px-6 font-serif text-[0.95rem] font-normal tracking-[0.04em]",
          className
        )}
      >
        <a href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick}>
          {label ?? t("whatsappCta")}
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </a>
      </Button>
    );
  }

  return (
    <Button asChild size="lg" className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={handleClick}>
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {label ?? t("whatsappCta")}
      </a>
    </Button>
  );
}
