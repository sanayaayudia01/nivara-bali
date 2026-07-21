/**
 * Every WhatsApp entry point on the site is a one-tap wa.me link with a
 * page-specific pre-filled message (product vision §18 — no lead form,
 * WhatsApp is the entire booking backend). This is the single source of
 * truth for building that link, so message formatting never drifts
 * between components.
 */

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

export function buildWhatsAppLink(message: string): string {
  if (!WHATSAPP_NUMBER) {
    // Loud in development, harmless in production once the env var is set —
    // a silently broken WhatsApp link is the one bug this brand can't afford.
    console.warn(
      "NEXT_PUBLIC_WHATSAPP_NUMBER is not set — WhatsApp links will be incomplete."
    );
  }

  const digitsOnly = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${digitsOnly}?${params.toString()}`;
}
