import { useTranslations } from "next-intl";
import Image from "next/image";

// Primary navigation (About/Tours/Private Driver/Contact) lives entirely in
// SiteHeader now — the footer no longer duplicates it as a plain link list,
// since About/Private Driver/Contact are dropdowns there, not page links.
export function SiteFooter() {
  const tf = useTranslations("footer");

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center">
        <Image
          src="/images/brand/nivara-logo-mark.png"
          alt="Nivara Bali"
          width={355}
          height={333}
          className="h-10 w-auto"
        />
        <span className="font-serif text-lg tracking-[0.1em] text-charcoal">
          NIVARA <span className="text-gold">Bali</span>
        </span>
        <p className="max-w-sm text-sm text-charcoal/60">{tf("tagline")}</p>
        <p className="text-[0.7rem] text-charcoal/40">{tf("copyright")}</p>
      </div>
    </footer>
  );
}
