/**
 * The game catalog. Routes, sitemap, navigation, home and /juegos/ derive
 * from GAMES. Order matters: it is the default display order and the stable
 * tie-break of the recommender.
 *
 * Phase 2 agents never edit this file: each game edits only its own
 * `lib/games/<slug>/meta.ts` (already imported here).
 */
import type { GameMeta } from "./types";
import { meta as elPeaje } from "./el-peaje/meta";
import { meta as elImpostor } from "./el-impostor/meta";
import { meta as yoNunca } from "./yo-nunca/meta";
import { meta as quienEsMasProbable } from "./quien-es-mas-probable/meta";
import { meta as quePrefieres } from "./que-prefieres/meta";
import { meta as verdadOReto } from "./verdad-o-reto/meta";
import { meta as palabrasProhibidas } from "./palabras-prohibidas/meta";
import { meta as laBomba } from "./la-bomba/meta";
import { meta as mayorOMenor } from "./mayor-o-menor/meta";
import { meta as tresEnCinco } from "./tres-en-cinco/meta";
import { meta as enLaFrente } from "./en-la-frente/meta";
import { meta as enLaOnda } from "./en-la-onda/meta";
import { meta as paranoia } from "./paranoia/meta";
import { meta as dimeloSinDecirmelo } from "./dimelo-sin-decirmelo/meta";
import { meta as amigoInvisible } from "./amigo-invisible/meta";

export type { GameMeta, GameContent, GameTone, GameDuration, GameStatus, GameContentPage } from "./types";
export { GAME_TONES, GAME_DURATIONS, TONE_LABELS, DURATION_LABELS } from "./types";

export const GAMES: readonly GameMeta[] = [
  elPeaje, elImpostor, yoNunca, quienEsMasProbable, quePrefieres, verdadOReto, palabrasProhibidas, laBomba, mayorOMenor,
  tresEnCinco, enLaFrente, enLaOnda, paranoia, dimeloSinDecirmelo, amigoInvisible,
];

export function getGame(slug: string): GameMeta {
  const game = GAMES.find(candidate => candidate.slug === slug);
  if (!game) throw new Error("Unknown game: " + slug);
  return game;
}
/** Canonical page of a game, without trailing slash (Link adds it). */
export function gamePath(slug: string): `/juegos/${string}` {
  return `/juegos/${slug}`;
}
export function contentPagePath(slug: string, page: string): `/juegos/${string}` {
  return `/juegos/${slug}/${page}`;
}
/** Where «Jugar» points: an external play route (El Peaje → /jugar) or the game page. */
export function playHref(game: GameMeta): string {
  return game.playPath ?? gamePath(game.slug);
}
export function formatPlayers(game: GameMeta): string {
  const { min, max } = game.players;
  if (max === null) return `${min}–12+ jugadores`;
  if (min === max) return `${min} ${min === 1 ? "jugador" : "jugadores"}`;
  return `${min}–${max} jugadores`;
}
export function formatMinutes(game: GameMeta): string {
  return `${game.minutes[0]}–${game.minutes[1]} min`;
}
/** Hand-picked related games first, then catalog games sharing the most tones. Never includes itself. */
export function relatedGames(game: GameMeta, count = 3): GameMeta[] {
  const picked = (game.related ?? []).map(slug => GAMES.find(candidate => candidate.slug === slug)).filter((candidate): candidate is GameMeta => !!candidate && candidate.slug !== game.slug);
  const rest = GAMES.filter(candidate => candidate.slug !== game.slug && !picked.includes(candidate))
    .map((candidate, index) => ({ candidate, index, shared: candidate.tones.filter(tone => game.tones.includes(tone)).length }))
    .sort((a, b) => b.shared - a.shared || a.index - b.index)
    .map(entry => entry.candidate);
  return [...picked, ...rest].slice(0, count);
}
