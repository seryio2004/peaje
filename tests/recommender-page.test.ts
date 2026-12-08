import assert from "node:assert/strict";
import test from "node:test";
import { GAMES } from "../lib/games";
import { recommend } from "../lib/recommender";
import { RECOMMENDER_PAGE } from "../lib/recommender-page";

test("each example names the three games the recommender returns", () => {
  for (const item of RECOMMENDER_PAGE.cases.items) {
    for (const { game } of recommend(item.criteria).slice(0, 3)) assert.ok(item.text.includes(game.name), `${item.title}: ${game.name}`);
  }
});
test("the copy states the real size of the catalog", () => {
  assert.ok(RECOMMENDER_PAGE.intro.includes(`${GAMES.length} juegos`));
  assert.ok(RECOMMENDER_PAGE.how.paragraphs[0].includes(`${GAMES.length} juegos`));
});
