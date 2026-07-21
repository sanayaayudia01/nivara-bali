import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

interface StructuredDataProps {
  locale: string;
  description: string;
}

/**
 * Schema.org JSON-LD for the business itself (product ask — TravelAgency /
 * LocalBusiness). Rendered once per locale in the root layout, describing
 * the same entity everywhere; only `url`/`description`/`inLanguage` vary.
 * Deliberately doesn't fabricate data we don't have (no street address, no
 * price range) — every field here traces back to real content already on
 * the site (contact.whatsappNumber, contact.instagramHandle, the hero
 * photo, the brand logo mark).
 */
export function StructuredData({ locale, description }: StructuredDataProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    name: SITE_NAME,
    description,
    url: absoluteUrl(locale),
    logo: `${SITE_URL}/images/brand/nivara-logo-mark.png`,
    image: `${SITE_URL}/images/hero/Hero.png`,
    telephone: "+62-878-6168-1567",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "Place",
      name: "Bali, Indonesia",
    },
    sameAs: ["https://instagram.com/nivarabali"],
    inLanguage: locale,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
