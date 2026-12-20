declare global {
  interface Window {
    peajeMetrics?: {
      page(): void;
      send(body: { event: string; game_slug: string }): boolean;
    };
  }
}

// Included in the document's inline CSP hashes when the static export is hardened.
export const METRICS_SCRIPT = String.raw`(() => {
  if (navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  let previousPath;
  // The view of the current page, until a person touches, clicks, scrolls with
  // the wheel or types on it. Crawlers that render the page never do.
  let pendingHit;
  function send(body) {
    if (document.prerendering) return false;
    try {
      fetch("/api/v", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        keepalive: true,
        body: JSON.stringify(body)
      }).catch(() => {});
      return true;
    } catch { return false; }
  }
  function page() {
    if (document.prerendering) return;
    const url = new URL(location.href);
    const path = url.pathname;
    if (path === previousPath) return;
    let referrer = previousPath ? url.hostname : "";
    if (!previousPath && document.referrer) {
      try { referrer = new URL(document.referrer).hostname; } catch {}
    }
    const language = (navigator.language || "").toLowerCase().split("-")[0];
    const hit = {
      path,
      device: matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop",
      language: /^[a-z]{2,3}$/.test(language) ? language : "und"
    };
    if (referrer.length <= 160 && /^[a-z0-9.-]+\.[a-z][a-z0-9-]*$/.test(referrer)) {
      hit.referrer = referrer;
    }
    for (const field of ["utm_source", "utm_medium", "utm_campaign"]) {
      const value = url.searchParams.get(field)?.toLowerCase();
      if (value && /^[a-z0-9][a-z0-9._-]{0,63}$/.test(value)) hit[field] = value;
    }
    previousPath = path;
    pendingHit = hit;
    send(hit);
  }
  function engaged(event) {
    if (!pendingHit || !event.isTrusted) return;
    send(Object.assign({}, pendingHit, { engaged: true }));
    pendingHit = undefined;
  }
  for (const type of ["pointerdown", "touchstart", "keydown", "wheel"]) {
    window.addEventListener(type, engaged, { capture: true, passive: true });
  }
  window.peajeMetrics = { page, send };
  if (document.prerendering) document.addEventListener("prerenderingchange", page, { once: true });
  else page();
  window.addEventListener("pageshow", event => {
    if (event.persisted) {
      previousPath = undefined;
      page();
    }
  });
})();`;

const COUNTED_EVENTS = new Set(["game_start", "game_end", "game_share", "game_next_click"]);

export function hasGameMetrics(): boolean {
  return typeof window !== "undefined" && !!window.peajeMetrics;
}

export function recordGameMetric(event: string, slug: string | undefined): void {
  if (typeof window !== "undefined" && slug && COUNTED_EVENTS.has(event)) {
    window.peajeMetrics?.send({ event, game_slug: slug });
  }
}
