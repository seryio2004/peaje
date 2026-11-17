"use client";
import { useId, useState } from "react";
import { GAMES, GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games";
import { fitsPlayers, MAX_PLAYERS } from "@/lib/recommender";
import GameCard from "./games-shared/game-card";

/** /juegos/ filters. Prerendered with every game visible; filtering is client-side only. */
export default function GameFilter() {
  const [players, setPlayers] = useState<number | null>(null);
  const [tone, setTone] = useState<GameTone | null>(null);
  const id = useId();
  const visible = GAMES.filter(game => (players === null || fitsPlayers(game, players)) && (tone === null || game.tones.includes(tone)));
  return <>
    <div className="rec-panel rec-controls" role="group" aria-label="Filtrar juegos">
      <div className="rec-group">
        <label className="rec-label" htmlFor={id}>Jugadores</label>
        <div className="rec-players">
          <select id={id} value={players ?? ""} onChange={event => setPlayers(event.target.value ? Number(event.target.value) : null)}>
            <option value="">Cualquiera</option>
            {Array.from({ length: MAX_PLAYERS }, (_, index) => index + 1).map(count => <option key={count} value={count}>{count === MAX_PLAYERS ? "12+" : count}</option>)}
          </select>
        </div>
      </div>
      <fieldset className="rec-group">
        <legend>Ambiente</legend>
        <div className="rec-options">
          {[null, ...GAME_TONES].map(option => <label className="rec-chip" key={option ?? "any"}>
            <input type="radio" name="filtro-tono" checked={tone === option} onChange={() => setTone(option)} />
            <span>{option ? TONE_LABELS[option] : "Todos"}</span>
          </label>)}
        </div>
      </fieldset>
    </div>
    <p className="rec-note" role="status">{visible.length === GAMES.length ? `${GAMES.length} juegos` : `${visible.length} de ${GAMES.length} juegos`}</p>
    {visible.length > 0
      ? <div className="gs-grid">{visible.map(game => <GameCard game={game} key={game.slug} headingLevel={2} />)}</div>
      : <p>No hay juegos con esos filtros. Prueba con otro número de jugadores o con «Todos».</p>}
  </>;
}
