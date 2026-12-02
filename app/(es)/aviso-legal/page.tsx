import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/aviso-legal");

export default function LegalNoticePage() {
  return (
    <main className="content-page legal-page">
      <div className="content-shell narrow-content">
        <PageHero path="/aviso-legal" kicker="Información legal" title="Aviso legal">
          <p>Última actualización: 2 de diciembre de 2026.</p>
        </PageHero>
        <div className="content-ad-layout">
          <div className="legal-copy">
          <section><h2>Datos identificativos</h2><p>El titular y responsable de este sitio web (<a href={siteConfig.siteUrl}>{siteConfig.siteUrl}</a>) es <strong>Sergio Rodríguez Martínez</strong> (persona física). El proyecto es gratuito y actualmente no realiza actividad económica, no muestra publicidad ni recibe ingresos. Puedes contactar con el titular en <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p></section>
          <section><h2>Objeto del sitio</h2><p>El Peaje es un sitio gratuito de juegos para previas y quedadas que se juegan con un solo móvil, accesible desde <a href={siteConfig.siteUrl}>{siteConfig.siteUrl}</a>. Ofrece juegos que funcionan en el navegador, sin registro ni instalación, y contenido informativo sobre sus reglas, consejos y listas de preguntas, palabras y retos. Los juegos están pensados para grupos de personas adultas que se reúnen en casa.</p></section>
          <section><h2>Uso del contenido</h2><p>Los textos, el diseño, el código y los recursos gráficos están protegidos por la normativa aplicable y por las condiciones de licencia que, en su caso, figuren en el repositorio del proyecto. No se concede autorización para presentarlos como obra propia.</p></section>
          <section><h2>Responsabilidad</h2><p>Se procura mantener los juegos disponibles y correctos, pero no se garantiza un funcionamiento ininterrumpido en todos los dispositivos. Las penalizaciones, peajes y retos de cualquier juego los decide cada grupo: deben ser voluntarios, breves y seguros, y cualquier persona puede pasar sin dar explicaciones. El sitio no propone ni avala consecuencias que pongan en riesgo a nadie.</p></section>
          <section><h2>Enlaces externos</h2><p>Las páginas de GitHub, Cloudflare y Google enlazadas pertenecen a terceros y se rigen por sus propias condiciones y políticas.</p></section>
          <section><h2>Contacto</h2><p>Para consultas sobre el sitio, privacidad o derechos relacionados con los datos personales, escribe a <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p></section>
          </div>
        </div>
      </div>
    </main>
  );
}
