import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const root = new URL("../", import.meta.url);
const { NEXT_PUBLIC_SITE_URL } = JSON.parse(readFileSync(new URL("config/environments/production.json", root), "utf8"));
const { host, origin } = new URL(NEXT_PUBLIC_SITE_URL);
const key = "84dfe0639544d387744afe95ec4ee47b";
const endpoint = "https://api.indexnow.org/indexnow";
const maxUrls = 10_000;

function decodeXml(value) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  return value.replace(/&(?:([a-z]+)|#(\d+)|#x([\da-fA-F]+));/g, (entity, name, decimal, hex) => {
    if (name) return entities[name] ?? entity;
    return String.fromCodePoint(hex ? Number.parseInt(hex, 16) : Number(decimal));
  });
}

export function sitemapUrls(xml) {
  const clean = xml.replace(/<!--[\s\S]*?-->/g, "");
  const urlset = clean.match(/<urlset(?:\s[^>]*)?>([\s\S]*?)<\/urlset\s*>/);
  if (!urlset) throw new Error("Se esperaba un sitemap XML con un elemento urlset.");
  return Array.from(urlset[1].matchAll(/<url(?:\s[^>]*)?>[\s\S]*?<\/url\s*>/g), ([entry]) => {
    const loc = entry.match(/<loc\s*>([^<]+)<\/loc\s*>/);
    return loc ? decodeXml(loc[1].trim()) : "";
  });
}

function routePath(pathname) {
  return pathname.replace(/\/$/, "") || "/";
}

export function buildRequests(urls, paths) {
  const accepted = new Set();
  for (const value of urls) {
    const url = URL.canParse(value) ? new URL(value) : null;
    if (!url || url.protocol !== "https:" || url.origin !== origin || url.username || url.password) continue;
    if (paths && !paths.has(routePath(url.pathname))) continue;
    url.hash = "";
    accepted.add(url.href);
  }

  const urlList = [...accepted];
  const requests = [];
  for (let offset = 0; offset < urlList.length; offset += maxUrls) {
    requests.push({
      host,
      key,
      keyLocation: origin + "/" + key + ".txt",
      urlList: urlList.slice(offset, offset + maxUrls),
    });
  }
  return requests;
}

export function changedRoutes(files, spanishPaths, localizedPaths) {
  const paths = new Set();
  for (const file of files) {
    const game = file.match(/^lib\/games\/([^/]+)\/(?!meta\.ts$)/)?.[1];
    const gamePath = "/juegos/" + game;
    if (game && spanishPaths.includes(gamePath)) {
      for (const path of spanishPaths) {
        if (path === gamePath || path.startsWith(gamePath + "/")) paths.add(path);
      }
      if (game === "el-peaje") {
        paths.add("/jugar");
        for (const { path } of localizedPaths) paths.add(path);
      }
      continue;
    }

    const spanish = file.match(/^app\/\(es\)\/(.+)\/[^/]+$/)?.[1];
    const route = "/" + spanish;
    if (spanish && spanishPaths.includes(route)) {
      for (const path of spanishPaths) {
        if (path === route || path.startsWith(route + "/")) paths.add(path);
      }
      continue;
    }
    if (file === "app/(es)/page.tsx") {
      paths.add("/");
      continue;
    }

    const language = file.match(/^lib\/translations\/([^/]+)\.ts$/)?.[1];
    if (localizedPaths.some(entry => entry.language === language)) {
      for (const entry of localizedPaths) {
        if (entry.language === language) paths.add(entry.path);
      }
      continue;
    }
    if (file.startsWith("app/[lang]/")) {
      for (const { path } of localizedPaths) paths.add(path);
      continue;
    }

    // Shared layouts, metadata and data can affect pages outside their directory.
    return undefined;
  }
  return paths;
}

function git(args) {
  return execFileSync("git", args, { cwd: fileURLToPath(root), encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
}

async function pathsSince(ref) {
  const base = git(["rev-parse", "--verify", "--end-of-options", ref + "^{commit}"]).trim();
  const files = git(["diff", "--name-only", "--no-renames", "-z", base, "HEAD", "--", "app/", "lib/"])
    .split("\0").filter(Boolean);
  const { SITE_PATHS } = await import("../lib/site-routes.ts");
  const { FOREIGN_LOCALES, LOCAL_PAGES, localPath } = await import("../lib/i18n.ts");
  const localized = FOREIGN_LOCALES.flatMap(language =>
    LOCAL_PAGES.map(page => ({ language, path: routePath(localPath(language, page)) })));
  return changedRoutes(files, SITE_PATHS, localized);
}

async function readSitemap(source) {
  if (!source) return readFileSync(new URL("out/sitemap.xml", root), "utf8");
  const url = new URL(source);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("--sitemap requiere una URL HTTP(S).");
  const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error("Error al leer el sitemap (HTTP " + response.status + ").");
  return response.text();
}

async function main() {
  const { values } = parseArgs({
    options: {
      "dry-run": { type: "boolean" },
      send: { type: "boolean" },
      sitemap: { type: "string" },
      since: { type: "string" },
    },
  });
  if (values.send && values["dry-run"]) throw new Error("Usa solo uno de --send o --dry-run.");
  const paths = values.since !== undefined ? await pathsSince(values.since) : undefined;
  const requests = buildRequests(sitemapUrls(await readSitemap(values.sitemap)), paths);
  if (!requests.length) {
    console.log("No hay URLs para notificar.");
    return;
  }
  if (!values.send) {
    console.log("Modo seco. Peticiones que se enviarían a " + endpoint);
    console.log(JSON.stringify(requests, null, 2));
    return;
  }

  for (const [index, body] of requests.entries()) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    if (response.status !== 200 && response.status !== 202) {
      throw new Error("IndexNow devolvió HTTP " + response.status + " en el lote " + (index + 1) + ".");
    }
    const result = response.status === 202 ? " (validación de la clave pendiente)" : "";
    console.log("IndexNow recibió " + body.urlList.length + " URLs. HTTP " + response.status + result);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => {
    console.error("IndexNow: " + error.message);
    process.exitCode = 1;
  });
}
