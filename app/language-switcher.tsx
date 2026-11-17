"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGUAGES, LANGUAGE_NAMES, LOCAL_PAGES, localPath, type Locale } from "@/lib/i18n";

const normalize = (path: string | null) => (path ?? "/").replace(/\/$/, "") || "/";

/**
 * Translations exist only for El Peaje's pages. On a translated page each
 * language links to its equivalent; elsewhere (Spanish-only pages such as the
 * home or the other games) Spanish stays on the current page and the other
 * languages open El Peaje in that language.
 */
export default function LanguageSwitcher() {
  const pathname = normalize(usePathname());
  const page = LOCAL_PAGES.find(candidate => LANGUAGES.some(lang => normalize(localPath(lang, candidate)) === pathname));
  const href = (lang: Locale) => page ? localPath(lang, page) : lang === "es" ? (pathname === "/" ? "/" : pathname + "/") : localPath(lang, "home");
  const current = (lang: Locale) => page ? normalize(localPath(lang, page)) === pathname : lang === "es";
  return <nav className="language-switcher" aria-label="Language / Idioma">
    {LANGUAGES.map(lang => <Link prefetch={false} key={lang} href={href(lang)} hrefLang={lang} lang={lang} aria-current={current(lang) ? "page" : undefined} title={LANGUAGE_NAMES[lang]}>{lang.toUpperCase()}</Link>)}
  </nav>;
}
