import { canLoadCloudflareAnalytics, siteConfig } from "./config";

const BEACON_ID = "peaje-cloudflare-analytics";

export function loadCloudflareBeacon(doc: Document, consent: boolean, onError: () => void): boolean {
  if (!canLoadCloudflareAnalytics(consent)) return false;
  if (doc.getElementById(BEACON_ID)) return true;

  const script = doc.createElement("script");
  script.id = BEACON_ID;
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.defer = true;
  script.dataset.cfBeacon = JSON.stringify({ token: siteConfig.cloudflareToken, spa: true });
  script.onerror = () => {
    script.remove();
    onError();
  };
  doc.body.appendChild(script);
  return true;
}
