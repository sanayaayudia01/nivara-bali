declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

interface WhatsAppClickContext {
  /** The route the click happened on, e.g. "/tours/ubud". */
  location: string;
  /** The in-page contextual CTA, or the always-present floating one. */
  placement: "inline" | "floating";
}

/**
 * The entire conversion funnel, in one event. Product vision §18: with no
 * lead form and no database, this click is the only visibility into
 * whether a page's trust-building actually worked — so every WhatsApp
 * entry point on the site routes through this single function, fanning
 * out to whichever analytics scripts are actually loaded (see
 * components/analytics/AnalyticsScripts.tsx). Safe to call even if none
 * of them are configured yet — each call is optional-chained.
 */
export function trackWhatsAppClick({ location, placement }: WhatsAppClickContext) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", "whatsapp_click", {
    event_category: "conversion",
    location,
    placement,
  });

  window.fbq?.("trackCustom", "WhatsAppClick", { location, placement });

  window.clarity?.("event", "whatsapp_click");
}
