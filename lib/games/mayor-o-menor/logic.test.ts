import assert from "node:assert/strict";
import test from "node:test";
import type { Card } from "../../game";
import { createRng } from "../shared/random";
import { cardName, cardOdds, continueAfterMiss, endTurn, freshDeck, guessNext, isGuessCorrect, isRecord, ranking, shareRecordText, startStreak, startTurnMatch, type StreakState } from "./logic";

const card = (rank: number, suit: Card["suit"] = "spades"): Card => ({ id: `${suit}-${rank}`, suit, rank });

test("comparison: higher and lower win, equal value always loses", () => {
  assert.equal(isGuessCorrect(card(7), card(9), "mayor"), true);
  assert.equal(isGuessCorrect(card(7), card(9), "menor"), false);
  assert.equal(isGuessCorrect(card(7), card(3), "menor"), true);
  assert.equal(isGuessCorrect(card(7, "hearts"), card(7, "clubs"), "mayor"), false);
  assert.equal(isGuessCorrect(card(7, "hearts"), card(7, "clubs"), "menor"), false);
  assert.equal(isGuessCorrect(card(13), card(14), "mayor"), true, "the ace is high");
  assert.equal(isGuessCorrect(card(2), card(14), "menor"), false);
});

test("a game starts with a full 52-card deck and is deterministic with a seed", () => {
  const a = startStreak(createRng(5)), b = startStreak(createRng(5));
  assert.deepEqual(a, b);
  assert.equal(a.deck.length, 51);
  assert.equal(new Set([a.current.id, ...a.deck.map(item => item.id)]).size, 52);
  assert.equal(a.streak, 0);
  assert.equal(freshDeck(createRng(1), a.current).some(item => item.id === a.current.id), false);
});

test("correct guesses grow the streak and a miss stops it until continuing", () => {
  const state: StreakState = { deck: [card(9), card(4), card(4, "hearts"), card(10)], current: card(6), streak: 0, failed: false, last: null, reshuffles: 0 };
  const rng = createRng(1);
  let next = guessNext(state, "mayor", rng);
  assert.equal(next.streak, 1);
  assert.equal(next.current.rank, 9);
  next = guessNext(next, "menor", rng);
  assert.equal(next.streak, 2);
  next = guessNext(next, "menor", rng); // 4 after 4: tie = miss
  assert.equal(next.failed, true);
  assert.equal(next.streak, 2, "the finished streak is kept for the result screen");
  assert.deepEqual(next.last, { reference: card(4), card: card(4, "hearts"), guess: "menor", correct: false });
  assert.equal(guessNext(next, "mayor", rng), next, "no guesses while failed");
  const restarted = continueAfterMiss(next);
  assert.equal(restarted.streak, 0);
  assert.equal(restarted.failed, false);
  assert.equal(restarted.current.id, "hearts-4", "the card that broke the streak is the new reference");
  assert.equal(continueAfterMiss(restarted), restarted);
});

test("an empty deck is reshuffled without the face-up card, so streaks can be endless", () => {
  const rng = createRng(3);
  let state: StreakState = { ...startStreak(rng), deck: [] };
  state = guessNext(state, "mayor", rng);
  assert.equal(state.reshuffles, 1);
  assert.equal(state.deck.length, 50);
  let guard = 0;
  let current = startStreak(createRng(8));
  // Always guess the side with more cards left: the game never runs out of cards.
  while (guard++ < 300) {
    const odds = cardOdds(current.current, current.deck.length ? current.deck : freshDeck(createRng(0), current.current));
    current = continueAfterMiss(guessNext(current, odds.higher >= odds.lower ? "mayor" : "menor", rng));
  }
  assert.ok(current.reshuffles >= 5);
});

test("odds count the remaining cards", () => {
  const deck = freshDeck(createRng(2), card(8));
  assert.deepEqual(cardOdds(card(8), deck), { higher: 24, lower: 24, equal: 3, total: 51 });
  assert.deepEqual(cardOdds(card(2), [card(2, "hearts"), card(5)]), { higher: 1, lower: 0, equal: 1, total: 2 });
  assert.equal(cardName(card(14, "hearts")), "A de corazones");
});

test("turn mode: every player plays one streak per lap and keeps their best", () => {
  let match = startTurnMatch(["Ana", "Luis", "Marta"], 2);
  for (const streak of [3, 5, 1, 7, 2, 1]) match = endTurn(match, streak);
  assert.equal(match.finished, true);
  assert.deepEqual(match.best, [7, 5, 1]);
  assert.equal(endTurn(match, 99), match);
  const single = endTurn(startTurnMatch(["Solo"], 1), 4);
  assert.equal(single.finished, true);
  assert.throws(() => startTurnMatch([], 1));
});

test("ranking sorts by best streak and ties share position", () => {
  assert.deepEqual(ranking(["Ana", "Luis", "Marta", "Leo"], [4, 9, 4, 1]), [
    { name: "Luis", best: 9, position: 1 },
    { name: "Ana", best: 4, position: 2 },
    { name: "Marta", best: 4, position: 2 },
    { name: "Leo", best: 1, position: 4 },
  ]);
});

test("record validation and share text", () => {
  assert.ok(isRecord(0) && isRecord(12));
  assert.ok(!isRecord(-1) && !isRecord(1.5) && !isRecord("3"));
  assert.equal(shareRecordText(1, "https://x.test/"), "Mi récord en Mayor o menor exprés: 1 carta seguida sin fallar. ¿Lo superas? https://x.test/");
  assert.match(shareRecordText(12, "u"), /12 cartas seguidas/);
});
