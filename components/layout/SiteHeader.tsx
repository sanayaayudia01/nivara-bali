"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Instagram, Menu, MessageCircle, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { SCROLL_TARGET_STORAGE_KEY } from "@/components/layout/ScrollToStoredTarget";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { trackWhatsAppClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type PanelKey = "contact";

// Homepage section ids the nav smooth-scrolls to — Home/Tours/About/Private
// Driver are all in-page destinations on the one-page homepage, not
// separate routes (product ask — Private Driver no longer opens a
// dropdown, it scrolls like the others).
const HERO_ANCHOR_ID = "hero";
const DESTINATIONS_ANCHOR_ID = "destinations";
const ABOUT_ANCHOR_ID = "about";
const PRIVATE_DRIVER_ANCHOR_ID = "private-driver";

interface NavItemProps {
  label: string;
  active?: boolean;
  onClick: () => void;
  ariaExpanded?: boolean;
}

/** A single desktop nav trigger — quiet uppercase micro-label with a
 * refined underline that draws in on hover, rather than a color snap
 * (luxury hospitality nav convention, product vision — hero refinement). */
function NavItem({ label, active, onClick, ariaExpanded }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={ariaExpanded}
      className={cn(
        "group relative py-1 text-xs uppercase tracking-[0.15em] transition-colors duration-300",
        active ? "text-bone" : "text-bone/70 hover:text-bone"
      )}
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100",
          active && "scale-x-100"
        )}
      />
    </button>
  );
}

function ContactPanelContent() {
  const t = useTranslations("contact");
  const pathname = usePathname();
  const instagramUrl = `https://instagram.com/${t("instagramHandle").replace("@", "")}`;

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-4 py-2">
      <a
        href={buildWhatsAppLink(t("whatsappMessage"))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick({ location: pathname, placement: "inline" })}
        className="flex items-center gap-3 text-bone/80 transition-colors hover:text-bone"
      >
        <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
        <span>
          <span className="block text-xs uppercase tracking-wide text-bone/50">
            {t("whatsappLabel")}
          </span>
          {t("whatsappNumber")}
        </span>
      </a>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 text-bone/80 transition-colors hover:text-bone"
      >
        <Instagram className="h-5 w-5 text-gold" aria-hidden="true" />
        <span>
          <span className="block text-xs uppercase tracking-wide text-bone/50">
            {t("instagramLabel")}
          </span>
          {t("instagramHandle")}
        </span>
      </a>
    </div>
  );
}

interface MobileAccordionItemProps {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  transition: { duration: number; ease?: readonly [number, number, number, number] };
  children: ReactNode;
}

