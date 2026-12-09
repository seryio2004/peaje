import type { ReactNode } from "react";
import PageBreadcrumb from "./page-breadcrumb";
import { sitePage, type SitePath } from "@/lib/site-routes";

export default function PageHero({
  path,
  title,
  children,
}: {
  path: Exclude<SitePath, "/">;
  title: string;
  children: ReactNode;
}) {
  // El Peaje's guides get the same cream card header as the game pages.
  const card = sitePage(path).parent === "/juegos/el-peaje" || path === "/compartir";
  return (
    <header className={card ? "content-page-hero hero-card" : "content-page-hero"}>
      <div className="guide-wayfinding"><PageBreadcrumb path={path} title={title} /></div>
      <h1>{title}</h1>
      <div className="content-page-intro">{children}</div>
    </header>
  );
}
