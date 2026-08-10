"use client";

import { useTransition } from "react";
import { useTranslations } from "next-intl";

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
    <label className="text-xs uppercase tracking-wide text-bone/60">
      <span className="sr-only">{t("languageLabel")}</span>
      {/* value is intentionally not bound to the active locale — the
          closed control always reads "Language" (a static label, not the
          current selection) via this hidden placeholder option, per
          product ask. Picking a real option still navigates immediately;
          the component then remounts on the new locale's page with this
          same placeholder selected again. */}
      <select
        value=""
        disabled={isPending}
        onChange={(event) => handleChange(event.target.value as AppLocale)}
        className="cursor-pointer border-none bg-transparent text-xs uppercase tracking-wide text-bone/70 focus-visible:outline-none"
      >
        <option value="" disabled hidden>
          {t("languageLabel")}
        </option>
        {routing.locales.map((value) => (
          <option key={value} value={value} className="brand-bg text-bone">
            {localeNames[value]}
          </option>
        ))}
      </select>
    </label>
  );
}
