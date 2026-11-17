/**
 * En la onda: pure game logic (no React, no browser APIs).
 *
 * The dial goes from 0 (left end of the scale) to 100 (right end). A secret
 * target is drawn with a seeded RNG; the group places the needle and scores by
 * distance: 4 (bullseye), 3, 2 or 0. In team mode the rival team can guess
 * whether the target is left or right of the needle for 1 point.
 */
import type { GameTone } from "../types";
import { randomInt, type Rng } from "../shared/random";

export const DIAL_MIN = 0;
export const DIAL_MAX = 100;
/** Targets never sit on the very edge, so every zone is at least partly visible. */
export const TARGET_MIN = 6;
export const TARGET_MAX = 94;
/** Scoring bands by distance between needle and target (inclusive), best first. */
export const SCORE_BANDS = [
  { points: 4, within: 3 },
  { points: 3, within: 9 },
  { points: 2, within: 15 },
] as const;
export const MAX_POINTS = 4;
export const RIVAL_POINTS = 1;
export const COOP_ROUND_OPTIONS = [5, 8, 10] as const;
export const TEAM_GOAL_OPTIONS = [10, 15, 20] as const;
/** Teams need two people each: one gives the clue, at least one guesses. */
export const TEAM_MIN_PLAYERS = 4;

export type Scale = { readonly tono: GameTone; readonly izquierda: string; readonly derecha: string };
export type Side = "izquierda" | "derecha";
export type OndaMode = "cooperativo" | "equipos";

export function clampDial(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(DIAL_MAX, Math.max(DIAL_MIN, Math.round(value)));
}
export function drawTarget(rng: Rng): number {
  return randomInt(TARGET_MIN, TARGET_MAX, rng);
}
export function scoreGuess(target: number, needle: number): number {
  const distance = Math.abs(clampDial(target) - clampDial(needle));
  for (const band of SCORE_BANDS) if (distance <= band.within) return band.points;
  return 0;
}
/** Where the target is, seen from the needle. Null when the needle is exactly on it. */
export function targetSide(target: number, needle: number): Side | null {
  if (target === needle) return null;
  return target < needle ? "izquierda" : "derecha";
}
export function rivalGuessCorrect(target: number, needle: number, guess: Side): boolean {
  return targetSide(target, needle) === guess;
}
/** Scales of the chosen tones; every scale when none is chosen. */
export function scalePool<T extends Scale>(scales: readonly T[], tones: readonly GameTone[]): T[] {
  const pool = scales.filter(scale => tones.includes(scale.tono));
  return pool.length ? pool : scales.slice();
}
/** Short words for screen readers and the reveal text. */
export function describePosition(value: number, scale: Pick<Scale, "izquierda" | "derecha">): string {
  const v = clampDial(value);
  if (v <= 10) return `del todo en «${scale.izquierda}»`;
  if (v < 40) return `más cerca de «${scale.izquierda}»`;
  if (v <= 60) return "en el centro";
  if (v < 90) return `más cerca de «${scale.derecha}»`;
  return `del todo en «${scale.derecha}»`;
}

/** Players alternate into two teams in list order: 1st, 3rd, 5th… vs 2nd, 4th… */
export function splitTeams(players: readonly string[]): [string[], string[]] {
  return [players.filter((_, index) => index % 2 === 0), players.filter((_, index) => index % 2 === 1)];
}

export type OndaSettings = {
  mode: OndaMode;
  players: readonly string[];
  /** Cooperative: number of turns. */
  rounds: number;
  /** Teams: points needed to win. */
  goal: number;
  /** Teams: the rival guesses left/right after each turn. */
  rivalGuess: boolean;
};
export type TurnResult = {
  giver: string;
  team: 0 | 1 | null;
  scale: Pick<Scale, "izquierda" | "derecha">;
  target: number;
  needle: number;
  points: number;
  /** Teams only: whether the rival guessed, and if it was right. */
  rival: { guess: Side; correct: boolean } | null;
};
export type OndaMatch = {
  settings: OndaSettings;
  teams: [string[], string[]] | null;
  /** Cooperative: [total, 0]. Teams: [team A, team B]. */
  scores: [number, number];
  turnsPlayed: number;
  history: readonly TurnResult[];
};

