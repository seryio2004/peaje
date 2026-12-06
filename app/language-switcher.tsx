"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGUAGES, LANGUAGE_NAMES, LOCAL_PAGES, localPath, type Locale } from "@/lib/i18n";

import { catalogEquivalent } from "@/lib/english-catalog-routes";

const normalize = (path: string | null) => (path ?? "/").replace(/\/$/, "") || "/";

export default function LanguageSwitcher() {
  const pathname = normalize(usePathname());
  const page = LOCAL_PAGES.find(candidate => LANGUAGES.some(lang => normalize(localPath(lang, candidate)) === pathname));
  const pair = catalogEquivalent(pathname);
  const href = (lang: Locale) => {
    if (pair && lang === "en") return pair.en;
    if (pair && lang === "es") return pair.es === "/" ? "/" : pair.es + "/";
    if (page) return localPath(lang, page);
    if (lang === "en") return "/en/";
    return lang === "es" ? pathname + "/" : localPath(lang, "home");
  };
  const current = (lang: Locale) => normalize(href(lang)) === pathname;
  return <nav className="language-switcher" aria-label="Language / Idioma">
    {LANGUAGES.map(lang => <Link prefetch={false} key={lang} href={href(lang)} hrefLang={lang} lang={lang} aria-current={current(lang) ? "page" : undefined} title={LANGUAGE_NAMES[lang]}>{lang.toUpperCase()}</Link>)}
  </nav>;
}
