import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Standard security headers, set up now rather than retrofitted later
// (product vision §14). The site has no payment data, accounts, or
// database — this is about as small as the attack surface gets — so the
// policy just needs to be correct, not elaborate.
//
// script-src needs 'unsafe-inline' because next/script's GA4/Meta
// Pixel/Clarity bootstrap snippets (components/analytics/AnalyticsScripts.tsx)
// aren't nonce-signed. A pragmatic call for a site this size; revisit with a
// per-request nonce if that ever becomes a real concern. 'unsafe-eval' is
// dev-only, for Next's hot-reload runtime — never shipped to production.
const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: https://www.facebook.com https://www.google-analytics.com https://*.clarity.ms`,
  `font-src 'self' data:`,
  `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://connect.facebook.net https://www.facebook.com https://www.clarity.ms https://*.clarity.ms`,
  `frame-src 'none'`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `upgrade-insecure-requests`,
].join("; ");

const nextConfig: NextConfig = {
  // The circular "N" badge some dev screenshots show bottom-left is Next.js's
  // own dev-mode route indicator — not part of this site, and already absent
  // from production builds. Disabled here too for a clean dev preview.
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
