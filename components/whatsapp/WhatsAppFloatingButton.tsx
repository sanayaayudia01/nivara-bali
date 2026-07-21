"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { useConsentBannerVisibility } from "@/components/providers/ConsentBannerContext";
import { useWhatsAppMessage } from "@/components/whatsapp/WhatsAppContext";
import { usePathname } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Always one tap away, never in the way (product vision §10 — quiet,
 * persistent, never a modal interruption). Its message follows whichever
 * page the visitor is currently on via WhatsAppMessageProvider, so it's
 * never a generic, context-free greeting.
 */
export function WhatsAppFloatingButton() {
  const t = useTranslations("common");
  const { message } = useWhatsAppMessage();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { visible: consentBarVisible } = useConsentBannerVisibility();

  return (
    <motion.a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappCta")}
      onClick={() => trackWhatsAppClick({ location: pathname, placement: "floating" })}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
      className={cn(
        "fixed right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-paper shadow-lg transition-[bottom] duration-300",
        // Steps up out of the way while the cookie-consent bar is on
        // screen, rather than sitting on top of it (§10/§14 — neither
        // quiet, persistent affordance should cover the other).
        consentBarVisible ? "bottom-24 sm:bottom-20" : "bottom-6"
      )}
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </motion.a>
  );
}
