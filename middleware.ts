import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Run on every path except static assets, Next internals, API routes,
  // and Next's generated metadata routes (icon/apple-icon render at
  // extension-less URLs — unlike robots.txt/sitemap.xml, they don't match
  // the ".*\..*" file exclusion below, so without listing them explicitly
  // this middleware was redirecting /icon to the 404 at /en/icon).
  matcher: ["/((?!api|_next|_vercel|icon|apple-icon|.*\\..*).*)"],
};
