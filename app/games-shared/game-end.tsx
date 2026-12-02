"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { formatMinutes, formatPlayers, getGame, playHref, type GameTone } from "@/lib/games";
import { nextGames } from "@/lib/games/shared/next-games";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";

/**
 * Block under the result of a finished match: two games for the same group
 * and «Compártelo con el grupo». Everything here is secondary: the game keeps
 * its own primary button («Otra ronda», «Revancha»…) above this block.
 * Clicks are measured with trackEvent, which checks analytics consent itself.
 *
 * @example
 * <div className="gs-button-row">…<button className="primary-button">Revancha</button></div>
 * <GameEnd game="la-bomba" players={match.players.length} />
 */
export default function GameEnd({ game, players, tones, share = true }: {
  /** Slug of the game that just ended. */
  game: string;
  /** People in the match, when the game knows it. */
  players?: number | null;
  /** Tone(s) chosen for the match, when the game has them. */
  tones?: GameTone | readonly GameTone[] | null;
  /** False when the page already has its own share button (El Peaje). */
  share?: boolean;
}) {
  const id = useId();
  // 14 games through a pure function: cheap enough to run on every render.
  const picks = nextGames({ current: game, players, tones });
  return <section className="gs-end" aria-labelledby={id}>
    <h3 className="gs-label" id={id}>Siguiente juego</h3>
    <ul className="gs-end-games">
      {picks.map(pick => <li key={pick.slug}>
        <Link prefetch={false} className="gs-end-game" href={playHref(pick)} data-tone={pick.tones[0]}
          onClick={() => { trackEvent("game_next_click", { game_slug: game, target_slug: pick.slug }); }}>
          <span className="gs-end-symbol" aria-hidden="true">{pick.symbol}</span>
          <span className="gs-end-name">{pick.name}</span>
          <span className="gs-end-facts">{formatPlayers(pick)} · {formatMinutes(pick)}</span>
        </Link>
      </li>)}
    </ul>
    {share && <ShareWithGroup game={game} />}
  </section>;
}

/** Web Share API with the game link; copies the link where sharing is not available. */
function ShareWithGroup({ game }: { game: string }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function share() {
    if (busy) return;
    const meta = getGame(game);
    const url = siteConfig.siteUrl + playHref(meta).replace(/\/?$/, "/");
    setBusy(true);
    setStatus("");
    try {
      if (navigator.share) {
        await navigator.share({ title: meta.name, url });
        trackEvent("game_share", { game_slug: game, method: "native", result: "shared" });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        trackEvent("game_share", { game_slug: game, method: "clipboard", result: "copied" });
        setStatus("Enlace copiado. Pégalo en el chat del grupo.");
      } else {
        setStatus("Copia la dirección desde la barra del navegador.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setStatus("No se ha podido compartir. Inténtalo de nuevo.");
    } finally {
      setBusy(false);
    }
  }
  return <div className="gs-end-share">
    <button type="button" className="secondary-button gs-small" onClick={share} disabled={busy}>Compártelo con el grupo</button>
    <p className="gs-note" role="status">{status}</p>
  </div>;
}
