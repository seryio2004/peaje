import { mkdir, readFile, writeFile } from "node:fs/promises";
import https from "node:https";
import { parseArgs, parseEnv } from "node:util";
import { pathToFileURL } from "node:url";

export const DAY_MS = 86_400_000;
export const formatDay = time => new Date(time).toISOString().slice(0, 10);
const number = new Intl.NumberFormat("es-ES");
const percent = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" });
const devices = { mobile: "Móvil", desktop: "Escritorio" };
const countries = new Intl.DisplayNames(["es"], { type: "region" });

export function dateRange(lastDay, days) {
  return { from: formatDay(lastDay - (days - 1) * DAY_MS), to: formatDay(lastDay) };
}

// Algunos operadores españoles bloquean rangos de Cloudflare (p. ej. en los partidos de LaLiga).
// Si la IP que da el DNS no responde, se reintenta por otras IP de Cloudflare, que sirven
// cualquier dominio suyo. El certificado se sigue verificando contra el nombre del dominio.
export const CLOUDFLARE_FALLBACK_IPS = ["104.21.0.1", "104.16.0.1", "104.18.0.1"];

function requestViaIp(url, headers, ip) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      headers,
      servername: url.hostname,
      lookup: (_host, options, callback) => options?.all ? callback(null, [{ address: ip, family: 4 }]) : callback(null, ip, 4),
      timeout: 15_000,
    }, response => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", chunk => { body += chunk; });
      response.on("end", () => resolve({
        ok: response.statusCode >= 200 && response.statusCode < 300,
        status: response.statusCode,
        json: async () => JSON.parse(body),
      }));
      response.on("error", reject);
    });
    request.on("timeout", () => request.destroy(new Error("Tiempo de espera agotado en " + ip)));
    request.on("error", reject);
  });
}

async function getStats(url, headers) {
  try {
    return await fetch(url, { headers, redirect: "error", signal: AbortSignal.timeout(15_000) });
  } catch (error) {
    if (url.protocol !== "https:" || url.hostname !== "elpejae.com") throw error;
    const ips = process.env.PEAJE_CF_IP ? [process.env.PEAJE_CF_IP] : CLOUDFLARE_FALLBACK_IPS;
    for (const ip of ips) {
      try {
        const response = await requestViaIp(url, headers, ip);
        if (response.status >= 300 && response.status < 400) throw new Error("Redirección inesperada desde " + ip);
        return response;
      } catch {
        // Se prueba la siguiente IP.
      }
    }
    throw new Error("No se pudo conectar con " + url.hostname + " (" + error.message + "), tampoco por otras IP de Cloudflare");
  }
}

export async function readStats(base, key, range) {
  const url = new URL("/api/s", base);
  url.search = new URLSearchParams({ desde: range.from, hasta: range.to });
  const result = await getStats(url, { Authorization: "Bearer " + key });
  if (!result.ok) throw new Error("La consulta del " + range.from + " al " + range.to + " devolvió HTTP " + result.status);
  const stats = await result.json();
  if (stats.from !== range.from || stats.to !== range.to || !Array.isArray(stats.days) || !Array.isArray(stats.counts)) {
    throw new Error("La respuesta del servidor no tiene el formato esperado");
  }
  const byDay = new Map(stats.days.map(row => [row.day, row]));
  const firstDay = Date.parse(range.from);
  const length = 1 + (Date.parse(range.to) - firstDay) / DAY_MS;
  stats.days = Array.from({ length }, (_, index) => {
    const day = formatDay(firstDay + index * DAY_MS);
    return byDay.get(day) ?? { day, views: 0, visitors: 0 };
  });
  return stats;
}

export function totals(stats) {
  return {
    views: stats.days.reduce((total, row) => total + row.views, 0),
    visitors: stats.days.reduce((total, row) => total + row.visitors, 0),
    starts: stats.counts.filter(row => row.dimension === "game_start").reduce((total, row) => total + row.count, 0),
    ends: stats.counts.filter(row => row.dimension === "game_end").reduce((total, row) => total + row.count, 0),
    // Views where someone touched, clicked or typed: people, not crawlers (since 20 Dec 2026).
    engaged: stats.counts.filter(row => row.dimension === "interaccion_dia").reduce((total, row) => total + row.count, 0),
    filtered: stats.counts.filter(row => row.dimension === "filtrado").reduce((total, row) => total + row.count, 0),
  };
}

function printRanking(stats, dimension, title, display = value => value) {
  console.log("\n" + title);
  const rows = stats.counts.filter(row => row.dimension === dimension).slice(0, 10);
  if (!rows.length) console.log("  Sin datos");
  for (const row of rows) console.log("  " + number.format(row.count) + "  " + display(row.value));
}

