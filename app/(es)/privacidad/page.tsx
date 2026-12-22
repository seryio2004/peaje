import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import Link from "next/link";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/privacidad");

export default function PrivacyPage() {
  return (
    <main className="content-page legal-page">
      <div className="content-shell narrow-content">
        <PageHero path="/privacidad" title="Privacidad">
          <p>Última actualización: 22 de diciembre de 2026.</p>
        </PageHero>
        <div className="content-ad-layout">
          <div className="legal-copy">
          <section>
            <h2>Responsable del tratamiento</h2>
            <p>El responsable del tratamiento de los datos en este sitio web es <strong>Sergio Rodríguez Martínez</strong> (persona física). Para consultas sobre privacidad o para ejercer tus derechos, escribe a <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. También puedes consultar el <Link prefetch={false} href="/aviso-legal">aviso legal</Link>.</p>
          </section>
          <section>
            <h2>Datos tratados y finalidades</h2>
            <p>El juego no exige registro ni formulario. Las cartas y el estado de la partida se mantienen en la memoria del navegador; no enviamos los resultados a un servidor propio. Guardamos localmente tu elección de privacidad para recordarla y respetarla. Si escribes nombres de jugadores en un juego, se guardan solo en tu navegador para la siguiente partida y puedes borrarlos desde el propio juego. Algunos juegos guardan también en tu navegador tu mejor racha, la partida en curso (para recuperarla si recargas) o las cartas ya vistas en la sesión; el detalle está en la <Link prefetch={false} href="/cookies">página de cookies</Link>. Nada de eso sale de tu dispositivo.</p>
            <p>Para poder jugar sin conexión, el navegador registra un programa técnico (service worker) y guarda copias de las páginas y los recursos de los juegos en su caché (Cache Storage). Este almacenamiento es necesario para el modo sin conexión. Contiene archivos del sitio, funciona aunque rechaces la analítica y no rastrea tu actividad. Puedes borrarlo desde los ajustes de datos del sitio en el navegador.</p>
            <p>En la frente puede usar el sensor de movimiento y orientación del móvil para detectar los giros de acierto y pase y mantener la palabra derecha cuando la pantalla tiene el giro bloqueado. Solo accede a estas lecturas en el navegador mientras hay un turno activo en pantalla y si tienes activada la opción de inclinación; en iOS (iPhone e iPad), el navegador te pide permiso antes de empezar el turno, y si lo rechazas o tu dispositivo no tiene sensor puedes jugar igualmente con los botones en pantalla. Las lecturas se procesan solo en la memoria del dispositivo y se descartan al instante: no se guardan ni se envían a ningún servidor ni a la analítica.</p>
            <p>Cloudflare, proveedor de alojamiento de este sitio mediante Workers y recursos estáticos, recibe los datos técnicos necesarios para atender las solicitudes y proteger el servicio, como la dirección IP y los datos de la petición. La base de este tratamiento es el interés legítimo en mantener la web disponible y segura.</p>
          </section>
          <section>
            <h2>Cómo contamos las visitas</h2>
            <p>Medimos qué páginas se abren y qué juegos se empiezan, terminan, comparten o eligen al final de otra partida. De cada visita recibimos la ruta, el dominio de procedencia, las etiquetas de campaña UTM válidas, el idioma principal y si la ventana es de tamaño móvil o de escritorio. Cloudflare indica el país aproximado. De las acciones de juego solo recibimos el nombre de la acción y el código del juego.</p>
            <p>Para estimar cuántos visitantes distintos hay cada día, el servidor calcula una huella temporal con la IP, la cabecera de navegador y una clave que cambia a medianoche UTC. Sirve para evitar duplicados dentro del día. No guardamos la IP ni la cabecera completa en las métricas. La huella y la clave diaria se eliminan al cambiar de día, y los recuentos se borran a los 90 días.</p>
            <p>Esta medición funciona sin cookies, sin identificadores en tu dispositivo y sin guardar ni consultar su almacenamiento. La base del tratamiento es nuestro interés legítimo en saber qué páginas y juegos se usan. Puedes excluir tus visitas y tus acciones de juego activando el Control Global de Privacidad (GPC) o la opción «No rastrear» (DNT) si tu navegador la ofrece.</p>
            <p>Además usamos Cloudflare Web Analytics para contrastar esos recuentos y saber cuánto tardan en cargar las páginas. Es un programa de Cloudflare que se carga con cada página y le envía la dirección visitada, la página de procedencia, los tiempos de carga y el tipo de navegador y dispositivo. No usa cookies ni guarda nada en tu dispositivo. Nosotros solo vemos totales. GPC y DNT no desactivan esta medición; para evitarla, bloquea static.cloudflareinsights.com en el navegador. Cloudflare explica <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noreferrer">cómo funciona</a>.</p>
          </section>
          <section>
            <h2>Google AdSense y publicidad</h2><p>La versión actual no carga anuncios, cookies publicitarias ni una plataforma publicitaria de consentimiento. El juego permanece sin publicidad. La información siguiente describe lo que deberá revisarse y configurarse antes de una futura activación en páginas editoriales.</p>
            <p>En las páginas que muestren anuncios de Google AdSense, las preferencias publicitarias se gestionan mediante la plataforma de consentimiento «Privacidad y mensajes» de Google.</p>
            <p>Los proveedores publicitarios externos, incluido Google, pueden utilizar cookies o tecnologías similares para mostrar anuncios basados en visitas anteriores a esta web o a otras. Las cookies publicitarias permiten a Google y a sus socios mostrar anuncios basados en esas visitas. Según las preferencias y la configuración aplicable, podrán mostrarse anuncios personalizados o no personalizados.</p>
            <p>Puedes gestionar la publicidad personalizada en la <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">configuración de anuncios de Google</a>. El panel de consentimiento informa sobre los proveedores participantes y sus finalidades. Consulta también <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noreferrer">cómo utiliza Google los datos de sitios asociados</a>.</p>
          </section>
          <section>
            <h2>Destinatarios y conservación</h2>
            <p>Cloudflare presta el alojamiento y la medición de Web Analytics. En las páginas con publicidad pueden intervenir Google y los proveedores seleccionados en el panel de consentimiento. Cada proveedor puede tratar datos desde otros países conforme a su propia información de privacidad y las garantías aplicables; sus detalles se indican en ese panel.</p>
            <p>La elección de privacidad se conserva en el navegador hasta 180 días. La sesión analítica local, si se habilita y consientes, dura hasta cerrar la pestaña y caduca tras 30 minutos sin eventos. Para los datos técnicos tratados por Cloudflare y, cuando corresponda, los datos publicitarios de Google, consulta sus respectivas <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">políticas de privacidad</a> y <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">conservación</a>.</p>
          </section>
          <section>
            <h2>Tus derechos</h2>
            <p>Puedes solicitar el acceso, rectificación, supresión, oposición o limitación del tratamiento, así como la portabilidad cuando proceda, escribiendo a <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. Puedes retirar el permiso de analítica desde la <Link prefetch={false} href="/cookies">página de cookies</Link> y gestionar las preferencias publicitarias desde el enlace de privacidad de su panel de consentimiento. La retirada no afecta al tratamiento anterior. Si consideras que no se han atendido tus derechos, puedes reclamar ante la <a href="https://www.aepd.es/" target="_blank" rel="noreferrer">Agencia Española de Protección de Datos</a>.</p>
          </section>
          </div>
        </div>
      </div>
    </main>
  );
}
