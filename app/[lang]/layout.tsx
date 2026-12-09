import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { isForeignLocale, LOCAL_PAGES, localPath } from "@/lib/i18n";
import { translations } from "@/lib/translations";
import { serializeJsonLd, siteStructuredData } from "@/lib/seo";
import LanguageSwitcher from "../language-switcher";
import PrivacySettingsButton from "../privacy-settings-button";
import { gameText as t } from "@/lib/game-i18n";
import PrivacyRuntime from "../privacy-runtime";
import Metrics from "../metrics";
import ServiceWorkerRegistration from "../service-worker-registration";
import { fontVariables } from "../fonts";
import "../globals.css";
import "../editorial.css";
import "../journey.css";
import "../measurement.css";
import "../sharing.css";
import "../games-shared/games.css";
import "../neon.css";
import "../composicion.css";

export const metadata: Metadata = {
  robots: siteConfig.environment === "production" ? { index: true, follow: true } : { index: false, follow: false },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: "El Peaje", category: "games",
  icons: { apple: "/peaje-192.png" },
};

export default async function LanguageLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isForeignLocale(lang)) notFound();
  const copy = translations[lang];
  const peajeLinks = LOCAL_PAGES.filter(page => page !== "party" && page !== "faq").map(page => <Link prefetch={false} href={localPath(lang, page)} key={page}>{copy.nav[page]}</Link>);
  const headerLinks = lang === "en" ? [<Link prefetch={false} href="/en/games/" key="games">Games</Link>, ...peajeLinks] : peajeLinks;
  return <html lang={lang} className={fontVariables}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteStructuredData()) }} />
    <div className="site-page">
    <header className="site-header site-header-localized">
      <Link prefetch={false} className="site-brand" href={lang === "en" ? "/en/" : localPath(lang, "home")} ><span aria-hidden="true">P</span>El Peaje</Link>
      <nav className="site-nav-wide" aria-label={t(lang, "Navegación principal")}>{headerLinks}</nav>
      <div className="site-nav-wide site-lang-wide"><LanguageSwitcher /></div>
      {/* Phones: the same compact <details> menu as the Spanish header, with the languages inside. */}
      <details className="site-menu">
        <summary className="site-menu-toggle" aria-label={t(lang, "Navegación principal")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
        </summary>
        <div className="site-menu-panel"><nav aria-label={t(lang, "Navegación principal")}>{headerLinks}</nav><LanguageSwitcher /></div>
      </details>
    </header>
    {children}
    <footer className="site-footer"><div><strong>El Peaje</strong><p>{copy.footer}</p></div>
      <nav aria-label={t(lang, "Más páginas")}>{LOCAL_PAGES.filter(page => page === "party" || page === "faq").map(page => <Link prefetch={false} key={page} href={localPath(lang, page)}>{copy.nav[page]}</Link>)}<Link prefetch={false} href="/sobre-el-juego/">{lang === "en" ? "About (Spanish)" : lang === "it" ? "Progetto (spagnolo)" : lang === "de" ? "Projekt (Spanisch)" : lang === "fr" ? "Projet (espagnol)" : "Projeto (espanhol)"}</Link><Link prefetch={false} href="/contacto/">{lang === "en" ? "Contact (Spanish)" : lang === "it" ? "Contatto (spagnolo)" : lang === "de" ? "Kontakt (Spanisch)" : lang === "fr" ? "Contact (espagnol)" : "Contacto (espanhol)"}</Link><Link prefetch={false} href="/privacidad/">{lang === "en" ? "Privacy (Spanish)" : lang === "it" ? "Privacy (spagnolo)" : lang === "de" ? "Datenschutz (Spanisch)" : lang === "fr" ? "Confidentialité (espagnol)" : "Privacidade (espanhol)"}</Link><Link prefetch={false} href="/cookies/">Cookies ({lang === "en" ? "Spanish" : lang === "it" ? "spagnolo" : lang === "de" ? "Spanisch" : lang === "fr" ? "espagnol" : "espanhol"})</Link><Link prefetch={false} href="/aviso-legal/">{copy.legalLabel}</Link><PrivacySettingsButton locale={lang} /></nav>
    </footer>
    <PrivacyRuntime locale={lang} />
    <Metrics />
    <ServiceWorkerRegistration />
  </div></body></html>;
}
