import Link from "next/link";
import { HEADER_PATHS, SITE_PAGES, type SitePath } from "@/lib/site-routes";

const HEADER_LABELS: Partial<Record<SitePath, string>> = {
  "/recomendador-de-juegos": "Recomendador",
};

const links = (className?: string) => HEADER_PATHS.map(path => (
  <Link prefetch={false} href={path} key={path} className={className}>{HEADER_LABELS[path] ?? SITE_PAGES[path].label}</Link>
));

/**
 * Compact header: brand + inline links on wide screens, a native <details>
 * menu on phones (works without JavaScript). Languages live in the footer.
 */
export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link prefetch={false} className="site-brand" href="/" title="Ir al inicio: juegos para previas">
        <span aria-hidden="true">P</span>
        El Peaje
      </Link>
      <nav className="site-nav-wide" aria-label="Navegación principal">{links()}</nav>
      <details className="site-menu">
        <summary className="site-menu-toggle" aria-label="Abrir menú">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
        </summary>
        <nav aria-label="Menú">{links()}</nav>
      </details>
    </header>
  );
}
