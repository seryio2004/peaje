/**
 * Dos verdades y una mentira: pure game logic (no React, no browser APIs).
 *
 * The narrator writes three sentences in secret and marks the invented one.
 * A seeded shuffle puts them in a new order, the group points at one, and the
 * reveal gives a point to the narrator (group fooled) or to the group (lie
 * caught). The match keeps only scores and outcomes, never the sentences.
 */
import { createRng, shuffle, type Rng } from "../shared/random";

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 10;
/** How many times every player narrates. */
export const LAP_OPTIONS = [1, 2] as const;
export type Laps = (typeof LAP_OPTIONS)[number];
export const SENTENCE_MAX = 120;
export const SENTENCE_COUNT = 3;
export const LETTERS = ["A", "B", "C"] as const;

/** Trims and collapses spaces; cuts to SENTENCE_MAX characters. */
export function cleanSentence(text: string): string {
  return Array.from(text.replace(/\s+/g, " ").trim()).slice(0, SENTENCE_MAX).join("");
}

/** What is still missing before the sentences can be shown, or null when they are ready. */
export function draftError(sentences: readonly string[], lie: number | null, english = false): string | null {
  const missing = sentences.filter(sentence => !cleanSentence(sentence)).length;
  if (sentences.length !== SENTENCE_COUNT) return english ? "Write three statements." : "Hacen falta tres frases.";
  if (missing === 1) return english ? "Write one more statement." : "Te falta una frase.";
  if (missing > 1) return english ? `Write ${missing} more statements.` : `Te faltan ${missing} frases.`;
  if (lie === null || lie < 0 || lie >= SENTENCE_COUNT) return english ? "Mark the lie before you shuffle." : "Marca cuál de las tres es la mentira.";
  const keys = sentences.map(sentence => cleanSentence(sentence).toLocaleLowerCase("es"));
  if (new Set(keys).size < SENTENCE_COUNT) return english ? "Two statements are the same." : "Hay dos frases iguales.";
  return null;
}

export type ShuffledSentences = {
  /** The three sentences in the order the group sees them (A, B, C). */
  sentences: readonly string[];
  /** Position of the invented one in `sentences`. */
  lie: number;
};

/**
 * New order for the three sentences. Deterministic for a given seed (or rng),
 * so it can be tested; the game passes a fresh random seed each turn.
 */
export function shuffleSentences(sentences: readonly string[], lie: number, seed: number | Rng): ShuffledSentences {
  const error = draftError(sentences, lie);
  if (error) throw new RangeError(error);
  const rng = typeof seed === "function" ? seed : createRng(seed);
  const order = shuffle([0, 1, 2], rng);
  return { sentences: order.map(index => cleanSentence(sentences[index])), lie: order.indexOf(lie) };
}

export type TurnResult = { narrator: number; picked: number; lie: number; caught: boolean };

export type Match = {
  players: readonly string[];
  laps: Laps;
  /** Turns already resolved; the narrator of the current turn is turn % players. */
  turn: number;
  /** Points per player (times they fooled the group), same order as players. */
  scores: readonly number[];
  /** Lies the group caught. */
  group: number;
  history: readonly TurnResult[];
};

export function createMatch(players: readonly string[], laps: Laps = 1): Match {
  if (players.length < MIN_PLAYERS) throw new RangeError(`Hacen falta al menos ${MIN_PLAYERS} jugadores.`);
  if (players.length > MAX_PLAYERS) throw new RangeError(`Caben como máximo ${MAX_PLAYERS} jugadores.`);
  if (!LAP_OPTIONS.includes(laps)) throw new RangeError("Una o dos vueltas.");
  return { players: players.slice(), laps, turn: 0, scores: players.map(() => 0), group: 0, history: [] };
}

export function totalTurns(match: Match): number {
  return match.players.length * match.laps;
}
export function isOver(match: Match): boolean {
  return match.turn >= totalTurns(match);
}
export function narratorOf(match: Match): number {
  return match.turn % match.players.length;
}
/** 1-based lap of the current turn, for «Vuelta 2 de 2». */
export function currentLap(match: Match): number {
  return Math.min(match.laps, Math.floor(match.turn / match.players.length) + 1);
}

/** Scores the group's pick: +1 to the group if it caught the lie, +1 to the narrator if not. */
export function resolveTurn(match: Match, picked: number, lie: number): { match: Match; result: TurnResult } {
  if (isOver(match)) throw new RangeError("La partida ya ha terminado.");
  for (const index of [picked, lie]) if (!Number.isInteger(index) || index < 0 || index >= SENTENCE_COUNT) throw new RangeError("Frase fuera de rango.");
  const narrator = narratorOf(match);
  const caught = picked === lie;
  const result: TurnResult = { narrator, picked, lie, caught };
  return {
    result,
    match: {
      ...match,
      turn: match.turn + 1,
      group: match.group + Number(caught),
      scores: caught ? match.scores : match.scores.map((score, index) => index === narrator ? score + 1 : score),
      history: [...match.history, result],
    },
  };
}

/** Turns resolved so far (fewer than totalTurns when the group ends early). */
export function playedTurns(match: Match): number {
  return match.history.length;
}

export const GROUP = "El grupo";
export type Standing = { name: string; points: number; group: boolean };

/** Everyone plus the group, by points; ties keep the list order with the group last. */
export function standings(match: Match): Standing[] {
  return [
    ...match.players.map((name, index) => ({ name, points: match.scores[index], group: false })),
    { name: GROUP, points: match.group, group: true },
  ].map((standing, order) => ({ standing, order }))
    .sort((a, b) => b.standing.points - a.standing.points || a.order - b.order)
    .map(entry => entry.standing);
}

const points = (count: number) => count === 1 ? "1 punto" : `${count} puntos`;
const nameOf = (standing: Standing) => standing.group ? "el grupo" : standing.name;

function joinNames(names: readonly string[]): string {
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} y ${names.at(-1)}`;
}

/** Headline of the final screen: «Gana Ana con 2 puntos», «Gana el grupo con 5 puntos», «Empate a 1 entre…». */
export function winnerTitle(match: Match): string {
  if (playedTurns(match) === 0) return "Partida sin turnos";
  const table = standings(match);
  const top = table[0].points;
  const leaders = table.filter(standing => standing.points === top);
  if (leaders.length === 1) return `Gana ${nameOf(leaders[0])} con ${points(top)}`;
  return `Empate a ${top} entre ${joinNames(leaders.map(nameOf))}`;
}

/** One line under the headline: how many lies the group caught. */
export function matchSummary(match: Match): string {
  const played = playedTurns(match);
  if (played === 0) return "Nadie ha llegado a escribir sus frases.";
  const caught = match.group;
  if (caught === played) return played === 1 ? "El grupo pilló la única mentira." : `El grupo pilló las ${played} mentiras.`;
  if (caught === 0) return played === 1 ? "La única mentira coló." : `Las ${played} mentiras colaron.`;
  return `El grupo pilló ${caught} de ${played} mentiras.`;
}
