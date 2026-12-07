import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { readWeeklyCsv } from "../scripts/informe-busquedas.mjs";
import { compareGoal, summarize, weeklyRanges } from "../scripts/informe-semanal.mjs";

test("el informe usa dos semanas completas en UTC incluso al cambiar de año", () => {
  assert.deepEqual(weeklyRanges(Date.parse("2027-01-03T00:01:00Z")), {
    current: { from: "2026-12-27", to: "2027-01-02" },
    previous: { from: "2026-12-20", to: "2026-12-26" },
  });
});

test("distingue procedencia externa, navegación interna, directo y UTM sin sumar dimensiones", () => {
  const count = (dimension: string, value: string, count: number) => ({ dimension, value, count });
  const result = summarize({
    from: "2026-12-01", to: "2026-12-07",
    days: [{ day: "2026-12-01", views: 33, visitors: 15 }],
    counts: [
      count("referrer", "www.google.co.uk", 9),
      count("referrer", "www.bing.com", 6),
      count("referrer", "vm.tiktok.com", 1),
      count("referrer", "pin.it", 2),
      count("referrer", "www.pinterest.es", 1),
      count("referrer", "fake-elpejae.com", 2),
      count("referrer", "www.elpejae.com", 7),
      count("referrer", "(directo)", 4),
      count("referrer", "(otros)", 1),
      count("utm_source", "tiktok", 3),
      count("utm_source", "verificacion", 2),
      count("game_start", "paranoia", 4),
      count("game_end", "paranoia", 3),
      count("game_end", "yo-nunca", 1),
      count("game_share", "otro", 1),
    ],
  });
  assert.equal(result.views, 33);
  assert.equal(result.externalViews, 21);
  assert.deepEqual(result.referrers, {
    Google: 9, "Otros buscadores": 6, TikTok: 1, Pinterest: 3, "Otras webs": 2,
    Directo: 4, "Navegación interna": 7, "Sin clasificar": 1,
  });
  assert.deepEqual(result.utmSources, [{ source: "tiktok", views: 3 }]);
  assert.equal(result.verificationViews, 2);
  assert.deepEqual(result.games, [
    { game: "paranoia", starts: 4, ends: 3 },
    { game: "yo-nunca", starts: 0, ends: 1 },
  ]);
});

test("el hito incluye su fecha límite y el ritmo mensual requiere al menos 100 vistas", () => {
  const objectives = { "2027-03-31": 3000, "2026-12-31": 500 };
  const small = compareGoal(objectives, "2026-12-31", 99);
  assert.equal(small.target, 500);
  assert.equal(small.monthlyRate, null);
  assert.equal(small.smallSample, true);
  const next = compareGoal(objectives, "2027-01-01", 700);
  assert.equal(next.target, 3000);
  assert.equal(next.weeklyEquivalent, 700);
  assert.equal(next.paceRatio, 1);
  assert.equal(next.monthlyRate, 3000);
});

test("el CSV conserva el periodo exportado y separa los totales de las consultas visibles", () => {
  const directory = mkdtempSync(join(tmpdir(), "peaje-csv-"));
  try {
    writeFileSync(join(directory, "Gráfico.csv"), "Fecha,Clics,Impresiones,CTR,Posición\n2026-12-02,4,10,40%,5\n");
    writeFileSync(join(directory, "Consultas.csv"), "Consultas principales,Clics,Impresiones,CTR,Posición\npeaje,1,3,33%,8\n");
    const result = readWeeklyCsv(directory, "2026-12-07");
    assert.equal(result.to, "2026-12-02");
    assert.equal(result.totals.clicks, 4);
    assert.equal(result.queries[0].clicks, 1);
    assert.equal(result.queries[0].position, 8);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
