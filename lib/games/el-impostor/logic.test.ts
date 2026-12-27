import assert from "node:assert/strict";
import test from "node:test";
import { createRng } from "../shared/random";
import {
  addPoints, assignImpostors, CARNIVAL_CATEGORY_ID, CHRISTMAS_CATEGORY_ID, clueOrder, createRound, DEFAULT_SETTINGS, IMPOSTOR_CATEGORIES, impostorCount, maxImpostors,
  normalizeCategories, pickWord, roundOutcome, roundPoints, standings, tallyVotes, totalVotes, wordPool,
} from "./logic";
import { currentSpeaker, impostorReducer, initialState, isImpostorState, startError, type ImpostorAction, type ImpostorState } from "./game-state";

const BANNED = /alcohol|beber|bebid|trago|chupito|cerveza|borrach|resaca|\bvinos?\b|cubata|\bcopas?\b|brindis|sacacorchos|droga|fumar|tabaco|apuesta|sexo/i;

test("word data: twelve regular categories plus two seasonal packs, unique words and hints that never give the word away", () => {
  assert.equal(IMPOSTOR_CATEGORIES.length, 14);
  assert.equal(DEFAULT_SETTINGS.categories.length, 12);
  assert.ok(!DEFAULT_SETTINGS.categories.includes(CHRISTMAS_CATEGORY_ID));
  assert.ok(!DEFAULT_SETTINGS.categories.includes(CARNIVAL_CATEGORY_ID));
  const all = wordPool(DEFAULT_SETTINGS.categories);
  assert.equal(all.length, 360);
  assert.equal(new Set(all.map(word => word.word.toLocaleLowerCase("es"))).size, all.length, "a word appears in two categories");
  for (const word of all) {
    assert.ok(!BANNED.test(word.word + " " + word.hint), word.word);
    assert.ok(!word.hint.toLocaleLowerCase("es").includes(word.word.toLocaleLowerCase("es")), "hint reveals " + word.word);
    assert.ok(word.hint.length <= 110);
  }
});

test("categories normalise to known ids and fall back to the regular selection", () => {
  assert.deepEqual(normalizeCategories(["animales", "nope", "comida"]), ["comida", "animales"]);
  assert.deepEqual(normalizeCategories([]), DEFAULT_SETTINGS.categories);
  assert.equal(wordPool(["comida"]).length, 30);
  assert.ok(wordPool(["comida"]).every(word => word.category === "comida"));
  assert.equal(wordPool(["zzz"]).length, 360);
});

test("Christmas words can be played alone or mixed with other categories without repeats", () => {
  const christmas = wordPool([CHRISTMAS_CATEGORY_ID]);
  assert.equal(christmas.length, 30);
  assert.ok(christmas.every(word => word.category === CHRISTMAS_CATEGORY_ID));
  const categories = ["comida", CHRISTMAS_CATEGORY_ID];
  const mixed = wordPool(categories);
  assert.deepEqual(mixed, [...wordPool(["comida"]), ...christmas]);
  let used: string[] = [];
  for (let roundIndex = 0; roundIndex < mixed.length; roundIndex++) {
    const result = createRound({ playerCount: 3, settings: { ...DEFAULT_SETTINGS, categories }, roundIndex, used, seed: roundIndex });
    assert.ok(!used.includes(result.round.word.key));
    used = result.used;
  }
  assert.deepEqual(new Set(used), new Set(mixed.map(word => word.key)));
});

test("Carnival words can be played alone or mixed with other categories without repeats", () => {
  const carnival = wordPool([CARNIVAL_CATEGORY_ID]);
  assert.equal(carnival.length, 30);
  assert.ok(carnival.every(word => word.category === CARNIVAL_CATEGORY_ID));
  const categories = ["comida", CARNIVAL_CATEGORY_ID];
  const mixed = wordPool(categories);
  assert.deepEqual(mixed, [...wordPool(["comida"]), ...carnival]);
  let used: string[] = [];
  for (let roundIndex = 0; roundIndex < mixed.length; roundIndex++) {
    const result = createRound({ playerCount: 3, settings: { ...DEFAULT_SETTINGS, categories }, roundIndex, used, seed: roundIndex });
    assert.ok(!used.includes(result.round.word.key));
    used = result.used;
  }
  assert.deepEqual(new Set(used), new Set(mixed.map(word => word.key)));
});

