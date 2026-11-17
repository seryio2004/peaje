import Link from "next/link";
import { Fragment } from "react";
import { breadcrumbTrail, pageStructuredData, serializeJsonLd } from "@/lib/seo";
import type { SitePath } from "@/lib/site-routes";

/**
 * Visible breadcrumb plus its WebPage/BreadcrumbList JSON-LD. The trail follows
 * `parent` in lib/site-routes.ts. Pass `structuredData` to replace the default
 * graph (game pages add their Game node); it must describe the same trail.
 */
export default function PageBreadcrumb({ path, title, structuredData }: { path: Exclude<SitePath, "/">; title: string; structuredData?: object }) {
  const trail = breadcrumbTrail(path, title);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData ?? pageStructuredData(path, title)) }} />
    <nav className="article-breadcrumb" aria-label="Ruta de navegación">
      {trail.slice(0, -1).map(item => <Fragment key={item.path}><Link prefetch={false} href={item.path}>{item.name}</Link><span aria-hidden="true"> / </span></Fragment>)}
      <span aria-current="page">{title}</span>
    </nav>
  </>;
}
