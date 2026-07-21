"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

// Each language shown in its own script, regardless of the current locale —
// the standard convention for a language switcher, so this is a plain code
// constant rather than a translated string (it wouldn't make sense to
// translate "Русский" into English just because the visitor is on /en).
const localeNames: Record<AppLocale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  ru: "Русский",
  "zh-hans": "简体中文",
};

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");
  const [isPending, startTransition] = useTransition();

  function handleChange(nextLocale: AppLocale) {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <label className="text-xs uppercase tracking-wide text-charcoal/60">
      <span className="sr-only">{t("languageLabel")}</span>
      <select
        value={locale}
        disabled={isPending}
        onChange={(event) => handleChange(event.target.value as AppLocale)}
        className="cursor-pointer border-none bg-transparent text-xs uppercase tracking-wide text-charcoal/70 focus-visible:outline-none"
      >
        {routing.locales.map((value) => (
          <option key={value} value={value}>
            {localeNames[value]}
          </option>
        ))}
      </select>
    </label>
  );
}
