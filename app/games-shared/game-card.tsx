import Link from "next/link";
import { formatMinutes, formatPlayers, gamePath, playHref, TONE_LABELS, type GameMeta } from "@/lib/games";

import { englishTones } from "@/lib/translations/catalog-en/ui";

/** Text for the status badge. */
export function statusLabel(game: GameMeta): string {
  return game.status === "playable" ? "Se juega aquí" : "Reglas y guía";
}
/** Label of the main action for a game. */
export function playLabel(game: GameMeta): string {
  return game.status === "playable" ? "Jugar" : "Ver cómo se juega";
}

/** Players, minutes and tones as small chips. Works in server and client components. */
export function GameFacts({ game, className = "gs-facts", locale = "es" }: { game: GameMeta; className?: string; locale?: "es" | "en" }) {
  const en = locale === "en";
  return <ul className={className} aria-label={(en ? "About " : "Datos de ") + game.name}>
    <li>{formatPlayers(game, locale)}</li>
    <li>{formatMinutes(game)}</li>
    <li>{game.tones.map(tone => (en ? englishTones : TONE_LABELS)[tone]).join(" · ")}</li>
    {game.needsAcquaintance && <li>{en ? "Best with friends" : "Mejor si os conocéis"}</li>}
  </ul>;
}

/**
 * Catalog card linking to the game page (the whole card is clickable).
 * Usable from server and client components: it has no hooks or browser APIs.
 */
export default function GameCard({ game, headingLevel = 3, locale = "es" }: { game: GameMeta; headingLevel?: 2 | 3; locale?: "es" | "en" }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return <article className="gs-card" data-slug={game.slug} data-tone={game.tones[0]}>
    {/* Every game is playable now: the badge only marks the exceptions (UI-05) */}
    <div className="gs-card-top">{game.status !== "playable" && <span className="gs-status" data-status={game.status}>{statusLabel(game)}</span>}<span className="gs-card-symbol" aria-hidden="true">{game.symbol}</span></div>
    <Heading><Link prefetch={false} className="gs-card-link" href={locale === "en" ? playHref(game) : gamePath(game.slug)}>{game.name}</Link></Heading>
    <p>{game.summary}</p>
    <GameFacts game={game} locale={locale} />
  </article>;
}
