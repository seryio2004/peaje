import assert from "node:assert/strict";
import test from "node:test";
import { GAMES, giftDraw } from "../index";
import { fitsPlayers } from "../../recommender";
import { nextGames } from "./next-games";

test("never suggests the current game nor the gift draw, and returns the requested count", () => {
  for (const game of GAMES) {
    for (const players of [2, 4, 8, 12]) {
      const picks = nextGames({ current: game.slug, players });
      assert.equal(picks.length, 2);
      assert.ok(picks.every(pick => pick.slug !== game.slug && pick.slug !== giftDraw.slug));
      assert.equal(new Set(picks.map(pick => pick.slug)).size, 2);
    }
  }
});

test("excludes the gift draw even when passed as a candidate", () => {
  assert.deepEqual(nextGames({ current: "la-bomba", players: 5 }, 2, [giftDraw]), []);
});

test("picks fit the group size when the catalog has games for it", () => {
  for (const players of [2, 5, 10]) {
    for (const pick of nextGames({ current: "la-bomba", players })) assert.ok(fitsPlayers(pick, players), `${pick.slug} for ${players}`);
  }
});

test("one tone is a criterion; several tones put games of those tones first", () => {
  for (const pick of nextGames({ current: "yo-nunca", players: 6, tones: "atrevido" })) assert.ok(pick.tones.includes("atrevido"), pick.slug);
  for (const pick of nextGames({ current: "yo-nunca", players: 6, tones: ["tranquilo", "risas"] })) {
    assert.ok(pick.tones.some(tone => tone === "tranquilo" || tone === "risas"), pick.slug);
  }
});

test("is stable and falls back to the current game's ideal group without players", () => {
  assert.deepEqual(nextGames({ current: "paranoia", players: 5 }), nextGames({ current: "paranoia", players: 5 }));
  assert.equal(nextGames({ current: "que-prefieres" }).length, 2);
  assert.equal(nextGames({ current: "que-prefieres", players: 0 }).length, 2);
});

test("ties go to the games related to the one that ended, so suggestions vary by game", () => {
  const sets = new Set(["la-bomba", "paranoia", "yo-nunca", "el-impostor"].map(current => nextGames({ current, players: 5 }).map(pick => pick.slug).join()));
  assert.ok(sets.size >= 3, [...sets].join(" | "));
  assert.deepEqual(nextGames({ current: "paranoia", players: 5 }).map(pick => pick.slug), ["quien-es-mas-probable", "yo-nunca"]);
});
