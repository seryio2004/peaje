import type { Metadata } from "next";
import NotFound from "./(es)/not-found";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import { fontVariables } from "./fonts";
import "./globals.css";
import "./editorial.css";
import "./journey.css";
import "./games-shared/games.css";
import "./neon.css";
import "./composicion.css";

export const metadata: Metadata = {
  title: "Página no encontrada | El Peaje",
  description: "Esta dirección no existe en El Peaje. Vuelve al inicio para elegir uno de los juegos para previas con un solo móvil.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontVariables}>
      <body>
        <div className="site-page">
          <SiteHeader />
          <NotFound />
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