test("pickWord never repeats until the pool is exhausted, then starts over without an immediate repeat", () => {
  const pool = wordPool(["musica"]);
  const rng = createRng(3);
  let used: string[] = [];
  const seen = new Set<string>();
  for (let index = 0; index < pool.length; index++) {
    const result = pickWord(pool, used, rng);
    assert.ok(!seen.has(result.word.key));
    seen.add(result.word.key);
    used = result.used;
  }
  assert.equal(seen.size, pool.length);
  const last = used[used.length - 1];
  for (let attempt = 0; attempt < 50; attempt++) {
    const result = pickWord(pool, used, createRng(attempt));
    assert.notEqual(result.word.key, last);
    assert.equal(result.used.length, 1, "history restarts for the exhausted pool");
  }
  // Words of other categories stay in the history when one pool restarts.
  const mixed = pickWord(pool, ["comida/Flan", ...used], createRng(1));
  assert.ok(mixed.used.includes("comida/Flan"));
  assert.throws(() => pickWord([], [], rng));
});

test("impostor count: one, or two from seven players", () => {
  assert.equal(maxImpostors(3), 1);
  assert.equal(maxImpostors(6), 1);
  assert.equal(maxImpostors(7), 2);
  assert.equal(impostorCount(2, 6), 1);
  assert.equal(impostorCount(2, 7), 2);
  assert.equal(impostorCount(1, 12), 1);
});

test("impostors are distinct, in range, seeded and reasonably spread", () => {
  assert.deepEqual(assignImpostors(8, 2, createRng(5)), assignImpostors(8, 2, createRng(5)));
  const hits = new Array(5).fill(0);
  for (let seed = 0; seed < 2000; seed++) {
    const impostors = assignImpostors(5, 1, createRng(seed));
    assert.equal(impostors.length, 1);
    hits[impostors[0]]++;
    const two = assignImpostors(9, 2, createRng(seed));
    assert.equal(new Set(two).size, 2);
    assert.ok(two.every(index => index >= 0 && index < 9));
  }
  for (const count of hits) assert.ok(count > 300 && count < 500, "uneven: " + hits.join(","));
  assert.equal(assignImpostors(3, 2, createRng(1)).length, 1, "never more impostors than makes sense");
  assert.throws(() => assignImpostors(2, 1, createRng(1)));
});

test("clue order rotates the first speaker every round", () => {
  assert.deepEqual(clueOrder(4, 0), [0, 1, 2, 3]);
  assert.deepEqual(clueOrder(4, 1), [1, 2, 3, 0]);
  assert.deepEqual(clueOrder(4, 5), [1, 2, 3, 0]);
});

test("createRound is deterministic for a seed and respects the categories", () => {
  const settings = { ...DEFAULT_SETTINGS, categories: ["deportes"], impostors: 2 as const };
  const a = createRound({ playerCount: 8, settings, roundIndex: 2, used: [], seed: 77 });
  const b = createRound({ playerCount: 8, settings, roundIndex: 2, used: [], seed: 77 });
  assert.deepEqual(a, b);
  assert.equal(a.round.word.category, "deportes");
  assert.equal(a.round.impostors.length, 2);
  assert.deepEqual(a.round.order, clueOrder(8, 2));
  assert.deepEqual(a.used, [a.round.word.key]);
});

test("votes: majority, ties, restricted tie-break and empty ballots", () => {
  assert.deepEqual(tallyVotes([0, 3, 1, 0]), { kind: "accused", accused: 1, votes: 3 });
  assert.deepEqual(tallyVotes([2, 0, 2, 0]), { kind: "tie", tied: [0, 2], votes: 2 });
  assert.deepEqual(tallyVotes([0, 0, 0]), { kind: "empty" });
  assert.deepEqual(tallyVotes([3, 1, 2], [1, 2]), { kind: "accused", accused: 2, votes: 2 });
  assert.deepEqual(tallyVotes([0, 1, 1], [1, 2]), { kind: "tie", tied: [1, 2], votes: 1 });
  assert.equal(totalVotes([1, 2, -4, 0]), 3);
});

