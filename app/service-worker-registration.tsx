"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    // The static build generates /sw.js after Next exports its routes and assets.
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(error => {
      console.warn("El Peaje: no se pudo activar el modo sin conexión.", error);
    });
  }, []);

  return null;
}
