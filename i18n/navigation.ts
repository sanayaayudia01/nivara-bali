import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware wrappers around Link/router/pathname — use these instead of
// the plain next/navigation equivalents anywhere a locale prefix matters.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
