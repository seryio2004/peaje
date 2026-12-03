import test from "node:test";
import assert from "node:assert/strict";
import { GAMES, getGame, giftDraw } from "../lib/games";
import { fitsPlayers } from "../lib/recommender";
import { SITUATIONS, getSituation, situationPath, situationsForGame } from "../lib/situations";
import { SITE_PAGES, FOOTER_GROUPS } from "../lib/site-routes";
import { breadcrumbTrail } from "../lib/seo";

const BANNED = /\b(alcohol\w*|beb(er|id\w*|o|e)|trag\w*|chupit\w*|cervez\w*|copas?|borrach\w*|resaca\w*|vinos?|cubat\w*|drog\w*|porr\w*|fum\w*|apost\w*|sexo|sexual\w*|drinking)\b/i;

test("situation pages are registered, unique and hang from /juegos", () => {
  const slugs = SITUATIONS.map(situation => situation.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const situation of SITUATIONS) {
    const path = situationPath(situation.slug);
    assert.equal(SITE_PAGES[path]?.title, situation.title);
    assert.deepEqual(breadcrumbTrail(path, situation.h1).map(item => item.path), ["/", "/juegos", path]);
    assert.ok(FOOTER_GROUPS.some(group => group.paths.includes(path)), path + " is in the footer");
  }
  for (const key of ["title", "description", "h1"] as const) {
    const values = [...SITUATIONS.map(situation => situation[key]), ...Object.values(SITE_PAGES).filter(page => !SITUATIONS.some(situation => situation.title === page.title)).map(page => key === "description" ? page.description : page.title)];
    assert.equal(new Set(values).size, values.length, key + " must be unique across the site");
  }
});

test("situation copy respects length and content rules", () => {
  for (const situation of SITUATIONS) {
    assert.ok(situation.title.length <= 49, situation.slug + " title too long");
    assert.ok(situation.description.length >= 120 && situation.description.length <= 165, situation.slug + " description length " + situation.description.length);
    assert.ok(situation.faqs.length >= 3 && situation.faqs.length <= 4);
    assert.ok(situation.picks.length >= 4 && situation.blocks.length >= 3);
    const text = JSON.stringify(situation);
    assert.doesNotMatch(text, BANNED, situation.slug + " mentions a vetoed topic");
  }
});

test("every pick exists, is unique and admits the situation's group size", () => {
  for (const situation of SITUATIONS) {
    const slugs = situation.picks.map(pick => pick.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const pick of situation.picks) {
      const game = getGame(pick.slug);
      assert.ok(fitsPlayers(game, situation.players), `${game.name} does not admit ${situation.players} players (${situation.slug})`);
    }
  }
  assert.ok(GAMES.every(game => situationsForGame(game.slug).length > 0), "every game appears in at least one situation");
});

test("the three holiday situations link to the gift draw outside their game picks", () => {
  assert.deepEqual(
    SITUATIONS.filter(situation => getSituation(situation.slug).giftDrawLinkText).map(situation => situation.slug),
    ["juegos-para-navidad", "juegos-para-nochevieja", "juegos-para-cena-de-empresa"],
  );
  assert.equal(situationsForGame(giftDraw.slug).length, 0);
});
