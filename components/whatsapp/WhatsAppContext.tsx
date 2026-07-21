"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface WhatsAppMessageValue {
  message: string;
  setMessage: (message: string) => void;
}

const WhatsAppMessageContext = createContext<WhatsAppMessageValue | null>(null);

/**
 * Holds "the right thing to say" for the persistent floating WhatsApp
 * button (product vision — always one tap away, per §Mobile Experience).
 * Wraps the whole locale layout with a sane sitewide default; each page
 * overrides it via <SetPageWhatsAppContext> so the floating button always
 * reflects where the visitor actually is, not a generic greeting.
 */
export function WhatsAppMessageProvider({
  children,
  defaultMessage,
}: {
  children: ReactNode;
  defaultMessage: string;
}) {
  const [message, setMessage] = useState(defaultMessage);
  const value = useMemo(() => ({ message, setMessage }), [message]);

  return (
    <WhatsAppMessageContext.Provider value={value}>
      {children}
    </WhatsAppMessageContext.Provider>
  );
}

export function useWhatsAppMessage(): WhatsAppMessageValue {
  const context = useContext(WhatsAppMessageContext);
  if (!context) {
    throw new Error("useWhatsAppMessage must be used within a WhatsAppMessageProvider");
  }
  return context;
}

/** Drop at the top of any page to set the floating button's context for it. */
export function SetPageWhatsAppContext({ message }: { message: string }) {
  const { setMessage } = useWhatsAppMessage();

  useEffect(() => {
    setMessage(message);
  }, [message, setMessage]);

  return null;
}
