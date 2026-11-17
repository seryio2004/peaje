import assert from "node:assert/strict";
import test from "node:test";
import { GAMES, GAME_DURATIONS, GAME_TONES, type GameMeta } from "../lib/games";
import { clampPlayers, criteriaFromSearch, criteriaToSearch, DEFAULT_CRITERIA, fitsPlayers, MAX_PLAYERS, MIN_PLAYERS, recommend } from "../lib/recommender";

const fake = (slug: string, overrides: Partial<GameMeta> = {}): GameMeta => ({
  slug, name: slug, summary: slug + ".", players: { min: 2, max: 8, ideal: [3, 6] }, tones: ["risas"], durations: ["normal"],
  minutes: [10, 20], needsAcquaintance: false, status: "guide", symbol: "*",
  seo: { title: slug, description: slug, h1: slug, kicker: slug }, ...overrides,
});

test("every game of the catalog is returned once, for every player count", () => {
  for (let players = MIN_PLAYERS; players <= MAX_PLAYERS; players++) {
    const result = recommend({ players });
    assert.equal(result.length, GAMES.length);
    assert.equal(new Set(result.map(entry => entry.game.slug)).size, GAMES.length);
    for (const entry of result) assert.ok(entry.reason.length > 10 && entry.reason.endsWith("."), entry.reason);
  }
});

test("player limits: min and max are inclusive and 12 means 12 or more", () => {
  const capped = fake("capped", { players: { min: 3, max: 10, ideal: [4, 8] } });
  const open = fake("open", { players: { min: 4, max: null, ideal: [5, 12] } });
  assert.ok(!fitsPlayers(capped, 2)); assert.ok(fitsPlayers(capped, 3)); assert.ok(fitsPlayers(capped, 10)); assert.ok(!fitsPlayers(capped, 11));
  assert.ok(!fitsPlayers(open, 3)); assert.ok(fitsPlayers(open, 4)); assert.ok(fitsPlayers(open, 12)); assert.ok(fitsPlayers(open, 40));
  const [first, second] = recommend({ players: 12 }, [capped, open]);
  assert.equal(first.game.slug, "open"); assert.ok(first.exact);
  assert.equal(second.game.slug, "capped"); assert.ok(!second.exact); assert.deepEqual(second.mismatches, ["players"]);
  assert.match(second.reason, /3 a 10 jugadores/);
  for (const players of [3, 10]) assert.ok(recommend({ players }, [capped])[0].exact);
  // Every exact result in the real catalog really admits that many players.
  for (let players = MIN_PLAYERS; players <= MAX_PLAYERS; players++) {
    for (const entry of recommend({ players })) assert.equal(entry.exact, fitsPlayers(entry.game, players));
  }
});

test("players outside the supported range are clamped", () => {
  assert.equal(clampPlayers(0), MIN_PLAYERS);
  assert.equal(clampPlayers(99), MAX_PLAYERS);
  assert.equal(clampPlayers(Number.NaN), DEFAULT_CRITERIA.players);
  assert.deepEqual(recommend({ players: 50 }).map(entry => entry.game.slug), recommend({ players: 12 }).map(entry => entry.game.slug));
});

test("each tone puts only matching games first and the reason names the tone", () => {
  for (const tone of GAME_TONES) {
    const result = recommend({ players: 6, tone });
    const exact = result.filter(entry => entry.exact);
    assert.ok(exact.length > 0, "No exact game for tone " + tone);
    for (const entry of exact) assert.ok(entry.game.tones.includes(tone));
    const firstMismatch = result.findIndex(entry => !entry.exact);
    if (firstMismatch !== -1) assert.ok(result.slice(firstMismatch).every(entry => !entry.exact), "Exact results must come first");
    for (const entry of result.filter(entry => !entry.game.tones.includes(tone))) assert.ok(entry.mismatches.includes("tone"));
  }
  assert.match(recommend({ players: 6, tone: "atrevido" })[0].reason, /atrevido/);
});