test("outcomes and points", () => {
  const round = { impostors: [2] };
  assert.equal(roundOutcome(round, 2, false), "caught");
  assert.equal(roundOutcome(round, 2, true), "stolen");
  assert.equal(roundOutcome(round, 0, true), "escaped");
  assert.equal(roundOutcome(round, null, false), "escaped");
  assert.deepEqual(roundPoints(round, "caught", 4), [1, 1, 0, 1]);
  assert.deepEqual(roundPoints(round, "stolen", 4), [0, 0, 2, 0]);
  assert.deepEqual(roundPoints({ impostors: [0, 3] }, "escaped", 4), [2, 0, 0, 2]);
  const scores = addPoints({ Ana: 3, Old: 5 }, ["Ana", "Luis", "Marta"], [1, 2, 0]);
  assert.deepEqual(scores, { Ana: 4, Old: 5, Luis: 2, Marta: 0 });
  assert.deepEqual(standings(scores, ["Ana", "Luis", "Marta", "Pepe"]), [
    { name: "Ana", points: 4, position: 1 }, { name: "Luis", points: 2, position: 2 }, { name: "Marta", points: 0, position: 3 }, { name: "Pepe", points: 0, position: 3 },
  ]);
});

function run(state: ImpostorState, ...actions: ImpostorAction[]): ImpostorState {
  return actions.reduce(impostorReducer, state);
}
const PLAYERS = ["Ana", "Luis", "Marta", "Pablo"];

test("reducer: full round where the group catches the impostor", () => {
  let state = run(initialState(), { type: "settings", settings: { categories: ["animales"], impostors: 2 } }, { type: "start", players: PLAYERS, seed: 11 });
  assert.equal(state.phase, "reveal");
  assert.equal(state.settings.impostors, 1, "two impostors need seven players");
  assert.equal(state.round?.word.category, "animales");
  state = run(state, { type: "seen" }, { type: "seen" }, { type: "seen" });
  assert.equal(state.phase, "reveal");
  assert.equal(state.revealIndex, 3);
  state = run(state, { type: "seen" });
  assert.equal(state.phase, "clues");
  assert.equal(currentSpeaker(state), 0);
  state = run(state, { type: "nextClue" }, { type: "nextClue" }, { type: "nextClue" }, { type: "nextClue" });
  assert.equal(state.phase, "vote");
  const impostor = state.round!.impostors[0];
  const votes: ImpostorAction[] = Array.from({ length: 3 }, () => ({ type: "vote", player: impostor, delta: 1 }));
  state = run(state, ...votes, { type: "resolveVote" });
  assert.equal(state.phase, "verdict");
  assert.equal(state.accused, impostor);
  state = run(state, { type: "showRole" });
  assert.equal(state.verdictStep, "guess");
  state = run(state, { type: "showWord" }, { type: "judge", guessed: false });
  assert.equal(state.phase, "summary");
  assert.equal(state.outcome, "caught");
  for (const [index, name] of PLAYERS.entries()) assert.equal(state.scores[name], index === impostor ? 0 : 1);
  const word = state.round!.word.key;
  state = run(state, { type: "nextRound", seed: 12 });
  assert.equal(state.phase, "reveal");
  assert.notEqual(state.round!.word.key, word);
  assert.equal(state.round!.order[0], 1, "next round starts one seat later");
  assert.equal(state.used.length, 2);
});

