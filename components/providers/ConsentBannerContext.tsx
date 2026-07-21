"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface ConsentBannerVisibilityValue {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

const ConsentBannerVisibilityContext = createContext<ConsentBannerVisibilityValue | null>(null);

/**
 * Lets the persistent WhatsApp floating button (bottom-right) know when the
 * cookie-consent bar (bottom, full-width) is on screen, so it can shift up
 * out of the way instead of visually overlapping it — both are "quiet,
 * always there" affordances (product vision §10/§14) and neither should
 * cover the other.
 */
export function ConsentBannerVisibilityProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  return (
    <ConsentBannerVisibilityContext.Provider value={{ visible, setVisible }}>
      {children}
    </ConsentBannerVisibilityContext.Provider>
  );
}

export function useConsentBannerVisibility(): ConsentBannerVisibilityValue {
  const context = useContext(ConsentBannerVisibilityContext);
  if (!context) {
    throw new Error(
      "useConsentBannerVisibility must be used within a ConsentBannerVisibilityProvider"
    );
  }
  return context;
}
