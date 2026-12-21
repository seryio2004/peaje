import { mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { DAY_MS, dateRange, formatDay, readLocalEnv, readStats, statsKey, totals } from "./metricas.mjs";
import { searchReport } from "./informe-busquedas.mjs";

const number = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" });
const sources = ["Google", "Otros buscadores", "TikTok", "Pinterest", "Otras webs", "Directo"];
const within = (value, domain) => value === domain || value.endsWith("." + domain);
export const ADSENSE_MONTHLY_THRESHOLD = 1000;

export function classifyPage(path) {
  const clean = (path || "/").split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  if (/^\/(?:jugar|en\/play|fr\/jouer|it\/gioca|de\/spielen|pt\/jogar)$/.test(clean)) return "game";
  if (/^\/(?:juegos|en\/games)\/[^/]+$/.test(clean)) return "game";
  if (/^\/(?:aviso-legal|cookies|privacidad|contacto|compartir)$/.test(clean)) return "utility";
  return "editorial";
}

export function isAdEligiblePath(path) {
  return classifyPage(path) === "editorial";
}

export function weeklyRanges(now) {
  const yesterday = Date.parse(formatDay(now)) - DAY_MS;
  return { current: dateRange(yesterday, 7), previous: dateRange(yesterday - 7 * DAY_MS, 7) };
}

function referrerSource(host) {
  if (host === "(directo)") return "Directo";
  if (host === "(otros)") return "Sin clasificar";
  if (within(host, "elpejae.com")) return "Navegación interna";
  if (host === "com.google.android.googlequicksearchbox" || /(^|\.)google\.(com|[a-z]{2}|(?:co|com)\.[a-z]{2})$/.test(host)) return "Google";
  if (["bing.com", "duckduckgo.com", "search.yahoo.com", "search.yahoo.co.jp", "ecosia.org",
    "search.brave.com", "yandex.com", "yandex.ru", "baidu.com", "qwant.com", "startpage.com"].some(domain => within(host, domain))) return "Otros buscadores";
  if (within(host, "tiktok.com")) return "TikTok";
  if (within(host, "pin.it") || /(^|\.)pinterest\.(com|[a-z]{2}|(?:co|com)\.[a-z]{2})$/.test(host)) return "Pinterest";
  return "Otras webs";
}

export function summarize(stats) {
  const referrers = Object.fromEntries([...sources, "Navegación interna", "Sin clasificar"].map(source => [source, 0]));
  const games = new Map();
  const pages = [];
  const utmSources = [];
  let verificationViews = 0;
  for (const { dimension, value, count } of stats.counts) {
    if (dimension === "referrer") referrers[referrerSource(value.toLowerCase())] += count;
    if (dimension === "page") pages.push({ page: value, views: count });
    if (dimension === "utm_source") {
      if (value.toLowerCase() === "verificacion") verificationViews += count;
      else utmSources.push({ source: value, views: count });
    }
    if (dimension === "game_start" || dimension === "game_end") {
      if (!games.has(value)) games.set(value, { game: value, starts: 0, ends: 0 });
      games.get(value)[dimension === "game_start" ? "starts" : "ends"] += count;
    }
  }
  const total = totals(stats);
  const externalViews = sources.filter(source => source !== "Directo").reduce((sum, source) => sum + referrers[source], 0);
  const pageMix = { editorial: 0, game: 0, utility: 0, editorialShare: 0 };
  for (const { page, views } of pages) pageMix[classifyPage(page)] += views;
  const classifiedViews = pageMix.editorial + pageMix.game + pageMix.utility;
  pageMix.editorialShare = classifiedViews ? pageMix.editorial / classifiedViews : 0;
  return {
    from: stats.from, to: stats.to, ...total, referrers, externalViews, utmSources, verificationViews, pages, pageMix,
    pagesPerVisitor: total.visitors ? total.views / total.visitors : null,
    editorialPagesPerVisitor: total.visitors ? pageMix.editorial / total.visitors : null,
    games: [...games.values()].sort((a, b) => b.starts - a.starts || a.game.localeCompare(b.game, "es")),
  };
}

export function compareGoal(objectives, asOf, views) {
  const dates = Object.keys(objectives).sort();
  const deadline = dates.find(date => date >= asOf) ?? dates.at(-1);
  const target = objectives[deadline];
  const weeklyEquivalent = target * 7 / 30;
  return {
    deadline, target, weeklyEquivalent, views, smallSample: views < 100,
    paceRatio: views / weeklyEquivalent, monthlyRate: views < 100 ? null : views * 30 / 7,
  };
}

function print({ current, previous, goal, search }) {
  console.log("El Peaje · Informe semanal");
  console.log("Periodo anterior · " + previous.from + " a " + previous.to + " (UTC)");
  console.log("Periodo actual · " + current.from + " a " + current.to + " (UTC)");
  console.log("\nTráfico y partidas · anterior → actual");
  const rows = [
    ["Vistas", previous.views, current.views],
    ["Vistas con interacción (personas, desde el 20 dic 2026)", previous.engaged, current.engaged],
    ["Vistas descartadas por centro de datos", previous.filtered, current.filtered],
    ["Vistas editoriales (elegibles para anuncios)", previous.pageMix.editorial, current.pageMix.editorial],
    ["Vistas en pantallas de juego (sin anuncios)", previous.pageMix.game, current.pageMix.game],
    ["Suma de visitantes únicos diarios", previous.visitors, current.visitors],
    ["Páginas por visitante", previous.pagesPerVisitor, current.pagesPerVisitor],
    ["Páginas editoriales por visitante", previous.editorialPagesPerVisitor, current.editorialPagesPerVisitor],
    ["Partidas empezadas", previous.starts, current.starts],
    ["Partidas terminadas", previous.ends, current.ends],
  ];
  const displayValue = value => value == null ? "sin datos" : number.format(value);
  for (const [label, before, after] of rows) {
    const change = before && after != null ? percent.format((after - before) / before) : "sin base de comparación";
    console.log("  " + label + " · " + displayValue(before) + " → " + displayValue(after) + " (" + change + ")");
  }
  console.log("Las páginas por visitante se calculan con la suma de visitantes únicos de cada día.");
  console.log("Los días sin registros figuran con cero. El inicio de la medición puede afectar a la comparación.");
  for (const [label, key] of [["Vistas por página", "pages"], ["Origen de las vistas", "referrers"], ["UTM de las vistas", "utmSources"], ["Partidas por juego", "games"]]) {
    console.log("\n" + label + " · anterior → actual");
    if (key === "referrers") {
      for (const source of Object.keys(current.referrers)) {
        console.log("  " + source + " · " + number.format(previous.referrers[source]) + " → " + number.format(current.referrers[source]));
      }
      console.log("  Total de procedencia externa · " + number.format(previous.externalViews) + " → " + number.format(current.externalViews));
      console.log("  Directo indica ausencia de referer.");
      continue;
    }
    const fields = { pages: "page", utmSources: "source", games: "game" };
    const byName = period => new Map(period[key].map(row => [row[fields[key]], row]));
    const before = byName(previous);
    const after = byName(current);
    const display = row => key === "games"
      ? number.format(row?.starts ?? 0) + "/" + number.format(row?.ends ?? 0)
      : number.format(row?.views ?? 0);
    if (key === "games") console.log("  Formato · empezadas/terminadas");
    const names = new Set([...after.keys(), ...before.keys()]);
    if (!names.size) console.log("  Sin datos");
    for (const name of names) console.log("  " + name + " · " + display(before.get(name)) + " → " + display(after.get(name)));
    if (key === "utmSources") {
      console.log("  Pruebas (verificacion) · " + number.format(previous.verificationViews) + " → " + number.format(current.verificationViews));
      console.log("  Referer y UTM se solapan. Los totales y el desglose por referer pueden incluir las pruebas.");
    }
  }
  console.log("\nObjetivo · " + number.format(goal.target) + " visitas al mes para el " + goal.deadline);
  console.log("  " + number.format(goal.views) + " vistas esta semana tras descontar las pruebas identificadas, frente a " + number.format(goal.weeklyEquivalent) + " por semana al ritmo del hito.");
  console.log("  El cálculo usa vistas como aproximación de visitas y un mes de 30 días.");
  if (goal.smallSample) console.log("  Muestra pequeña (menos de 100 vistas). Se omite la estimación mensual.");
  else console.log("  Equivalente al ritmo de esta semana · " + number.format(Math.round(goal.monthlyRate)) + " vistas en 30 días si se mantiene.");
  const adsWeekly = ADSENSE_MONTHLY_THRESHOLD * 7 / 30;
  const shareLabel = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1 }).format(current.pageMix.editorialShare);
  console.log("\nUmbral para solicitar AdSense (TIT-03) · " + number.format(ADSENSE_MONTHLY_THRESHOLD) + " vistas editoriales al mes");
  console.log("  " + number.format(current.pageMix.editorial) + " vistas editoriales esta semana (" + shareLabel + " del tráfico clasificado), frente a " + number.format(adsWeekly) + " por semana.");
  console.log("\nBúsquedas en Google");
  if (search.source) {
    console.log("  " + search.source + " · " + search.from + " a " + search.to + " (hora del Pacífico)");
    console.log("  " + number.format(search.totals.clicks) + " clics · " + number.format(search.totals.impressions) + " impresiones");
    if (!search.queries.length) console.log("  Sin consultas visibles");
    else console.log("  Consulta | Clics | Impresiones | Posición");
    for (const row of search.queries.slice(0, 10)) {
      console.log("  " + [row.key, number.format(row.clicks), number.format(row.impressions),
        row.position === null ? "—" : number.format(row.position)].join(" | "));
    }
  } else console.log("  Sin datos de Search Console.");
  for (const note of search.notes) console.log("  " + note);
}

async function main() {
  const { values } = parseArgs({ options: { json: { type: "boolean" } } });
  const now = Date.now();
  const asOf = formatDay(now);
  const ranges = weeklyRanges(now);
  const env = await readLocalEnv();
  const key = statsKey(env);
  const [current, previous, search, objectives] = await Promise.all([
    readStats("https://elpejae.com", key, ranges.current).then(summarize),
    readStats("https://elpejae.com", key, ranges.previous).then(summarize),
    searchReport(env, asOf),
    readFile(new URL("../config/objetivos.json", import.meta.url), "utf8").then(JSON.parse),
  ]);
  const report = { current, previous, goal: compareGoal(objectives, asOf, current.views - current.verificationViews), search };
  print(report);
  if (values.json) {
    const directory = new URL("../docs/metricas/", import.meta.url);
    await mkdir(directory, { recursive: true, mode: 0o700 });
    const name = "informe-" + current.from + "_a_" + current.to + ".json";
    await writeFile(new URL(name, directory), JSON.stringify(report, null, 2) + "\n", { mode: 0o600 });
    console.log("\nInforme JSON guardado en docs/metricas/" + name);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error("Informe semanal · " + error.message);
    process.exitCode = 1;
  });
}