test("reducer: accusing an innocent ends the round and the impostor scores", () => {
  let state = run(initialState(), { type: "start", players: PLAYERS, seed: 4 });
  state = run(state, ...PLAYERS.map((): ImpostorAction => ({ type: "seen" })), { type: "toVote" });
  const innocent = [0, 1, 2, 3].find(index => !state.round!.impostors.includes(index))!;
  state = run(state, { type: "vote", player: innocent, delta: 1 }, { type: "resolveVote" }, { type: "showRole" });
  assert.equal(state.phase, "summary");
  assert.equal(state.outcome, "escaped");
  assert.equal(state.scores[PLAYERS[state.round!.impostors[0]]], 2);
});

test("reducer: a tie forces a restricted re-vote and a second tie lets the impostor escape", () => {
  let state = run(initialState(), { type: "start", players: PLAYERS, seed: 9 });
  state = run(state, ...PLAYERS.map((): ImpostorAction => ({ type: "seen" })), { type: "toVote" },
    { type: "vote", player: 0, delta: 1 }, { type: "vote", player: 0, delta: 1 }, { type: "vote", player: 1, delta: 1 }, { type: "vote", player: 1, delta: 1 },
    { type: "vote", player: 2, delta: 1 });
  assert.equal(state.votes[2], 0, "never more votes than players");
  state = run(state, { type: "resolveVote" });
  assert.deepEqual(state.tieBreak, [0, 1]);
  assert.deepEqual(state.votes, [0, 0, 0, 0]);
  state = run(state, { type: "vote", player: 3, delta: 1 });
  assert.equal(state.votes[3], 0, "only tied players can be voted in a tie-break");
  state = run(state, { type: "resolveVote" });
  assert.equal(state.phase, "vote", "an empty ballot does nothing");
  state = run(state, { type: "vote", player: 0, delta: 1 }, { type: "vote", player: 1, delta: 1 }, { type: "vote", player: 1, delta: -1 }, { type: "vote", player: 1, delta: -1 });
  assert.deepEqual(state.votes, [1, 0, 0, 0], "votes never go negative");
  state = run(state, { type: "vote", player: 1, delta: 1 }, { type: "resolveVote" });
  assert.equal(state.phase, "summary");
  assert.equal(state.accused, null);
  assert.equal(state.outcome, "escaped");
});

test("reducer: guards, extra laps, start errors and reset", () => {
  assert.equal(startError(["A", "B"]), "Hacen falta al menos 3 jugadores.");
  assert.match(startError(Array.from({ length: 13 }, (_, index) => "P" + index)) ?? "", /como máximo 12/);
  assert.equal(startError(PLAYERS), null);
  const idle = initialState();
  assert.equal(run(idle, { type: "start", players: ["A", "B"], seed: 1 }), idle);
  assert.equal(run(idle, { type: "seen" }), idle);
  let state = run(idle, { type: "start", players: PLAYERS, seed: 2 }, ...PLAYERS.map((): ImpostorAction => ({ type: "seen" })), { type: "toVote" }, { type: "anotherLap" });
  assert.equal(state.phase, "clues");
  assert.equal(state.clueLap, 2);
  assert.equal(run(state, { type: "settings", settings: { easy: true } }), state, "settings are locked mid-round");
  state = run(state, { type: "edit" });
  assert.equal(state.phase, "setup");
  state = run(state, { type: "settings", settings: { easy: true, categories: [] } });
  assert.equal(state.settings.easy, true);
  assert.equal(state.settings.categories.length, 12);
  const reset = run({ ...state, scores: { Ana: 4 } }, { type: "reset" });
  assert.deepEqual(reset.scores, {});
  assert.deepEqual(reset.used, state.used, "words stay used after a reset");
});

test("stored state is validated before restoring", () => {
  const playing = run(initialState(), { type: "start", players: PLAYERS, seed: 5 });
  assert.ok(isImpostorState(JSON.parse(JSON.stringify(playing))));
  assert.ok(isImpostorState(initialState()));
  assert.ok(!isImpostorState(null));
  assert.ok(!isImpostorState({ ...playing, version: 2 }));
  assert.ok(!isImpostorState({ ...playing, round: null }));
  assert.ok(!isImpostorState({ ...playing, revealIndex: 9 }));
  assert.ok(!isImpostorState({ ...playing, settings: { ...playing.settings, clueSeconds: 99 } }));
});
