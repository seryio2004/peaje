/**
 * Validation for the shared player list (persisted by app/games-shared/player-list.tsx).
 * Pure: no storage access here.
 */
export const PLAYER_NAME_MAX = 20;
export const PLAYER_LIST_MAX = 20;
export const PLAYERS_STORAGE_KEY = "peaje.players.v1";

/** Trims, collapses spaces and cuts to PLAYER_NAME_MAX characters. */
export function cleanPlayerName(name: string): string {
  return Array.from(name.replace(/\s+/g, " ").trim()).slice(0, PLAYER_NAME_MAX).join("");
}
/** Clean names, drop empties and case-insensitive duplicates, keep the first PLAYER_LIST_MAX. */
export function normalizePlayers(names: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of names) {
    const name = cleanPlayerName(raw);
    const key = name.toLocaleLowerCase("es");
    if (!name || seen.has(key)) continue;
    seen.add(key);
    result.push(name);
    if (result.length === PLAYER_LIST_MAX) break;
  }
  return result;
}
export function isPlayerList(value: unknown): value is string[] {
  return Array.isArray(value) && value.length <= PLAYER_LIST_MAX * 2 && value.every(name => typeof name === "string" && name.length <= 200);
}
/** Default names when the group does not want to type: «Jugador 1», «Jugador 2»… */
export function defaultPlayers(count: number): string[] {
  return Array.from({ length: Math.max(0, Math.min(count, PLAYER_LIST_MAX)) }, (_, index) => `Jugador ${index + 1}`);
}
/** Whether a list can start a game that needs between min and max players (max null = no limit). */
export function playerCountError(count: number, min: number, max: number | null, english = false): string | null {
  if (count < min) return english ? `Add at least ${min} players.` : `Hacen falta al menos ${min} jugadores.`;
  if (max !== null && count > max) return english ? `Choose up to ${max} players.` : `Este juego admite como máximo ${max} jugadores.`;
  return null;
}
