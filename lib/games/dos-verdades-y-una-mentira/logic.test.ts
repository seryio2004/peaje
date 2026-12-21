import assert from "node:assert/strict";
import test from "node:test";
import { createRng } from "../shared/random";
import {
  cleanSentence, createMatch, currentLap, draftError, isOver, matchSummary, narratorOf, playedTurns, resolveTurn,
  SENTENCE_MAX, shuffleSentences, standings, totalTurns, winnerTitle, type Match,
} from "./logic";

const SENTENCES = ["Me perdí en Lisboa sin cobertura", "Tengo tres alarmas cada mañana", "Gané un concurso de cocina"] as const;

test("cleanSentence trims, collapses spaces and caps the length", () => {
  assert.equal(cleanSentence("  Me   perdí\nen Lisboa  "), "Me perdí en Lisboa");
  assert.equal(Array.from(cleanSentence("ñ".repeat(SENTENCE_MAX + 30))).length, SENTENCE_MAX);
});

test("draftError explains what is missing before the sentences can be shown", () => {
  assert.equal(draftError(["", "", ""], null), "Te faltan 3 frases.");
  assert.equal(draftError(["Uno", "  ", "Tres"], 0), "Te falta una frase.");
  assert.equal(draftError(SENTENCES, null), "Marca cuál de las tres es la mentira.");
  assert.equal(draftError(SENTENCES, 3), "Marca cuál de las tres es la mentira.");
  assert.equal(draftError(["Igual", "igual ", "Otra"], 2), "Hay dos frases iguales.");
  assert.equal(draftError(["Una", "Dos"], 0), "Hacen falta tres frases.");
  assert.equal(draftError(SENTENCES, 1), null);
});

test("shuffleSentences is deterministic per seed and keeps track of the lie", () => {
  const first = shuffleSentences(SENTENCES, 1, 42);
  assert.deepEqual(shuffleSentences(SENTENCES, 1, 42), first);
  assert.deepEqual([...first.sentences].sort(), [...SENTENCES].sort());
  assert.equal(first.sentences[first.lie], SENTENCES[1]);
  // An rng works as well as a numeric seed.
  const rng = createRng(7);
  const withRng = shuffleSentences(SENTENCES, 2, rng);
  assert.equal(withRng.sentences[withRng.lie], SENTENCES[2]);
});

test("shuffleSentences really moves the lie around across seeds", () => {
  const positions = new Set<number>();
  const orders = new Set<string>();
  for (let seed = 1; seed <= 60; seed++) {
    const shuffled = shuffleSentences(SENTENCES, 0, seed);
    positions.add(shuffled.lie);
    orders.add(shuffled.sentences.join("|"));
  }
  assert.deepEqual([...positions].sort(), [0, 1, 2]);
  assert.equal(orders.size, 6, "all six orders appear");
});

test("shuffleSentences cleans the text and refuses an incomplete draft", () => {
  const shuffled = shuffleSentences(["  A  b ", "c", "d"], 0, 1);
  assert.ok(shuffled.sentences.includes("A b"));
  assert.throws(() => shuffleSentences(["a", "", "c"], 0, 1), RangeError);
  assert.throws(() => shuffleSentences(SENTENCES, -1, 1), RangeError);
});

test("createMatch validates players and laps", () => {
  assert.throws(() => createMatch(["Ana", "Luis"]), RangeError);
  assert.throws(() => createMatch(Array.from({ length: 11 }, (_, index) => `P${index}`)), RangeError);
  assert.throws(() => createMatch(["Ana", "Luis", "Marta"], 3 as 1), RangeError);
  const match = createMatch(["Ana", "Luis", "Marta"], 2);
  assert.deepEqual(match.scores, [0, 0, 0]);
  assert.equal(totalTurns(match), 6);
  assert.equal(narratorOf(match), 0);
  assert.equal(currentLap(match), 1);
});

test("a caught lie scores for the group, a missed one for the narrator", () => {
  let match: Match = createMatch(["Ana", "Luis", "Marta"]);
  const caught = resolveTurn(match, 2, 2);
  assert.deepEqual(caught.result, { narrator: 0, picked: 2, lie: 2, caught: true });
  assert.equal(caught.match.group, 1);
  assert.deepEqual(caught.match.scores, [0, 0, 0]);
  match = caught.match;
  assert.equal(narratorOf(match), 1);

  const fooled = resolveTurn(match, 0, 1);
  assert.equal(fooled.result.caught, false);
  assert.deepEqual(fooled.match.scores, [0, 1, 0]);
  assert.equal(fooled.match.group, 1);
  assert.equal(playedTurns(fooled.match), 2);
  assert.equal(match.turn, 1, "resolveTurn does not mutate the match");
});

test("turns rotate through every player for each lap and then the match ends", () => {
  let match = createMatch(["Ana", "Luis", "Marta"], 2);
  const narrators: number[] = [];
  const laps: number[] = [];
  while (!isOver(match)) {
    narrators.push(narratorOf(match));
    laps.push(currentLap(match));
    match = resolveTurn(match, 0, 1).match;
  }
  assert.deepEqual(narrators, [0, 1, 2, 0, 1, 2]);
  assert.deepEqual(laps, [1, 1, 1, 2, 2, 2]);
  assert.deepEqual(match.scores, [2, 2, 2]);
  assert.equal(currentLap(match), 2);
  assert.throws(() => resolveTurn(match, 0, 0), RangeError);
});

test("resolveTurn rejects positions outside A, B and C", () => {
  const match = createMatch(["Ana", "Luis", "Marta"]);
  assert.throws(() => resolveTurn(match, 3, 0), RangeError);
  assert.throws(() => resolveTurn(match, 0, -1), RangeError);
  assert.throws(() => resolveTurn(match, 0.5, 0), RangeError);
});

test("standings, winner and summary describe the final scoreboard", () => {
  let match = createMatch(["Ana", "Luis", "Marta"]);
  assert.equal(winnerTitle(match), "Partida sin turnos");
  assert.equal(matchSummary(match), "Nadie ha llegado a escribir sus frases.");

  match = resolveTurn(match, 0, 1).match; // Ana fools the group
  assert.equal(winnerTitle(match), "Gana Ana con 1 punto");
  assert.equal(matchSummary(match), "La única mentira coló.");

  match = resolveTurn(match, 2, 2).match; // group catches Luis
  assert.equal(winnerTitle(match), "Empate a 1 entre Ana y el grupo");
  assert.equal(matchSummary(match), "El grupo pilló 1 de 2 mentiras.");

  match = resolveTurn(match, 1, 1).match; // group catches Marta
  assert.equal(winnerTitle(match), "Gana el grupo con 2 puntos");
  assert.deepEqual(standings(match).map(entry => [entry.name, entry.points]), [["El grupo", 2], ["Ana", 1], ["Luis", 0], ["Marta", 0]]);

  const allCaught = [0, 1, 2].reduce(current => resolveTurn(current, 0, 0).match, createMatch(["Ana", "Luis", "Marta"]));
  assert.equal(matchSummary(allCaught), "El grupo pilló las 3 mentiras.");
  const noneCaught = [0, 1, 2].reduce(current => resolveTurn(current, 0, 1).match, createMatch(["Ana", "Luis", "Marta"]));
  assert.equal(matchSummary(noneCaught), "Las 3 mentiras colaron.");
  assert.equal(winnerTitle(noneCaught), "Empate a 1 entre Ana, Luis y Marta");
});
