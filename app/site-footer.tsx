import PrivacySettingsButton from "./privacy-settings-button";
import LanguageSwitcher from "./language-switcher";
import Link from "next/link";
import { FOOTER_GROUPS, SITE_PAGES } from "@/lib/site-routes";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>El Peaje</strong>
        <p>Juegos para previas y quedadas con un solo móvil. Gratis y sin registro.</p>
        <p className="site-footer-languages">El Peaje, el juego de cartas, también en otros idiomas:</p>
        <LanguageSwitcher />
      </div>
      <div className="site-footer-groups">
        {FOOTER_GROUPS.map((group, index) => (
          <nav aria-labelledby={"footer-group-" + index} key={group.title}>
            <h2 id={"footer-group-" + index}>{group.title}</h2>
            {group.paths.map(path => <Link prefetch={false} href={path} key={path}>{SITE_PAGES[path].label}</Link>)}
            {index === FOOTER_GROUPS.length - 1 && <PrivacySettingsButton />}
          </nav>
        ))}
      </div>
    </footer>
  );
}