function printReport(current, previous) {
  console.log("El Peaje · " + current.from + " a " + current.to + " (UTC)");
  console.log("El día de hoy está en curso.");
  const engagedByDay = new Map(current.counts.filter(row => row.dimension === "interaccion_dia").map(row => [row.value, row.count]));
  console.log("\nFecha       Vistas  Únicos  Con interacción");
  for (const { day, views, visitors } of current.days) {
    console.log(day + "  " + number.format(views).padStart(6) + "  " + number.format(visitors).padStart(6) + "  " + number.format(engagedByDay.get(day) ?? 0).padStart(15));
  }
  const { engaged, filtered } = totals(current);
  console.log("«Con interacción»: vistas en las que alguien tocó, hizo clic, usó la rueda o el teclado. Se mide desde el 20 dic 2026.");
  console.log("Descartadas por venir de centros de datos: " + number.format(filtered) + ".");

  printRanking(current, "h_page", "Páginas con interacción (personas)");
  printRanking(current, "h_referrer", "Procedencia con interacción");
  printRanking(current, "h_country", "País con interacción", value => value === "--" ? "Desconocido" : countries.of(value));
  if (!engaged) console.log("\n(Sin vistas con interacción en el periodo: las listas siguientes incluyen robots.)");

  printRanking(current, "page", "Páginas más vistas (todas)");
  printRanking(current, "referrer", "Dominios de procedencia");
  printRanking(current, "utm_source", "UTM · fuente");
  printRanking(current, "utm_medium", "UTM · medio");
  printRanking(current, "utm_campaign", "UTM · campaña");
  printRanking(current, "device", "Dispositivo por ancho", value => devices[value] ?? value);
  printRanking(current, "country", "País", value => value === "--" ? "Desconocido" : countries.of(value));
  printRanking(current, "language", "Idioma del navegador");

  console.log("\nPartidas por juego");
  const games = new Map();
  for (const { dimension, value, count } of current.counts) {
    if (!dimension.startsWith("game_")) continue;
    if (!games.has(value)) games.set(value, {});
    games.get(value)[dimension] = count;
  }
  if (!games.size) console.log("  Sin datos");
  else {
    console.log("  Juego | Empezadas | Terminadas | Compartidas | Siguiente juego");
    const ordered = [...games].sort(([slugA, a], [slugB, b]) =>
      (b.game_start ?? 0) - (a.game_start ?? 0) || slugA.localeCompare(slugB, "es"));
    for (const [slug, events] of ordered) {
      const counts = ["game_start", "game_end", "game_share", "game_next_click"]
        .map(event => number.format(events[event] ?? 0));
      console.log("  " + [slug, ...counts].join(" | "));
    }
  }

  console.log("\nComparación con el periodo anterior (" + previous.from + " a " + previous.to + ")");
  const currentTotal = totals(current);
  const previousTotal = totals(previous);
  for (const [key, label] of Object.entries({
    views: "Vistas", engaged: "Vistas con interacción", visitors: "Suma de únicos diarios", starts: "Partidas empezadas", ends: "Partidas terminadas",
  })) {
    const before = previousTotal[key];
    const after = currentTotal[key];
    const change = before ? percent.format((after - before) / before) : "sin base de comparación";
    console.log("  " + label + " · " + number.format(before) + " → " + number.format(after) + " (" + change + ")");
  }
}

export async function readLocalEnv() {
  const env = await readFile(new URL("../.env.local", import.meta.url), "utf8").catch(error => {
    if (error.code === "ENOENT") throw new Error("Falta .env.local");
    throw error;
  });
  return parseEnv(env);
}

export function statsKey(env) {
  const key = env.PEAJE_STATS_KEY ?? "";
  if (!/^[a-f0-9]{64}$/.test(key)) throw new Error("Falta una PEAJE_STATS_KEY válida en .env.local");
  return key;
}

async function main() {
  const { values } = parseArgs({ options: {
    dias: { type: "string", default: "7" },
    json: { type: "boolean" },
    base: { type: "string", default: "https://elpejae.com" },
    help: { type: "boolean", short: "h" },
  } });
  if (values.help) {
    console.log("npm run metricas -- [--dias 7] [--json] [--base http://127.0.0.1:8790]");
    return;
  }
  const days = Number(values.dias);
  if (!/^\d+$/.test(values.dias) || days < 1 || days > 45) throw new Error("--dias debe ser un entero entre 1 y 45");
  const base = new URL(values.base);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(base.hostname);
  if ((base.protocol !== "https:" && !(local && base.protocol === "http:")) ||
    base.username || base.password || base.pathname !== "/" || base.search || base.hash) {
    throw new Error("--base debe ser un origen HTTPS o HTTP local");
  }
  const key = statsKey(await readLocalEnv());

  const today = Date.parse(formatDay(Date.now()));
  const [current, previous] = await Promise.all([
    readStats(base, key, dateRange(today, days)),
    readStats(base, key, dateRange(today - days * DAY_MS, days)),
  ]);
  printReport(current, previous);
  if (values.json) {
    const directory = new URL("../docs/metricas/", import.meta.url);
    await mkdir(directory, { recursive: true, mode: 0o700 });
    const name = current.from + "_a_" + current.to + ".json";
    await writeFile(new URL(name, directory), JSON.stringify({ current, previous }, null, 2) + "\n", { mode: 0o600 });
    console.log("\nInforme JSON guardado en docs/metricas/" + name);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error("Métricas · " + error.message);
    process.exitCode = 1;
  });
}
