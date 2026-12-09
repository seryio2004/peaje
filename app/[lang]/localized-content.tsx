import Link from "next/link";
import type { ForeignLocale, LocalPage } from "@/lib/i18n";
import { localPath } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import GameArt from "../games-shared/game-art";
import { localizedPageStructuredData, serializeJsonLd } from "@/lib/seo";

export default function LocalizedContent({ lang, page }: { lang: ForeignLocale; page: Exclude<LocalPage, "play"> }) {
  const copy = translations[lang];
  const content = copy.pages[page];
  const ctaPage = page === "home" || page === "rules" || page === "modes" || page === "party" || page === "faq" ? "play" : "home";
  return <main className="content-page localized-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(localizedPageStructuredData(lang, page, content.title, content.description, copy.homeLabel)) }} />
    <div className="content-shell">
      {page === "home"
        ? <header className="hero-card gs-hero">
          <GameArt slug="el-peaje" eager />
          <div className="gs-hero-text">
            <h1>{content.title}</h1>
            <p>{content.intro}</p>
            <Link prefetch={false} className="primary-button" href={localPath(lang, ctaPage)}>{content.cta}</Link>
          </div>
        </header>
        : <header className="content-page-hero hero-card">
          <div className="guide-wayfinding"><Link prefetch={false} href={localPath(lang, "home")}>← {copy.homeLabel}</Link></div>
          <h1>{content.title}</h1>
          <div className="content-page-intro"><p>{content.intro}</p><Link prefetch={false} className="primary-button" href={localPath(lang, ctaPage)}>{content.cta}</Link></div>
        </header>}
      {content.sections.map((section, index) => <section className="content-section" key={section.heading} aria-labelledby={"section-" + index}>
        <div className="content-heading"><h2 id={"section-" + index}>{section.heading}</h2>{section.body && <p>{section.body}</p>}</div>
        {section.items && <div className="variants-grid mode-detail-grid">{section.items.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>}
        {section.link && <p><Link prefetch={false} className="secondary-button" href={localPath(lang, section.link)}>{section.linkLabel} →</Link></p>}
      </section>)}
    </div>
  </main>;
}
