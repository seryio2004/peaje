/**
 * Dímelo sin decírmelo: pure logic for two teams, rotating actors, timed
 * turns and scoring. One turn = one team against the clock: «acertada» +1,
 * «pasar» 0 (limited per turn). A round ends when both teams have played; the
 * match ends after the chosen number of rounds.
 */
import type { GameTone } from "../types";
import { shuffle, type Rng } from "../shared/random";
import { normalizePlayers, playerCountError } from "../shared/players";

export type DimeloWord = { readonly tono: GameTone; readonly texto: string };
export type Restriction = { readonly id: string; readonly nombre: string; readonly instruccion: string; readonly voz: boolean };

export const MIN_PLAYERS = 4;
export const TEAM_NAMES = ["Equipo A", "Equipo B"] as const;
export const TURN_SECONDS = [45, 60, 90] as const;
export const ROUND_OPTIONS = [2, 3, 4, 5, 6] as const;
/** `null` = unlimited passes. */
export const PASS_OPTIONS = [1, 2, 3, null] as const;
/** «palabra»: every word brings its own restriction. «turno»: one restriction for the whole turn. */
export type RestrictionMode = "palabra" | "turno";
export const RESTRICTION_MODE_LABELS: Record<RestrictionMode, string> = {
  palabra: "Una nueva con cada palabra",
  turno: "La misma todo el turno",
};

export type Settings = {
  tones: readonly GameTone[];
  seconds: number;
  rounds: number;
  passes: number | null;
  restrictionMode: RestrictionMode;
};
export const DEFAULT_SETTINGS: Settings = { tones: ["tranquilo", "risas"], seconds: 60, rounds: 3, passes: 3, restrictionMode: "palabra" };

export type Answer = "acertada" | "pasar";
export type LogEntry = { readonly palabra: string; readonly restriccion: string; readonly answer: Answer };
export type TurnStats = { correct: number; passes: number; log: readonly LogEntry[] };
export const EMPTY_TURN: TurnStats = { correct: 0, passes: 0, log: [] };

export type Match = {
  /** Two teams of player names, in acting order. */
  teams: readonly (readonly string[])[];
  scores: readonly number[];
  settings: Settings;
  /** 0-based round; a round ends when both teams have played one turn. */
  round: number;
  /** Team that plays next (0 or 1). */
  team: number;
  /** Next actor inside each team. */
  actors: readonly number[];
  finished: boolean;
  winners: readonly number[];
};

/** Words of the chosen tones; every word if no tone is chosen. */
export function wordPool<T extends { readonly tono: GameTone }>(words: readonly T[], tones: readonly GameTone[]): T[] {
  const filtered = words.filter(word => tones.includes(word.tono));
  return filtered.length ? filtered : words.slice();
}

/** Alternate split in list order: 1st, 3rd, 5th… to A; 2nd, 4th… to B. Sit like that so teams alternate around the room. */
export function splitTeams(players: readonly string[]): [string[], string[]] {
  const clean = normalizePlayers(players);
  return [clean.filter((_, index) => index % 2 === 0), clean.filter((_, index) => index % 2 === 1)];
}

/** Random teams: shuffles the list, then splits it alternately. Returns the new list order. */
export function shuffleForTeams(players: readonly string[], rng: Rng): string[] {
  return shuffle(normalizePlayers(players), rng);
}

export function playersError(players: readonly string[]): string | null {
  return playerCountError(normalizePlayers(players).length, MIN_PLAYERS, null);
}

export function createMatch(players: readonly string[], settings: Settings): Match {
  const error = playersError(players);
  if (error) throw new RangeError(error);
  return { teams: splitTeams(players), scores: [0, 0], settings, round: 0, team: 0, actors: [0, 0], finished: false, winners: [] };
}

export function currentActor(match: Match): string {
  const team = match.teams[match.team];
  return team[match.actors[match.team] % team.length];
}

export function canPass(stats: TurnStats, settings: Settings): boolean {
  return settings.passes === null || stats.passes < settings.passes;
}

/** Records an answer. A pass beyond the limit is ignored (returns the same object). */
export function answer(stats: TurnStats, word: DimeloWord, restriction: Restriction, kind: Answer, settings: Settings): TurnStats {
  if (kind === "pasar" && !canPass(stats, settings)) return stats;
  return {
    correct: stats.correct + (kind === "acertada" ? 1 : 0),
    passes: stats.passes + (kind === "pasar" ? 1 : 0),
    log: [...stats.log, { palabra: word.texto, restriccion: restriction.nombre, answer: kind }],
  };
}

function leaders(scores: readonly number[]): number[] {
  const best = Math.max(...scores);
  return scores.flatMap((score, index) => score === best ? [index] : []);
}

/**
 * Adds the turn to the team's score, rotates that team's actor and gives the
 * turn to the other team. After the last round the match ends; a tie is a
 * tie (the group can add a round with `addRound`).
 */
export function finishTurn(match: Match, stats: TurnStats): Match {
  if (match.finished) return match;
  const scores = match.scores.map((score, index) => index === match.team ? score + stats.correct : score);
  const actors = match.actors.map((actor, index) => index === match.team ? (actor + 1) % match.teams[index].length : actor);
  const roundComplete = match.team === match.teams.length - 1;
  const round = roundComplete ? match.round + 1 : match.round;
  const team = roundComplete ? 0 : match.team + 1;
  const finished = roundComplete && round >= match.settings.rounds;
  return { ...match, scores, actors, round, team, finished, winners: finished ? leaders(scores) : [] };
}

/** One more round after the end (for ties, or because nobody wants to stop). */
export function addRound(match: Match): Match {
  return { ...match, finished: false, winners: [], settings: { ...match.settings, rounds: Math.max(match.settings.rounds, match.round) + 1 } };
}

/** Ends the match now: the leaders win, ties allowed. */
export function stopMatch(match: Match): Match {
  return match.finished ? match : { ...match, finished: true, winners: leaders(match.scores) };
}

export function teamLabel(index: number): string {
  return TEAM_NAMES[index] ?? `Equipo ${index + 1}`;
}

export function passesLabel(passes: number | null): string {
  return passes === null ? "Sin límite" : String(passes);
}
