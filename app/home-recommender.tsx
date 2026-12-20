"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { DURATION_LABELS, GAME_DURATIONS, GAME_TONES, TONE_LABELS, GAMES, startHref, type GameMeta } from "@/lib/games";
import { criteriaFromSearch, criteriaToSearch, DEFAULT_CRITERIA, MAX_PLAYERS, MIN_PLAYERS, recommend, type RecommendCriteria } from "@/lib/recommender";
import GameArt from "./games-shared/game-art";
import { GameFacts, playLabel } from "./games-shared/game-card";
import { englishDurations, englishMismatch, englishRecommendation, englishTimeHints, englishTones } from "@/lib/translations/catalog-en/ui";

const spanishRecommendation = {
  title: "¿A qué jugamos?",
  intro: "Dinos cuántos sois y el ambiente que buscáis. Os proponemos tres juegos y por qué encajan.",
  players: "Jugadores", fewer: "Uno menos", more: "Uno más", mood: "Ambiente", time: "Tiempo",
  know: "¿Os conocéis?", any: "Da igual", yes: "Sí", no: "No mucho",
  alternatives: "Ningún juego encaja en todo; estas son las alternativas más cercanas.",
  play: "Jugar",
};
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
export default function HomeRecommender({ games = GAMES, locale = "es" }: { games?: readonly GameMeta[]; locale?: "es" | "en" }) {
  const en = locale === "en";
  const copy = en ? englishRecommendation : spanishRecommendation;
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
  const results = useMemo(() => recommend(criteria, games), [criteria, games]);
  const top = results.slice(0, 3);
  const anyExact = top.some(entry => entry.exact);

  return <section className="rec-panel" aria-labelledby="rec-title">
    <div className="rec-ask">
      <h2 id="rec-title">{copy.title}</h2>
      <p>{copy.intro}</p>
      <div className="rec-controls">
        <div className="rec-group">
          <label className="rec-label" htmlFor={playersId}>{copy.players}</label>
          <div className="rec-players">
            <button type="button" aria-label={copy.fewer} disabled={criteria.players <= MIN_PLAYERS} onClick={() => update({ players: criteria.players - 1 })}>−</button>
            <select id={playersId} value={criteria.players} onChange={event => update({ players: Number(event.target.value) })}>
              {PLAYER_OPTIONS.map(count => <option key={count} value={count}>{count === MAX_PLAYERS ? "12+" : count}</option>)}
            </select>
            <button type="button" aria-label={copy.more} disabled={criteria.players >= MAX_PLAYERS} onClick={() => update({ players: criteria.players + 1 })}>+</button>
          </div>
        </div>
        <Choice name="tono" legend={copy.mood} value={criteria.tone ?? null} onChange={tone => update({ tone })}
          options={[{ value: null, label: copy.any }, ...GAME_TONES.map(tone => ({ value: tone, label: (en ? englishTones : TONE_LABELS)[tone] }))]} />
        <Choice name="tiempo" legend={copy.time} value={criteria.time ?? null} onChange={time => update({ time })}
          options={[{ value: null, label: copy.any }, ...GAME_DURATIONS.map(time => ({ value: time, label: (en ? englishDurations : DURATION_LABELS)[time], hint: (en ? englishTimeHints : TIME_HINTS)[time] }))]} />
        <Choice name="conocen" legend={copy.know} value={criteria.seConocen === true ? "si" : criteria.seConocen === false ? "no" : null}
          onChange={value => update({ seConocen: value === "si" ? true : value === "no" ? false : null })}
          options={[{ value: null, label: copy.any }, { value: "si" as const, label: copy.yes }, { value: "no" as const, label: copy.no }]} />
      </div>
    </div>
    <div className="rec-answer" aria-live="polite">
      {!anyExact && <p className="rec-note">{copy.alternatives}</p>}
      <ol className="rec-results">
        {top.map((entry, index) => <li className="rec-result" key={entry.game.slug} data-exact={entry.exact}>
          <GameArt slug={entry.game.art ?? entry.game.slug} eager={index === 0} />
          <div className="rec-result-text">
            <h3>{entry.game.name}</h3>
            <p className="rec-reason">{en ? (entry.exact ? "Fits your choices." : entry.mismatches.map(key => englishMismatch[key]).join(" ")) : entry.reason}</p>
            <GameFacts game={entry.game} locale={locale} />
          </div>
          <Link prefetch={false} className="primary-button" href={startHref(entry.game)} aria-label={`${entry.game.status === "playable" ? copy.play : playLabel(entry.game)}: ${entry.game.name}`}>{entry.game.status === "playable" ? copy.play : playLabel(entry.game)}</Link>
        </li>)}
      </ol>
    </div>
  </section>;
}
