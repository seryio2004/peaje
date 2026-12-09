import type { Metadata } from "next";
import { serializeJsonLd, siteStructuredData } from "@/lib/seo";
import PrivacyRuntime from "../privacy-runtime";
import Metrics from "../metrics";
import ServiceWorkerRegistration from "../service-worker-registration";
import { siteConfig } from "@/lib/config";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";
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
  title: {
    default: "El Peaje | Juegos para previas con un solo móvil",
    template: "%s | El Peaje",
  },
  description:
    "Juegos para previas y quedadas con un solo móvil: El Peaje, El impostor, Yo nunca, Verdad o reto y más, gratis y sin registro.",
  applicationName: "El Peaje",
  category: "games",
  icons: { apple: "/peaje-192.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={fontVariables}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteStructuredData()) }} />
        <div className="site-page">
          <SiteHeader />
          {children}
          <SiteFooter />
          <PrivacyRuntime />
          <Metrics />
          <ServiceWorkerRegistration />
        </div>
      </body>
    </html>
  );
}