function MobileAccordionItem({
  label,
  expanded,
  onToggle,
  transition,
  children,
}: MobileAccordionItemProps) {
  return (
    <div className="border-t border-bone/15 first:border-t-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between py-3 text-left text-xs uppercase tracking-[0.15em] text-bone/80"
      >
        {label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={transition}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");

  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();

  const [openPanel, setOpenPanel] = useState<PanelKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<PanelKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  // Hero-aware transparency (2026-08-03 hero redesign, product ask): on the
  // homepage only, before any scroll, the header goes fully transparent so
  // it "disappears" into the hero photograph — logo/nav already render in
  // the light "bone" tone, so no new colors are needed for this to read.
  // Past 8px of scroll, or on any other route, this falls straight back to
  // the site's existing brand-bg-translucent dark header, unchanged.
  const isHomeHero = pathname === "/" && !scrolled;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!openPanel && !mobileOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenPanel(null);
        setMobileOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPanel(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openPanel, mobileOpen]);

  // Close everything whenever the route actually changes (e.g. a "Learn
  // more" link inside a panel was followed).
  useEffect(() => {
    setOpenPanel(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  function scrollToSection(anchorId: string) {
    const el = document.getElementById(anchorId);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  }

  // Home/Tours/About are one-page sections, not routes — from any other
  // page this navigates home first, then completes the scroll once the
  // homepage has mounted (see ScrollToStoredTarget).
  function handleSectionNavClick(anchorId: string) {
    setOpenPanel(null);
    setMobileOpen(false);
    if (pathname === "/") {
      scrollToSection(anchorId);
    } else {
      window.sessionStorage.setItem(SCROLL_TARGET_STORAGE_KEY, anchorId);
      router.push("/");
    }
  }

  function togglePanel(panel: PanelKey) {
    setOpenPanel((current) => (current === panel ? null : panel));
  }

  function toggleMobileExpanded(panel: PanelKey) {
    setMobileExpanded((current) => (current === panel ? null : panel));
  }

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const };

  // A well-damped spring (bounce: 0 — settles, never overshoots) reads as a
  // natural, gentle float rather than a mechanically-timed slide. Exit is
  // deliberately quicker than enter: closing should feel instant and
  // responsive, opening should feel like it's easing into place.
  const dropdownEnterTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, duration: 0.45, bounce: 0 };
  const dropdownExitTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.16, ease: [0.4, 0, 1, 1] as const };

  return (
    <header
      ref={containerRef}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter] duration-700",
        isHomeHero && "border-transparent bg-transparent shadow-none backdrop-blur-0",
        !isHomeHero && "brand-bg-translucent backdrop-blur-md",
        !isHomeHero && scrolled && "border-bone/15 shadow-[0_1px_20px_-6px_rgba(0,0,0,0.3)]",
        !isHomeHero && !scrolled && "border-transparent shadow-none"
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 leading-none">
          <Image
            src="/images/brand/nivara-logo-mark.png"
            alt="Nivara Bali"
            width={355}
            height={333}
            priority
            className="h-9 w-auto brightness-0 invert"
          />
          <span>
            <span className="block font-serif text-xl tracking-[0.14em] text-bone">
              NIVARA
            </span>
            <span className="mt-0.5 block text-[0.6rem] uppercase tracking-[0.42em] text-gold">
              Bali
            </span>
          </span>
        </Link>

        <nav aria-label={t("primaryLabel")} className="hidden items-center gap-10 md:flex">
          <NavItem label={t("home")} onClick={() => handleSectionNavClick(HERO_ANCHOR_ID)} />
          <NavItem
            label={t("tours")}
            onClick={() => handleSectionNavClick(DESTINATIONS_ANCHOR_ID)}
          />
          <NavItem label={t("about")} onClick={() => handleSectionNavClick(ABOUT_ANCHOR_ID)} />
          <NavItem
            label={t("privateDriver")}
            onClick={() => handleSectionNavClick(PRIVATE_DRIVER_ANCHOR_ID)}
          />
          <NavItem
            label={t("contact")}
            active={openPanel === "contact"}
            ariaExpanded={openPanel === "contact"}
            onClick={() => togglePanel("contact")}
          />
        </nav>

        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? tCommon("closeLabel") : tCommon("menuLabel")}
            className="text-bone md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {openPanel ? (
          <motion.div
            key={openPanel}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: dropdownEnterTransition }}
            exit={{ opacity: 0, y: -12, scale: 0.98, transition: dropdownExitTransition }}
            style={{ transformOrigin: "top center" }}
            className="brand-bg absolute inset-x-0 top-full z-40 hidden border-b border-bone/15 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)] md:block"
          >
            <div className="mx-auto max-w-6xl px-6 py-10">
              {openPanel === "contact" ? <ContactPanelContent /> : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={panelTransition}
            className="brand-bg overflow-hidden border-b border-bone/15 md:hidden"
          >
            <nav aria-label={t("primaryLabel")} className="flex flex-col px-6 py-4">
              <button
                type="button"
                onClick={() => handleSectionNavClick(HERO_ANCHOR_ID)}
                className="border-t border-bone/15 py-3 text-left text-xs uppercase tracking-[0.15em] text-bone/80 first:border-t-0"
              >
                {t("home")}
              </button>
              <button
                type="button"
                onClick={() => handleSectionNavClick(DESTINATIONS_ANCHOR_ID)}
                className="border-t border-bone/15 py-3 text-left text-xs uppercase tracking-[0.15em] text-bone/80"
              >
                {t("tours")}
              </button>
              <button
                type="button"
                onClick={() => handleSectionNavClick(ABOUT_ANCHOR_ID)}
                className="border-t border-bone/15 py-3 text-left text-xs uppercase tracking-[0.15em] text-bone/80"
              >
                {t("about")}
              </button>
              <button
                type="button"
                onClick={() => handleSectionNavClick(PRIVATE_DRIVER_ANCHOR_ID)}
                className="border-t border-bone/15 py-3 text-left text-xs uppercase tracking-[0.15em] text-bone/80"
              >
                {t("privateDriver")}
              </button>

              <MobileAccordionItem
                label={t("contact")}
                expanded={mobileExpanded === "contact"}
                onToggle={() => toggleMobileExpanded("contact")}
                transition={panelTransition}
              >
                <ContactPanelContent />
              </MobileAccordionItem>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
