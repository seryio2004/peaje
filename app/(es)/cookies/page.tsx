import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import ConsentControls from "../../consent-controls";
import PageHero from "../../page-hero";

export const metadata = pageMetadata("/cookies");
export default function CookiesPage() {
  return <main className="content-page legal-page"><div className="content-shell narrow-content">
    <PageHero path="/cookies" title="Cookies y preferencias de privacidad"><p>Última actualización: 22 de diciembre de 2026.</p></PageHero>
    <div className="content-ad-layout">
      <div className="legal-copy">
      <section><h2>Para qué se utilizan</h2><p>El navegador guarda tus preferencias y algunos datos que permiten jugar sin conexión o retomar una partida. El inventario indica qué se guarda y cuándo se borra.</p></section>
      <section><h2>Medición de visitas sin cookies</h2><p>Contamos páginas vistas, su procedencia y acciones de juego sin guardar identificadores ni usar el almacenamiento del navegador. La estimación de visitantes usa una huella temporal que se borra cada día en el servidor. Conservamos los recuentos 90 días. En la <Link prefetch={false} href="/privacidad">política de privacidad</Link> puedes ver qué datos se envían y cómo excluirte con un ajuste del navegador.</p><p>Cloudflare Web Analytics mide también las visitas y los tiempos de carga. Tampoco usa cookies ni el almacenamiento del navegador.</p></section>
      <section><h2>Tus preferencias</h2><ConsentControls /></section>
      <section><h2>Inventario de tecnologías</h2><div className="cookie-table-wrap"><table className="cookie-table">
        <thead><tr><th scope="col">Tecnología y proveedor</th><th scope="col">Finalidad</th><th scope="col">Duración y permiso</th></tr></thead>
        <tbody>
          <tr><td>peaje.consent.v2<br />localStorage · El Peaje</td><td>Recordar aceptación o rechazo, versión de la política y fecha de elección.</td><td>Hasta 180 días. Necesaria para gestionar tus preferencias.</td></tr>
          <tr><td>Registro del service worker y caché sin conexión (Cache Storage)<br />El Peaje</td><td>Guardar copias de la portada, el catálogo, los juegos y sus recursos para que funcionen sin conexión. Es almacenamiento técnico necesario para ese modo y no rastrea tu actividad.</td><td>La caché anterior se borra al activarse una actualización. El registro y la caché se pueden eliminar borrando los datos del sitio en el navegador.</td></tr>
          <tr><td>peaje.players.v1<br />localStorage · El Peaje</td><td>Recordar los nombres de jugadores que escribas en los juegos de pasar el móvil, para no teclearlos en cada partida. No sale de tu navegador.</td><td>Hasta que borres la lista o el almacenamiento del navegador. Solo se crea si añades jugadores.</td></tr>
          <tr><td>peaje.mayor-o-menor.record.v1<br />localStorage · El Peaje</td><td>Guardar tu mejor racha en Mayor o menor exprés para mostrarla en la siguiente partida. Es solo un número.</td><td>Hasta que borres el almacenamiento del navegador. Solo se crea al jugar a Mayor o menor.</td></tr>
          <tr><td>peaje.impostor.v1<br />sessionStorage · El Peaje</td><td>Recuperar la partida de El impostor en curso si recargas la página (jugadores, palabra y marcador de la sesión).</td><td>Hasta cerrar la pestaña. Solo se crea al jugar a El impostor.</td></tr>
          <tr><td>peaje.cartas-vistas.v1<br />sessionStorage · El Peaje</td><td>Recordar qué frases o preguntas ya han salido en los juegos de cartas para no repetirlas en la misma sesión.</td><td>Hasta cerrar la pestaña. Solo se crea al jugar a esos juegos.</td></tr>
          <tr><td>peaje.analytics-session.v1<br />sessionStorage · El Peaje</td><td>Identificador aleatorio y contador de partidas por sesión. No incluye nombres ni correos.</td><td>Hasta cerrar la pestaña; se renueva tras 30 minutos sin eventos. Solo con consentimiento analítico.</td></tr>
        </tbody>
      </table></div><p>La versión anterior de preferencias (peaje.consent.v1) no se reutiliza y se elimina al guardar una nueva elección. Si el almacenamiento está bloqueado, la elección se conserva solo en memoria hasta recargar.</p></section>
      <section><h2>Cambiar o retirar el permiso</h2><p>Puedes hacerlo desde esta página o mediante «Preferencias de cookies» en el pie de página y en la cabecera de la partida. Cerrar el panel o seguir navegando no cambia tu elección. Al retirar el permiso de medición local, se borra su sesión. También puedes borrar el almacenamiento desde los ajustes del navegador.</p></section>
      <section><h2>Publicidad de Google AdSense</h2><p>La versión actual no carga anuncios, cookies publicitarias ni una plataforma publicitaria de consentimiento. El juego permanece sin publicidad. La información siguiente describe lo que deberá revisarse y configurarse antes de una futura activación en páginas editoriales.</p><p>En las páginas que muestren anuncios, Google y los proveedores publicitarios seleccionados pueden utilizar cookies y tecnologías similares para mostrar y medir anuncios, limitar su repetición, prevenir el fraude y, si lo autorizas, personalizar la publicidad según tus visitas a esta y otras webs. Estas tecnologías pueden proceder de dominios de Google, como google.com o doubleclick.net. Los nombres y plazos concretos varían según el proveedor, navegador, región y preferencias; se detallan en el panel de consentimiento y en la información de cada proveedor.</p><p>«Privacidad y mensajes» de Google permite aceptar, rechazar o configurar las finalidades y consultar los proveedores publicitarios. El permiso publicitario se modifica desde el enlace de privacidad de esa plataforma; los controles de analítica de esta página no lo gestionan. Desactivar la personalización en la <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">configuración de anuncios de Google</a> no equivale a retirar el consentimiento en esta web. Consulta <a href="https://policies.google.com/technologies/ads?hl=es" target="_blank" rel="noreferrer">cómo utiliza Google las cookies publicitarias</a>.</p></section>
      <section><h2>Más información</h2><p>Consulta la <Link prefetch={false} href="/privacidad">política de privacidad</Link> y la <Link prefetch={false} href="/contacto">página de contacto</Link>.</p></section>
      </div>
    </div>
  </div></main>;
}
