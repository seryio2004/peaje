import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { writeServiceWorker } from "./pwa.mjs";

export function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/\bsrc\s*=/i.test(match[1]) && match[2]) hashes.add("'sha256-" + createHash("sha256").update(match[2]).digest("base64") + "'");
  }
  return [...hashes];
}
/**
 * Cloudflare Web Analytics. Cloudflare adds the script to the HTML itself; its URL changes with each
 * version, so the whole folder is allowed. It reports to /cdn-cgi/rum on this domain ('self').
 */
const WEB_ANALYTICS_SCRIPT = "https://static.cloudflareinsights.com/beacon.min.js/";

const AD_SCRIPT_ORIGINS = [
  "https://pagead2.googlesyndication.com",
  "https://fundingchoicesmessages.google.com",
  "https://tpc.googlesyndication.com",
  "https://ep2.adtrafficquality.google",
].join(" ");

const AD_FRAME_ORIGINS = [
  "https://googleads.g.doubleclick.net",
  "https://tpc.googlesyndication.com",
  "https://fundingchoicesmessages.google.com",
  "https://ep2.adtrafficquality.google",
  "https://www.google.com",
].join(" ");

const AD_CONNECT_ORIGINS = [
  "https://pagead2.googlesyndication.com",
  "https://fundingchoicesmessages.google.com",
  "https://ep1.adtrafficquality.google",
  "https://googleads.g.doubleclick.net",
].join(" ");

const AD_IMG_ORIGINS = [
  "https://pagead2.googlesyndication.com",
  "https://googleads.g.doubleclick.net",
  "https://tpc.googlesyndication.com",
  "https://ep1.adtrafficquality.google",
].join(" ");

export function isAdEligibleExportPath(relativeHtmlPath) {
  const normalized = "/" + String(relativeHtmlPath || "")
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/(?:^|\/)index\.html$/, "")
    .replace(/\.html$/, "")
    .replace(/\/+$/, "");
  const clean = normalized === "/" ? "/" : normalized;
  if (/^\/(?:jugar|en\/play|fr\/jouer|it\/gioca|de\/spielen|pt\/jogar)$/.test(clean)) return false;
  if (/^\/(?:juegos|en\/games)\/[^/]+$/.test(clean)) return false;
  if (/^\/(?:aviso-legal|cookies|privacidad|contacto|compartir|404|_not-found)$/.test(clean)) return false;
  return true;
}

export function documentPolicy(html, { adsEnabled = false } = {}) {
  const hashes = inlineScriptHashes(html).join(" ");
  return [
    "default-src 'self'",
    "script-src 'self' " + hashes + " " + WEB_ANALYTICS_SCRIPT + (adsEnabled ? " " + AD_SCRIPT_ORIGINS : ""),
    "script-src-attr 'none'",
    // The board uses React style attributes for movement and CSS variables.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:" + (adsEnabled ? " " + AD_IMG_ORIGINS : ""),
    "font-src 'self'",
    "media-src 'self'",
    "manifest-src 'self'",
    "worker-src 'self'",
    "connect-src 'self'" + (adsEnabled ? " " + AD_CONNECT_ORIGINS : ""),
    "frame-src " + (adsEnabled ? AD_FRAME_ORIGINS : "'none'"),
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
  ].join("; ");
}
export function securityHeaders(profile) {
  return "/*\n" + [
    "Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
    "X-Frame-Options: DENY",
    "X-Content-Type-Options: nosniff",
    "Referrer-Policy: strict-origin-when-cross-origin",
    "Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Strict-Transport-Security: max-age=86400",
    ...(profile !== "production" ? ["X-Robots-Tag: noindex, nofollow", "Cache-Control: no-store"] : []),
  ].map(line => "  " + line + "\n").join("") +
    (profile === "production" ? "\n/sw.js\n  Cache-Control: no-store\n" : "");
}
export function hardenExport(directory, profile, { adsEnabled = false } = {}) {
  let pages = 0;
  function visit(dir, prefix = "") {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      const rel = prefix ? prefix + "/" + entry.name : entry.name;
      if (entry.isDirectory()) { visit(path, rel); continue; }
      if (!entry.name.endsWith(".html")) continue;
      let html = readFileSync(path, "utf8");
      // Idempotent; hashes are computed from final inline script bytes.
      html = html.replace(/<meta data-peaje-csp="true"[^>]*>/g, "");
      const allowAds = adsEnabled && isAdEligibleExportPath(rel);
      const policy = documentPolicy(html, { adsEnabled: allowAds }).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      if (!html.includes("<head>")) throw new Error("Missing head in " + path);
      html = html.replace("<head>", '<head><meta data-peaje-csp="true" http-equiv="Content-Security-Policy" content="' + policy + '"/>');
      writeFileSync(path, html);
      pages++;
    }
  }
  visit(directory);
  if (!pages) throw new Error("No HTML to protect");
  // CSP meta supports per-document hashes without Pages' 2,000-character header limit.
  // frame-ancestors only works in an HTTP header, so it lives in _headers above.
  writeFileSync(join(directory, "_headers"), securityHeaders(profile));
  // Version the worker from the final HTML and its precached files.
  writeServiceWorker(directory);
  return pages;
}
