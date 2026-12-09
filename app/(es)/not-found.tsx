import Link from "next/link";

export default function NotFound() {
  return (
    <main className="content-page">
      <div className="content-shell narrow-content">
        <section className="content-page-hero">
          <h1>Esta ruta no existe.</h1>
          <div className="content-page-intro">
            <p>El enlace puede haber cambiado. Puedes volver al inicio o elegir un juego.</p>
            <Link className="primary-button" href="/">Volver al inicio</Link>
            <Link className="secondary-button" href="/juegos">Ver todos los juegos</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
