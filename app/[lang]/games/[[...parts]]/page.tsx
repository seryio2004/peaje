import { notFound } from "next/navigation";
import { ENGLISH_GAME_INDEX, ENGLISH_GAME_SLUGS, englishGameRoute } from "@/lib/english-catalog-routes";
import { localizedMetadata } from "@/lib/i18n";
import { englishCatalogMetadata } from "@/lib/seo";
import { translations } from "@/lib/translations";
import { EnglishCatalog, EnglishGamePage, EnglishListPage } from "../../english-catalog";
import LocalizedContent from "../../localized-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return [[], ["el-peaje"], ...ENGLISH_GAME_SLUGS.flatMap(slug => {
    const { list } = englishGameRoute(slug)!;
    return list ? [[slug], [slug, list]] : [[slug]];
  })].map(parts => ({ lang: "en", parts }));
}

async function resolve({ params }: PageProps<"/[lang]/games/[[...parts]]">) {
  const { lang, parts = [] } = await params;
  if (lang !== "en") notFound();
  if (parts.length === 0) return { kind: "index" } as const;
  if (parts.length === 1 && parts[0] === "el-peaje") return { kind: "peaje" } as const;
  const route = englishGameRoute(parts[0]);
  if (!route) notFound();
  if (parts.length === 1) return { kind: "game", route } as const;
  if (parts.length === 2 && route.listPath && parts[1] === route.list) return { kind: "list", route, path: route.listPath } as const;
  notFound();
}

export async function generateMetadata(props: PageProps<"/[lang]/games/[[...parts]]">) {
  const page = await resolve(props);
  if (page.kind === "peaje") {
    const { title, description } = translations.en.pages.home;
    return localizedMetadata("en", "home", title, description);
  }
  return englishCatalogMetadata(page.kind === "index" ? ENGLISH_GAME_INDEX : page.kind === "game" ? page.route.path : page.path);
}

export default async function Page(props: PageProps<"/[lang]/games/[[...parts]]">) {
  const page = await resolve(props);
  if (page.kind === "peaje") return <LocalizedContent lang="en" page="home" />;
  if (page.kind === "index") return <EnglishCatalog path={ENGLISH_GAME_INDEX} />;
  return page.kind === "game" ? <EnglishGamePage slug={page.route.slug} /> : <EnglishListPage slug={page.route.slug} />;
}
