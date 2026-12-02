import type { ReactNode } from "react";
import PageBreadcrumb from "./page-breadcrumb";
import { sitePage, type SitePath } from "@/lib/site-routes";

export default function PageHero({
  kicker,
  path,
  title,
  children,
}: {
  kicker: string;
  path: Exclude<SitePath, "/">;
  title: string;
  children: ReactNode;
}) {
  // El Peaje's guides get the same cream card header as the game pages.
  const card = sitePage(path).parent === "/juegos/el-peaje" || path === "/compartir";
  return (
    <header className={card ? "content-page-hero hero-card" : "content-page-hero"}>
      <div className="guide-wayfinding"><PageBreadcrumb path={path} title={title} /><span>EP-52 / GUÍA DE RUTA</span></div>
      {/* Before the kicker so that on phones it floats beside the title instead of over it. */}
      <span className="guide-stamp" aria-hidden="true">♠</span>
      <p className="content-kicker">{kicker}</p>
      <h1>{title}</h1>
      <div className="content-page-intro">{children}</div>
    </header>
  );
}
