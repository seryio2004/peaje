import type { MetadataRoute } from "next";
import seoRefreshes from "../config/seo-refreshes.json";
import { FOREIGN_LOCALES, LOCAL_PAGES, localPath, languageAlternates } from "../lib/i18n";
import { siteConfig } from "../lib/config";
import { ENGLISH_CATALOG_PATHS, SITE_PAGES, type SitePath } from "../lib/site-routes";
import { catalogAlternates, siteUrl } from "../lib/seo";

const refreshes: Record<string, string> = seoRefreshes;
const lastModified = (path: string) => {
  const key = path === "/" ? "/" : "/" + path.replace(/^\/+|\/+$/g, "");
  return refreshes[key] ? { lastModified: refreshes[key] } : {};
};

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  if (siteConfig.environment !== "production") return [];
  const spanish = (Object.keys(SITE_PAGES) as SitePath[]).map(path => {
    const page = LOCAL_PAGES.find(key => localPath("es", key) === siteUrl(path).replace(siteConfig.siteUrl, ""));
    const languages = page ? languageAlternates(page) : catalogAlternates(path);
    return { url: siteUrl(path), ...lastModified(path), ...(languages ? { alternates: { languages } } : {}) };
  });
  const translated = FOREIGN_LOCALES.flatMap(lang => LOCAL_PAGES.map(page => {
    const path = localPath(lang, page);
    return {
      url: siteConfig.siteUrl + path,
      ...lastModified(path),
      alternates: { languages: languageAlternates(page) },
    };
  }));
  const english = ENGLISH_CATALOG_PATHS.map(path => ({
    url: siteUrl(path),
    ...lastModified(path),
    alternates: { languages: catalogAlternates(path) },
  }));
  return [...spanish, ...translated, ...english];
}
