import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "El Peaje",
    short_name: "El Peaje",
    description: "Juegos para previas y quedadas con un solo móvil.",
    lang: "es",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b2a30",
    theme_color: "#0b2a30",
    icons: [
      { src: "/peaje-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/peaje-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/peaje-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
