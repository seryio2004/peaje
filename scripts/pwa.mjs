import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const workerSource = new URL("./sw.js", import.meta.url);
const precachePlaceholder = '"__PEAJE_PRECACHE__"';

export function createPrecache(directory) {
  const files = readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(directory, join(entry.parentPath, entry.name)).split(sep).join("/"))
    .sort();
  /** @type {Record<string, string>} */
  const resources = {};

  for (const file of files) {
    const url = "/" + encodeURI(file);
    const isAppPage = !file.includes("/") || /^(juegos|jugar)\//.test(file);
    if (isAppPage && /(^|\/)index\.html$/.test(file)) {
      resources[url.slice(0, -"index.html".length)] = file;
    } else if (
      (isAppPage && /(^|\/)(index|__next\.[^/]+)\.txt$/.test(file)) ||
      /^_next\/static\/(chunks|css|media)\//.test(file) ||
      /^(images|audio)\/.+\.(png|webp|mp3)$/.test(file) ||
      /^(manifest\.webmanifest|icon\.png|peaje-(192|512|maskable-512)\.png)$/.test(file)
    ) {
      resources[url] = file;
    }
  }
  return resources;
}

export function renderServiceWorker(directory) {
  const source = readFileSync(workerSource, "utf8");
  const resources = createPrecache(directory);
  const hash = createHash("sha256").update(source);
  for (const [url, file] of Object.entries(resources)) {
    hash.update(url).update("\0");
    hash.update(createHash("sha256").update(readFileSync(join(directory, file))).digest());
  }
  const version = hash.digest("hex").slice(0, 24);
  return source.replace(precachePlaceholder, () => JSON.stringify({ version, urls: Object.keys(resources) }));
}

export function writeServiceWorker(directory) {
  writeFileSync(join(directory, "sw.js"), renderServiceWorker(directory));
}
