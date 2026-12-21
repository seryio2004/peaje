import assert from "node:assert/strict";
import test from "node:test";
import { EDITORIAL_LIST_PAGES, EDITORIAL_LIST_PATHS } from "../lib/editorial-lists";
import { MIMICA, MIMICA_TOTAL } from "../lib/editorial-lists/mimica";
import { DOS_VERDADES_TOTAL, TEMAS, TRIOS } from "../lib/editorial-lists/dos-verdades";
import { MOMENTOS, PAREJA_TOTAL } from "../lib/editorial-lists/pareja";
import { RETOS, RETOS_TOTAL } from "../lib/editorial-lists/retos";
import { editorialListReading, listReading, situationGuides } from "../lib/editorial-links";
import { getGame } from "../lib/games";
import { SITUATIONS } from "../lib/situations";
import { FOOTER_GROUPS, SITE_PAGES } from "../lib/site-routes";
import { QUESTIONS } from "../lib/games/conversaciones-a-dos/data/preguntas";
import { RETOS as RETOS_VERDAD_O_RETO } from "../lib/games/verdad-o-reto/data/retos";

const BANNED = /alcohol|\bbeber\b|bebida|\btragos?\b|chupito|cerveza|borrach|resaca|\bcopas?\b/i;

test("the four long lists reach their size and repeat nothing", () => {
  const mimica = MIMICA.flatMap(category => [...category.facil, ...category.media, ...category.dificil]);
  const verdades = [...TEMAS.flatMap(theme => theme.frases), ...TRIOS.flatMap(trio => trio.frases)];
  const pareja = MOMENTOS.flatMap(moment => moment.preguntas);
  const retos = RETOS.flatMap(group => group.retos);
  for (const [items, total, minimum] of [[mimica, MIMICA_TOTAL, 120], [verdades, DOS_VERDADES_TOTAL, 100], [pareja, PAREJA_TOTAL, 120], [retos, RETOS_TOTAL, 100]] as const) {
    assert.equal(items.length, total);
    assert.ok(total >= minimum, `${total} < ${minimum}`);
    // Trios reuse statements from the themes on purpose; everything else is unique.
    if (items !== verdades) assert.equal(new Set(items).size, items.length, "repeated item");
    for (const item of items) assert.doesNotMatch(item, BANNED, item);
  }
  assert.equal(new Set(TEMAS.flatMap(theme => theme.frases)).size, TEMAS.reduce((sum, theme) => sum + theme.frases.length, 0));
});

test("the couple questions and the challenges do not copy the games' own lists", () => {
  const conversaciones = new Set<string>(Object.values(QUESTIONS).flat());
  for (const question of MOMENTOS.flatMap(moment => moment.preguntas)) assert.ok(!conversaciones.has(question), question);
  const retos = new Set<string>(RETOS_VERDAD_O_RETO.map(reto => reto.texto));
  for (const reto of RETOS.flatMap(group => group.retos)) assert.ok(!retos.has(reto), reto);
});

test("each list is registered, titled with its real count, in the footer and linked from games and situations", () => {
  const totals = [MIMICA_TOTAL, DOS_VERDADES_TOTAL, PAREJA_TOTAL, RETOS_TOTAL];
  EDITORIAL_LIST_PATHS.forEach((path, index) => {
    const page = SITE_PAGES[path];
    assert.deepEqual(page, EDITORIAL_LIST_PAGES[path]);
    assert.ok(page.title.includes(String(totals[index])), page.title);
    assert.ok((page.title + " | El Peaje").length <= 60, page.title);
    assert.ok(page.description.length >= 110 && page.description.length <= 165, `${path}: ${page.description.length}`);
    assert.doesNotMatch(page.title + page.description, BANNED);
    assert.ok(FOOTER_GROUPS.some(group => group.paths.includes(path)), path + " is in the footer");
    assert.ok(SITUATIONS.some(situation => situationGuides(situation.slug).some(link => link.href === path)), path + " is linked from a situation");
    assert.ok(editorialListReading(path).length >= 3, path);
    assert.ok(editorialListReading(path).every(link => link.href !== path && link.href in SITE_PAGES), path);
  });
  assert.ok(listReading(getGame("dimelo-sin-decirmelo"), "palabras").some(link => link.href === "/palabras-para-mimica"));
  assert.ok(listReading(getGame("verdad-o-reto"), "preguntas-y-retos").some(link => link.href === "/retos-para-amigos-en-casa"));
  assert.ok(listReading(getGame("conversaciones-a-dos"), "preguntas").some(link => link.href === "/preguntas-para-conocer-a-tu-pareja"));
});
