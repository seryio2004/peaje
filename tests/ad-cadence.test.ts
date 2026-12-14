import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import AdSlot, { AD_SLOT_IDS, EDITORIAL_AD_SLOTS } from "../app/ad-slot";
import { advanceAdCadence } from "../lib/ad-cadence";

test("two short games or one long game trigger one post-game ad opportunity", () => {
  const firstShort = advanceAdCadence(0, "easy");
  assert.deepEqual(firstShort, { shortGameCredit: 1, showAd: false });
  assert.deepEqual(advanceAdCadence(firstShort.shortGameCredit, "medium"), {
    shortGameCredit: 0, showAd: true,
  });
  assert.deepEqual(advanceAdCadence(0, "hard"), { shortGameCredit: 0, showAd: true });
  assert.deepEqual(advanceAdCadence(0, "normal"), { shortGameCredit: 0, showAd: true });
  assert.deepEqual(advanceAdCadence(1, "hard"), { shortGameCredit: 1, showAd: true });
});

test("editorial ad slots never render placeholders while ads are unconfigured and never appear in game boards", () => {
  assert.ok(AD_SLOT_IDS.includes("after-situation-picks"));
  assert.ok(AD_SLOT_IDS.includes("after-catalog-list"));
  assert.ok(AD_SLOT_IDS.includes("after-list-editorial"));
  assert.ok(AD_SLOT_IDS.includes("after-editorial-article"));
  for (const id of AD_SLOT_IDS) {
    assert.ok(EDITORIAL_AD_SLOTS.has(id));
    assert.equal(AdSlot({ id }), null);
  }
  const gamePage = readFileSync("app/games-shared/game-page.tsx", "utf8");
  const playPage = readFileSync("app/game.tsx", "utf8");
  assert.equal(/AdPlacement|AdSlot/.test(gamePage), false);
  assert.equal(/AdPlacement|AdSlot/.test(playPage), false);
});
