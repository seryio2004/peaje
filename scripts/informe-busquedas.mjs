import { sign } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DAY_MS, dateRange } from "./metricas.mjs";
import { analyzeSearchConsole, readSearchConsoleCsv } from "./search-console.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const tokenUrl = "https://oauth2.googleapis.com/token";

async function post(url, label, headers, body) {
  const response = await fetch(url, {
    method: "POST", headers, body, redirect: "error", signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(label + " · HTTP " + response.status);
  return response.json();
}

async function fromApi(env, asOf) {
  const credential = JSON.parse(await readFile(resolve(root, env.SEARCH_CONSOLE_CREDENTIALS), "utf8"));
  if (credential.type !== "service_account" || !credential.client_email || !credential.private_key) {
    throw new Error("Se requiere un JSON de cuenta de servicio");
  }
  const iat = Math.floor(Date.now() / 1000);
  const encode = value => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = encode({ alg: "RS256", typ: "JWT" }) + "." + encode({
    iss: credential.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: tokenUrl, iat, exp: iat + 3600,
  });
  const assertion = unsigned + "." + sign("RSA-SHA256", Buffer.from(unsigned), credential.private_key).toString("base64url");
  const token = await post(tokenUrl, "Google OAuth", { "Content-Type": "application/x-www-form-urlencoded" },
    new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }));
  if (typeof token.access_token !== "string" || !token.access_token) throw new Error("Google OAuth no devolvió acceso");
  const site = encodeURIComponent(env.SEARCH_CONSOLE_PROPERTY || "sc-domain:elpejae.com");
  const query = ({ from, to }, options = {}) => post(
    "https://www.googleapis.com/webmasters/v3/sites/" + site + "/searchAnalytics/query",
    "Search Console", { Authorization: "Bearer " + token.access_token, "Content-Type": "application/json" },
    JSON.stringify({ startDate: from, endDate: to, type: "web", dataState: "final", ...options }),
  );
  const recent = await query(dateRange(Date.parse(asOf) - DAY_MS, 14), { dimensions: ["date"] });
  const latest = (recent.rows ?? []).map(row => row.keys[0]).sort().at(-1);
  if (!latest) return null;
  const range = dateRange(Date.parse(latest), 7);
  const [whole, queries] = await Promise.all([
    query(range), query(range, { dimensions: ["query"], rowLimit: 25_000 }),
  ]);
  if (!whole.rows?.length) return null;
  const { clicks, impressions, ctr, position } = whole.rows[0];
  return {
    source: "API", from: range.from, to: range.to,
    totals: { clicks, impressions, ctr: ctr * 100, position },
    queries: (queries.rows ?? []).map(row => ({
      key: row.keys[0], clicks: row.clicks, impressions: row.impressions, ctr: row.ctr * 100, position: row.position,
    })).sort((a, b) => b.impressions - a.impressions),
  };
}

export function readWeeklyCsv(directory, asOf) {
  const { period, totals, queries } = analyzeSearchConsole({
    chart: readSearchConsoleCsv(directory, "Gráfico"),
    queries: readSearchConsoleCsv(directory, "Consultas"),
    pages: [], devices: [], asOf,
  });
  return { source: "CSV", from: period.start, to: period.end, totals, queries };
}

export async function searchReport(env, asOf) {
  const notes = [];
  if (env.SEARCH_CONSOLE_CREDENTIALS) {
    try {
      const result = await fromApi(env, asOf);
      if (result) return { ...result, notes };
      notes.push("La API no devolvió días definitivos con datos en el periodo consultado.");
    } catch (error) {
      const status = /^(Google OAuth|Search Console) · HTTP \d{3}$/.test(error.message) ? " (" + error.message + ")" : "";
      notes.push("No se pudo consultar la API de Search Console" + status + ". Revisa el archivo local y el acceso a la propiedad.");
    }
  } else {
    notes.push("API sin configurar en .env.local.");
  }
  try {
    const result = readWeeklyCsv(resolve(root, "docs/metricas/search-console"), asOf);
    if (Date.parse(asOf) - Date.parse(result.to) > 7 * DAY_MS) notes.push("El CSV termina hace más de una semana.");
    return { ...result, notes };
  } catch (error) {
    notes.push(error.code === "ENOENT" ? "Falta el CSV de Search Console en docs/metricas/search-console/."
      : "No se pudo leer el CSV de Search Console. Revisa que la exportación esté en español.");
    return { source: null, notes };
  }
}
