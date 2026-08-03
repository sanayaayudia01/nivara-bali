import { useTranslations } from "next-intl";
import Image from "next/image";

// Primary navigation (About/Tours/Private Driver/Contact) lives entirely in
// SiteHeader now — the footer no longer duplicates it as a plain link list,
// since About/Private Driver/Contact are dropdowns there, not page links.
export function SiteFooter() {
  const tf = useTranslations("footer");

  return (
    <footer className="mood-earth border-t border-bone/15">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center">
        <Image
          src="/images/brand/nivara-logo-mark.png"
          alt="Nivara Bali"
          width={355}
          height={333}
          className="h-10 w-auto brightness-0 invert"
        />
        <span className="font-serif text-lg tracking-[0.1em] text-bone">
          NIVARA <span className="text-gold">Bali</span>
        </span>
        <p className="max-w-sm text-sm text-bone/70">{tf("tagline")}</p>
        <p className="text-[0.7rem] text-bone/50">{tf("copyright")}</p>
      </div>
    </footer>
  );
}
