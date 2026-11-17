import assert from "node:assert/strict";
import test from "node:test";
import { DEFAULT_SETTINGS, gestureResult, INITIAL_STATE, PACKS, poolFor, reduce, settingsError, standings, turnPoints, type Action, type Settings, type State } from "./logic";

const PLAYERS = ["Ana", "Luis", "Marta"];
const settings: Settings = { packs: ["animales"], seconds: 45 };
const play = (state: State, ...actions: Action[]) => actions.reduce(reduce, state);
const started = () => reduce(INITIAL_STATE, { type: "start", players: PLAYERS, settings, seed: 42 });

test("settings: players, packs and duration are validated", () => {
  assert.equal(settingsError(settings, PLAYERS), null);
  assert.equal(settingsError(settings, ["Ana", "Luis"]), "Hacen falta al menos 3 jugadores.");
  assert.equal(settingsError({ ...settings, packs: [] }, PLAYERS), "Elige al menos un pack de palabras.");
  assert.equal(settingsError({ ...settings, packs: ["no-existe"] }, PLAYERS), "Elige al menos un pack de palabras.");
  assert.equal(settingsError({ ...settings, seconds: 30 }, PLAYERS), "Elige la duración del turno.");
  assert.equal(settingsError(DEFAULT_SETTINGS, PLAYERS), null, "default packs exist");
  assert.equal(poolFor(["comida", "animales"]).length, 80);
  assert.equal(reduce(INITIAL_STATE, { type: "start", players: ["Solo"], settings, seed: 1 }), INITIAL_STATE, "invalid start ignored");
});

test("turn flow: ready → countdown → playing ⇄ feedback → summary", () => {
  let state = started();
  assert.equal(state.phase, "ready");
  assert.deepEqual(state.scores, [0, 0, 0]);
  state = play(state, { type: "countdown" });
  assert.equal(state.phase, "countdown");
  assert.equal(state.word, null, "no word before the countdown ends");
  state = play(state, { type: "go" });
  assert.equal(state.phase, "playing");
  const first = state.word;
  assert.ok(first && PACKS.find(pack => pack.id === "animales")?.palabras.includes(first.palabra));
  state = play(state, { type: "answer", result: "acierto" });
  assert.equal(state.phase, "feedback");
  assert.equal(state.last, "acierto");
  assert.equal(play(state, { type: "answer", result: "paso" }), state, "a second answer during the flash is ignored");
  state = play(state, { type: "next" });
  assert.equal(state.phase, "playing");
  assert.notEqual(state.word?.palabra, first?.palabra);
  state = play(state, { type: "answer", result: "paso" }, { type: "next" }, { type: "answer", result: "acierto" }, { type: "next" }, { type: "end", timeUp: true });
  assert.equal(state.phase, "summary");
  assert.equal(state.timeUp, true);
  assert.deepEqual(state.log.map(entry => entry.result), ["acierto", "paso", "acierto"], "the word on screen at the end is not counted");
  assert.equal(turnPoints(state.log), 2);
});

test("ending during the flash keeps the answer just given", () => {
  const state = play(started(), { type: "countdown" }, { type: "go" }, { type: "answer", result: "acierto" }, { type: "end", timeUp: true });
  assert.equal(state.log.length, 1);
  assert.equal(state.phase, "summary");
});

test("cancel during the countdown goes back to ready without changing turn", () => {
  const state = play(started(), { type: "countdown" }, { type: "end", timeUp: false });
  assert.equal(state.phase, "ready");
  assert.equal(state.turn, 0);
  assert.equal(play(started(), { type: "countdown" }, { type: "cancel" }).phase, "ready");
});

test("summary: answers can be corrected before scoring; next player and rounds", () => {
  let state = play(started(), { type: "countdown" }, { type: "go" }, { type: "answer", result: "paso" }, { type: "next" }, { type: "answer", result: "paso" }, { type: "end", timeUp: false });
  assert.equal(turnPoints(state.log), 0);
  state = play(state, { type: "toggle", index: 1 });
  assert.deepEqual(state.log.map(entry => entry.result), ["paso", "acierto"]);
  assert.equal(play(state, { type: "toggle", index: 9 }), state);
  state = play(state, { type: "nextPlayer" });
  assert.deepEqual(state.scores, [1, 0, 0]);
  assert.equal(state.turn, 1);
  assert.equal(state.round, 0);
  assert.equal(state.log.length, 0);
  const turn = (current: State) => play(current, { type: "countdown" }, { type: "go" }, { type: "end", timeUp: true }, { type: "nextPlayer" });
  state = turn(turn(state));
  assert.equal(state.turn, 0);
  assert.equal(state.round, 1, "a round ends when everyone has guessed");
  assert.deepEqual(state.scores, [1, 0, 0]);
});

test("words do not repeat until the selected packs are used up", () => {
  let state = play(started(), { type: "countdown" }, { type: "go" });
  const seen = new Set<string>();
  for (let index = 0; index < 40; index++) {
    assert.ok(state.word);
    assert.ok(!seen.has(state.word.palabra), "repeated " + state.word.palabra);
    seen.add(state.word.palabra);
    state = play(state, { type: "answer", result: "acierto" }, { type: "next" });
  }
  assert.equal(seen.size, 40);
  assert.ok(state.word, "the pile reshuffles after the last word");
});

test("same seed, same words (reproducible)", () => {
  const words = () => {
    let state = play(started(), { type: "countdown" }, { type: "go" });
    const list: string[] = [];
    for (let index = 0; index < 5; index++) { list.push(state.word?.palabra ?? ""); state = play(state, { type: "answer", result: "paso" }, { type: "next" }); }
    return list;
  };
  assert.deepEqual(words(), words());
});

test("actions out of phase are no-ops", () => {
  const state = started();
  for (const action of [{ type: "go" }, { type: "answer", result: "acierto" }, { type: "next" }, { type: "end", timeUp: true }, { type: "toggle", index: 0 }, { type: "nextPlayer" }] as Action[]) {
    assert.equal(reduce(state, action), state, action.type);
  }
  assert.equal(reduce(state, { type: "setup" }).phase, "setup");
});

test("gestures and standings", () => {
  assert.equal(gestureResult("abajo"), "acierto");
  assert.equal(gestureResult("arriba"), "paso");
  assert.deepEqual(standings(["A", "B", "C"], [3, 5, 3]), [
    { name: "B", score: 5, position: 1 },
    { name: "A", score: 3, position: 2 },
    { name: "C", score: 3, position: 2 },
  ]);
});
