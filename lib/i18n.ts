import type { Metadata } from "next";
import { siteConfig } from "./config";

export const LANGUAGES = ["es", "en", "it", "de", "fr", "pt"] as const;
export type Locale = (typeof LANGUAGES)[number];
export type ForeignLocale = Exclude<Locale, "es">;
export const FOREIGN_LOCALES = LANGUAGES.filter((lang): lang is ForeignLocale => lang !== "es");
export type LocalPage = "home" | "play" | "rules" | "modes" | "party" | "faq";
export const LOCAL_PAGES: LocalPage[] = ["home", "play", "rules", "modes", "party", "faq"];

/**
 * Translated pages exist only for El Peaje. Their home pages are alternates of
 * the Spanish game page `/juegos/el-peaje/`, not of the Spanish site home `/`.
 */
const slugs: Record<Locale, Record<LocalPage, string>> = {
  es: { home: "juegos/el-peaje", play: "jugar", rules: "como-jugar", modes: "modos-de-juego", party: "previa", faq: "preguntas-frecuentes" },
  en: { home: "", play: "play", rules: "how-to-play", modes: "game-modes", party: "party-card-game", faq: "faq" },
  it: { home: "", play: "gioca", rules: "come-si-gioca", modes: "modalita-di-gioco", party: "gioco-per-feste", faq: "domande-frequenti" },
  de: { home: "", play: "spielen", rules: "spielregeln", modes: "spielmodi", party: "party-kartenspiel", faq: "haeufige-fragen" },
  fr: { home: "", play: "jouer", rules: "regles-du-jeu", modes: "modes-de-jeu", party: "jeu-de-soiree", faq: "questions-frequentes" },
  pt: { home: "", play: "jogar", rules: "como-jogar", modes: "modos-de-jogo", party: "jogo-para-festas", faq: "perguntas-frequentes" },
};
/** Open Graph expects language_TERRITORY; Portuguese copy is European. */
export const OG_LOCALES: Record<Locale, string> = { es: "es_ES", en: "en_US", it: "it_IT", de: "de_DE", fr: "fr_FR", pt: "pt_PT" };
export function ogAlternateLocales(current: Locale): string[] {
  return LANGUAGES.filter(locale => locale !== current).map(locale => OG_LOCALES[locale]);
}
export const LANGUAGE_NAMES: Record<Locale, string> = { es: "Español", en: "English", it: "Italiano", de: "Deutsch", fr: "Français", pt: "Português" };
export function isForeignLocale(value: string): value is ForeignLocale {
  return FOREIGN_LOCALES.includes(value as ForeignLocale);
}
export function localPath(locale: Locale, page: LocalPage): string {
  const prefix = locale === "es" ? "" : "/" + locale;
  const slug = slugs[locale][page];
  return prefix + (slug ? "/" + slug : "") + "/";
}
export function pageForSlug(locale: ForeignLocale, slug: string): LocalPage | undefined {
  return LOCAL_PAGES.find(page => page !== "home" && slugs[locale][page] === slug);
}
export function languageAlternates(page: LocalPage): Record<string, string> {
  return Object.fromEntries([...LANGUAGES.map(locale => [locale, siteConfig.siteUrl + localPath(locale, page)]), ["x-default", siteConfig.siteUrl + localPath("es", page)]]);
}
export function localizedMetadata(locale: ForeignLocale, page: LocalPage, title: string, description: string): Metadata {
  const url = siteConfig.siteUrl + localPath(locale, page);
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: { type: "website", locale: OG_LOCALES[locale], alternateLocale: ogAlternateLocales(locale), siteName: "El Peaje", title, description, url, images: [{ url: siteConfig.siteUrl + "/share-image.png", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [siteConfig.siteUrl + "/share-image.png"] },
  };
}