export function settingsError(settings: OndaSettings): string | null {
  if (settings.players.length < 2) return "Hacen falta al menos 2 jugadores.";
  if (settings.mode === "equipos" && settings.players.length < TEAM_MIN_PLAYERS) return `Por equipos hacen falta al menos ${TEAM_MIN_PLAYERS} jugadores.`;
  if (settings.mode === "cooperativo" && !(settings.rounds >= 1)) return "Elige cuántas rondas.";
  if (settings.mode === "equipos" && !(settings.goal >= 1)) return "Elige a cuántos puntos se juega.";
  return null;
}
export function createOndaMatch(settings: OndaSettings): OndaMatch {
  const error = settingsError(settings);
  if (error) throw new RangeError(error);
  const players = settings.players.slice();
  return {
    settings: { ...settings, players },
    teams: settings.mode === "equipos" ? splitTeams(players) : null,
    scores: [0, 0],
    turnsPlayed: 0,
    history: [],
  };
}
/** Who gives the clue on the current turn, and for which team. */
export function currentGiver(match: OndaMatch): { name: string; team: 0 | 1 | null } {
  const turn = match.turnsPlayed;
  if (!match.teams) {
    const players = match.settings.players;
    return { name: players[turn % players.length], team: null };
  }
  const team = (turn % 2) as 0 | 1;
  const members = match.teams[team];
  return { name: members[Math.floor(turn / 2) % members.length], team };
}
export function rivalTeam(team: 0 | 1): 0 | 1 {
  return team === 0 ? 1 : 0;
}
/** Applies a finished turn. Returns the new match and the turn result. */
export function playTurn(match: OndaMatch, turn: { scale: Pick<Scale, "izquierda" | "derecha">; target: number; needle: number; rivalGuess?: Side | null }): { match: OndaMatch; result: TurnResult } {
  if (isOver(match)) throw new RangeError("The match is over");
  const { name, team } = currentGiver(match);
  const target = clampDial(turn.target), needle = clampDial(turn.needle);
  const points = scoreGuess(target, needle);
  const useRival = team !== null && match.settings.rivalGuess && turn.rivalGuess;
  const rival = useRival ? { guess: turn.rivalGuess as Side, correct: rivalGuessCorrect(target, needle, turn.rivalGuess as Side) } : null;
  const scores: [number, number] = [...match.scores];
  if (team === null) scores[0] += points;
  else {
    scores[team] += points;
    if (rival?.correct) scores[rivalTeam(team)] += RIVAL_POINTS;
  }
  const result: TurnResult = { giver: name, team, scale: { izquierda: turn.scale.izquierda, derecha: turn.scale.derecha }, target, needle, points, rival };
  return { match: { ...match, scores, turnsPlayed: match.turnsPlayed + 1, history: [...match.history, result] }, result };
}
/**
 * Cooperative: over after the chosen rounds. Teams: checked only when both
 * teams have had the same number of turns; over when someone reached the goal
 * and the scores differ (a tie at the goal plays another pair of turns).
 */
export function isOver(match: OndaMatch): boolean {
  if (!match.teams) return match.turnsPlayed >= match.settings.rounds;
  if (match.turnsPlayed === 0 || match.turnsPlayed % 2 !== 0) return false;
  const [a, b] = match.scores;
  return Math.max(a, b) >= match.settings.goal && a !== b;
}
/** Winning team index once the match is over (teams mode), otherwise null. */
export function winningTeam(match: OndaMatch): 0 | 1 | null {
  if (!match.teams || !isOver(match)) return null;
  return match.scores[0] > match.scores[1] ? 0 : 1;
}
export function maxCoopScore(rounds: number): number {
  return rounds * MAX_POINTS;
}
export function pointsLabel(points: number): string {
  return points === 1 ? "1 punto" : `${points} puntos`;
}
/** Short verdict for a score, shown and announced at the reveal. */
export function verdict(points: number): string {
  if (points === 4) return "¡Diana! Estáis en la misma onda.";
  if (points === 3) return "Muy cerca: casi en la misma onda.";
  if (points === 2) return "Rozándolo.";
  return "Ni de lejos: otra onda distinta.";
}

/* ---------- Dial geometry (pure, shared by the SVG and the tests) ---------- */
export const DIAL_CX = 100;
export const DIAL_CY = 100;
export const DIAL_R = 90;
/** Point on the semicircle for a dial value: 0 → left, 50 → top, 100 → right. */
export function dialPoint(value: number, radius = DIAL_R): { x: number; y: number } {
  const angle = Math.PI * (1 - clampDial(value) / DIAL_MAX);
  return { x: round(DIAL_CX + radius * Math.cos(angle)), y: round(DIAL_CY - radius * Math.sin(angle)) };
}
/** Rotation (CSS degrees, clockwise) of a needle drawn pointing right (value 100). */
export function needleRotation(value: number): number {
  return (180 * clampDial(value)) / DIAL_MAX - 180;
}
/** SVG path of a wedge between two dial values, clipped to the dial. Null if empty. */
export function wedgePath(from: number, to: number, radius = DIAL_R): string | null {
  const a = clampDial(Math.min(from, to)), b = clampDial(Math.max(from, to));
  if (b <= a) return null;
  const start = dialPoint(a, radius), end = dialPoint(b, radius);
  return `M${DIAL_CX} ${DIAL_CY}L${start.x} ${start.y}A${radius} ${radius} 0 0 1 ${end.x} ${end.y}Z`;
}
/** The three scoring zones around a target, widest first (paint order). */
export function scoringZones(target: number): { points: number; path: string | null }[] {
  return [...SCORE_BANDS].reverse().map(band => ({ points: band.points, path: wedgePath(target - band.within - 0.5, target + band.within + 0.5) }));
}
const round = (value: number) => Math.round(value * 100) / 100;
