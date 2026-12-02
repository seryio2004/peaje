"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { DURATION_LABELS, GAME_DURATIONS, GAME_TONES, TONE_LABELS, playHref } from "@/lib/games";
import { criteriaFromSearch, criteriaToSearch, DEFAULT_CRITERIA, MAX_PLAYERS, MIN_PLAYERS, recommend, type RecommendCriteria } from "@/lib/recommender";
import { GameFacts, playLabel } from "./games-shared/game-card";

const TIME_HINTS = { rapido: "menos de 10 min", normal: "10–30 min", largo: "30 min o más" } as const;
const PLAYER_OPTIONS = Array.from({ length: MAX_PLAYERS - MIN_PLAYERS + 1 }, (_, index) => MIN_PLAYERS + index);

function Choice<T extends string>({ name, legend, value, options, onChange }: {
  name: string; legend: string; value: T | null; options: { value: T | null; label: string; hint?: string }[]; onChange: (value: T | null) => void;
}) {
  return <fieldset className="rec-group">
    <legend>{legend}</legend>
    <div className="rec-options">
      {options.map(option => <label className="rec-chip" key={option.value ?? "any"} title={option.hint} data-value={option.value ?? "any"}>
        <input type="radio" name={name} checked={value === option.value} onChange={() => onChange(option.value)} />
        <span>{option.label}</span>
      </label>)}
    </div>
  </fieldset>;
}

/**
 * Home recommender. The prerendered HTML shows the default recommendations;
 * after hydration it reads `?j=&tono=&tiempo=&conocen=` and keeps the URL in
 * sync with replaceState (static site: no server reads the query).
 */
export default function HomeRecommender() {
  const [criteria, setCriteria] = useState<RecommendCriteria>(DEFAULT_CRITERIA);
  const playersId = useId();
  useEffect(() => {
    if (!window.location.search) return;
    // Sync once from the URL after hydration; the server cannot know the query.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCriteria(criteriaFromSearch(window.location.search));
  }, []);
  const update = (patch: Partial<RecommendCriteria>) => {
    const next = { ...criteria, ...patch };
    setCriteria(next);
    try { window.history.replaceState(window.history.state, "", window.location.pathname + criteriaToSearch(next)); } catch { /* URL sync is optional. */ }
  };
  const results = useMemo(() => recommend(criteria), [criteria]);
  const top = results.slice(0, 3);
  const anyExact = top.some(entry => entry.exact);

  return <section className="rec-panel" aria-labelledby="rec-title">
    <h2 id="rec-title">¿A qué jugamos?</h2>
    <p>Dinos cuántos sois y el ambiente que buscáis. Os proponemos tres juegos y por qué encajan.</p>
    <div className="rec-controls">
      <div className="rec-group">
        <label className="rec-label" htmlFor={playersId}>Jugadores</label>
        <div className="rec-players">
          <button type="button" aria-label="Uno menos" disabled={criteria.players <= MIN_PLAYERS} onClick={() => update({ players: criteria.players - 1 })}>−</button>
          <select id={playersId} value={criteria.players} onChange={event => update({ players: Number(event.target.value) })}>
            {PLAYER_OPTIONS.map(count => <option key={count} value={count}>{count === MAX_PLAYERS ? "12+" : count}</option>)}
          </select>
          <button type="button" aria-label="Uno más" disabled={criteria.players >= MAX_PLAYERS} onClick={() => update({ players: criteria.players + 1 })}>+</button>
        </div>
      </div>
      <Choice name="tono" legend="Ambiente" value={criteria.tone ?? null} onChange={tone => update({ tone })}
        options={[{ value: null, label: "Da igual" }, ...GAME_TONES.map(tone => ({ value: tone, label: TONE_LABELS[tone] }))]} />
      <Choice name="tiempo" legend="Tiempo" value={criteria.time ?? null} onChange={time => update({ time })}
        options={[{ value: null, label: "Da igual" }, ...GAME_DURATIONS.map(time => ({ value: time, label: DURATION_LABELS[time], hint: TIME_HINTS[time] }))]} />
      <Choice name="conocen" legend="¿Os conocéis?" value={criteria.seConocen === true ? "si" : criteria.seConocen === false ? "no" : null}
        onChange={value => update({ seConocen: value === "si" ? true : value === "no" ? false : null })}
        options={[{ value: null, label: "Da igual" }, { value: "si" as const, label: "Sí" }, { value: "no" as const, label: "No mucho" }]} />
    </div>
    <div aria-live="polite">
      {!anyExact && <p className="rec-note">Ningún juego encaja en todo; estas son las alternativas más cercanas.</p>}
      <ol className="rec-results">
        {top.map((entry, index) => <li className="rec-result" key={entry.game.slug} data-exact={entry.exact}>
          <span className="rec-rank">{index + 1}.ª opción {entry.exact ? "" : "· alternativa"}</span>
          <h3>{entry.game.name}</h3>
          <p className="rec-reason">{entry.reason}</p>
          <GameFacts game={entry.game} />
          <div className="gs-card-actions">
            <Link prefetch={false} className="primary-button" href={playHref(entry.game)}>{entry.game.status === "playable" ? "Jugar" : playLabel(entry.game)}</Link>
          </div>
        </li>)}
      </ol>
    </div>
  </section>;
}
