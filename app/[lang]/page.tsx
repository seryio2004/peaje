import { notFound } from "next/navigation";
import { FOREIGN_LOCALES, isForeignLocale, localizedMetadata } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import { englishCatalogMetadata } from "@/lib/seo";
import { EnglishCatalog } from "./english-catalog";
import LocalizedContent from "./localized-content";

export const dynamicParams = false;
export function generateStaticParams() { return FOREIGN_LOCALES.map(lang => ({ lang })); }

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isForeignLocale(lang)) notFound();
  if (lang === "en") return englishCatalogMetadata("/en/");
  const { title, description } = translations[lang].pages.home;
  return localizedMetadata(lang, "home", title, description);
}
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isForeignLocale(lang)) notFound();
  if (lang === "en") return <EnglishCatalog path="/en/" />;
  return <LocalizedContent lang={lang} page="home" />;
}
