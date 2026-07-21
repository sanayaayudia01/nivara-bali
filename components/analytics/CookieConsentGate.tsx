"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { Button } from "@/components/ui/button";
import { useConsentBannerVisibility } from "@/components/providers/ConsentBannerContext";

const STORAGE_KEY = "nivara-cookie-consent";
type Consent = "granted" | "denied";

function readStoredConsent(): Consent | null {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "granted" || stored === "denied" ? stored : null;
}

/**
 * Gates GA4/Meta Pixel/Clarity behind an explicit visitor decision (product
 * vision §14 — required ahead of any analytics/pixel firing for EU
 * visitors). The bar itself is a quiet, dismissible strip, not a modal —
 * this is a legal necessity, not the "no popups" pattern §10 explicitly
 * bans; it never blocks or dims the page underneath it.
 */
export function CookieConsentGate() {
  const t = useTranslations("cookieConsent");
  const { setVisible } = useConsentBannerVisibility();
  const [consent, setConsent] = useState<Consent | null | "loading">("loading");

  useEffect(() => {
    const stored = readStoredConsent();
    setConsent(stored);
    setVisible(stored === null);
    return () => setVisible(false);
  }, [setVisible]);

  function decide(next: Consent) {
    window.localStorage.setItem(STORAGE_KEY, next);
    setConsent(next);
    setVisible(false);
  }

  return (
    <>
      {consent === "granted" ? <AnalyticsScripts /> : null}

      {consent === null ? (
        <div
          role="region"
          aria-label={t("label")}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-paper/95 px-6 py-4 backdrop-blur"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-charcoal/70">{t("message")}</p>
            <div className="flex shrink-0 items-center gap-4">
              <button
                type="button"
                onClick={() => decide("denied")}
                className="text-xs uppercase tracking-wide text-charcoal/60 transition-colors hover:text-charcoal"
              >
                {t("decline")}
              </button>
              <Button size="sm" onClick={() => decide("granted")}>
                {t("accept")}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