test("every duration has exact games for some group size, and adjacent durations rank above distant ones", () => {
  for (const time of GAME_DURATIONS) assert.ok(recommend({ players: 6, time }).some(entry => entry.exact), "No game for " + time);
  const quick = fake("quick", { durations: ["rapido"] });
  const medium = fake("medium", { durations: ["normal"] });
  const long = fake("long", { durations: ["largo"] });
  assert.deepEqual(recommend({ players: 4, time: "rapido" }, [long, medium, quick]).map(entry => entry.game.slug), ["quick", "medium", "long"]);
});

test("strangers avoid games that need acquaintance; friends get a small bonus", () => {
  const needs = fake("needs", { needsAcquaintance: true });
  const plain = fake("plain");
  const strangers = recommend({ players: 5, seConocen: false }, [needs, plain]);
  assert.equal(strangers[0].game.slug, "plain");
  assert.ok(strangers[1].mismatches.includes("acquaintance"));
  const friends = recommend({ players: 5, seConocen: true }, [plain, needs]);
  assert.equal(friends[0].game.slug, "needs");
  assert.ok(friends.every(entry => entry.exact));
  const indifferent = recommend({ players: 5 }, [plain, needs]);
  assert.deepEqual(indifferent.map(entry => entry.game.slug), ["plain", "needs"]);
});

test("without exact results the best alternative comes first and explains the gap", () => {
  const result = recommend({ players: 2, tone: "atrevido", time: "largo", seConocen: false });
  assert.ok(result.every(entry => !entry.exact) || result[0].exact);
  const solo = recommend({ players: 1, tone: "atrevido", time: "largo" });
  assert.ok(solo.every(entry => !entry.exact));
  assert.ok(fitsPlayers(solo[0].game, 1), "The best alternative should at least admit the group");
  assert.match(solo[0].reason, /aunque/);
  const none = recommend({ players: 12, tone: "tranquilo" }, [fake("a", { players: { min: 2, max: 4, ideal: [2, 3] } }), fake("b", { players: { min: 2, max: 10, ideal: [2, 6] } })]);
  assert.equal(none[0].game.slug, "b", "Closer player range wins");
  assert.match(none[0].reason, /^Alternativa más cercana, aunque/);
});

test("order is stable: equal scores keep catalog order and repeated calls are identical", () => {
  const games = ["x", "y", "z"].map(slug => fake(slug));
  assert.deepEqual(recommend({ players: 4 }, games).map(entry => entry.game.slug), ["x", "y", "z"]);
  const criteria = { players: 7, tone: "risas" as const, time: "rapido" as const, seConocen: true };
  assert.deepEqual(recommend(criteria), recommend(criteria));
});

test("playable games win ties against guides", () => {
  const guide = fake("guide");
  const playable = fake("playable", { status: "playable" });
  assert.equal(recommend({ players: 4 }, [guide, playable])[0].game.slug, "playable");
});

test("URL criteria round-trip and invalid values fall back to defaults", () => {
  const criteria = { players: 6, tone: "risas" as const, time: "rapido" as const, seConocen: false };
  assert.equal(criteriaToSearch(criteria), "?j=6&tono=risas&tiempo=rapido&conocen=no");
  assert.deepEqual(criteriaFromSearch(criteriaToSearch(criteria)), criteria);
  assert.deepEqual(criteriaFromSearch("?j=6&tono=risas"), { players: 6, tone: "risas", time: null, seConocen: null });
  assert.deepEqual(criteriaFromSearch("?j=abc&tono=fiesta&tiempo=eterno&conocen=quizas"), DEFAULT_CRITERIA);
  assert.equal(criteriaFromSearch("?j=12+").players, 12);
  assert.equal(criteriaFromSearch("?j=500").players, 12);
  assert.equal(criteriaFromSearch("?conocen=si").seConocen, true);
  assert.equal(criteriaFromSearch("").players, DEFAULT_CRITERIA.players);
});
