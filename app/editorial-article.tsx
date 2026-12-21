import Link from "next/link";
import type { ReactNode } from "react";
import AdPlacement from "./ad-placement";
import PageHero from "./page-hero";
import RelatedReading from "./games-shared/related-reading";
import { guideReading } from "@/lib/editorial-links";
import type { SitePath } from "@/lib/site-routes";

export default function EditorialArticle({ path, title, intro, children }: { path: Exclude<SitePath, "/">; title: string; intro: string; children: ReactNode }) {
  return <main className="content-page"><div className="content-shell narrow-content">
    <PageHero path={path} title={title}><p>{intro}</p></PageHero>
    <article className="legal-copy editorial-article">{children}</article>
    <AdPlacement position="after-editorial-article" />
    <nav className="article-related" aria-label="Continuar leyendo"><Link prefetch={false} href="/como-jugar">Reglas</Link><Link prefetch={false} href="/modos-de-juego">Modos</Link><Link prefetch={false} href="/probabilidades">Probabilidades</Link><Link prefetch={false} href="/estrategia">Estrategia</Link><Link prefetch={false} href="/preguntas-frecuentes">Preguntas</Link><Link prefetch={false} href="/juegos">Más juegos</Link></nav>
    <p><Link prefetch={false} className="primary-button" href="/jugar">Llevarlo a la partida →</Link></p>
    <RelatedReading title="Para la próxima partida" links={guideReading(path)} />
  </div></main>;
}
