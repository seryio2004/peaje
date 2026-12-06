"use client";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import { useEffect, useRef, useState } from "react";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import GameEnd from "../../../games-shared/game-end";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile, type Rng } from "@/lib/games/shared/random";
import { GAME_TONES, TONE_LABELS, type GameTone } from "@/lib/games/types";
import {
  BOMB_PACKS, bombStandings, categoryPool, createBombMatch, DEFAULT_FUSE, drawFuseMs, explode, FUSE_RANGES, isActive, LIFE_OPTIONS,
  ROUND_OPTIONS, tickInterval, type BombCategory, type BombMatch, type PenaltyMode,
} from "@/lib/games/la-bomba/logic";
import { bombExplosion, bombTick, unlockAudio, vibrate } from "../../../games-shared/sound";
import { PackSelector, useContentPack } from "../yo-nunca/pack-selector";
import styles from "./la-bomba.module.css";

type Phase = "setup" | "ready" | "running" | "boom" | "final";
const MODES: { value: string; mode: PenaltyMode; amount: number; label: string }[] = [
  ...LIFE_OPTIONS.map(amount => ({ value: "v" + amount, mode: "vidas" as const, amount, label: amount === 1 ? "Eliminación directa (1 vida)" : `${amount} vidas por persona` })),
  ...ROUND_OPTIONS.map(amount => ({ value: "p" + amount, mode: "puntos" as const, amount, label: `${amount} rondas, gana quien menos explote` })),
];

const countLabel = (value: number, one: string, many: string) => `${value} ${value === 1 ? one : many}`;

function Scores({ match }: { match: BombMatch }) {
  return <ul className="gs-scoreline" aria-label="Marcador">
    {match.players.map((name, index) => <li key={name} data-out={!isActive(match, index)}>
      {name} <strong>{match.mode === "vidas" ? "♥".repeat(match.counts[index]) || "fuera" : match.counts[index]}</strong>
      <span className="sr-only">: {match.mode === "vidas" ? countLabel(match.counts[index], "vida", "vidas") : countLabel(match.counts[index], "explosión", "explosiones")}</span>
    </li>)}
  </ul>;
}

export default function LaBombaGame() {
  const rngRef = useRef<Rng | null>(null);
  const rng = () => (rngRef.current ??= createRng(randomSeed()));
  const { players, setPlayers, ready } = usePlayerList();
  const [pack, setPack, packReady] = useContentPack();
  const [tones, setTones] = useState<GameTone[]>(["tranquilo", "risas"]);
  const [fuseId, setFuseId] = useState(DEFAULT_FUSE.id);
  const [modeValue, setModeValue] = useState(MODES[1].value);
  const [sound, setSound] = useState(true);
  const [phase, setPhase] = useState<Phase>("setup");
  const [match, setMatch] = useState<BombMatch | null>(null);
  const { start: startMetrics } = useMatchMetrics("la-bomba", phase === "final");
  const [pile, setPile] = useState<DrawPile<BombCategory> | null>(null);
  const [category, setCategory] = useState<BombCategory | null>(null);
  const [beat, setBeat] = useState<"a" | "b">("a");
  const [message, setMessage] = useState("");
  const fuseRef = useRef<{ start: number; explodeAt: number; rangeMax: number } | null>(null);
  const soundRef = useRef(sound);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => { soundRef.current = sound; }, [sound]);
  useEffect(() => { stageRef.current?.focus(); }, [phase]);

  const nextCategory = (current: DrawPile<BombCategory> | null) => {
    const result = draw(current ?? createDrawPile(categoryPool(BOMB_PACKS[pack], tones), rng()), rng());
    setPile(result.pile);
    setCategory(result.item);
  };

  const start = () => {
    startMetrics();
    const option = MODES.find(candidate => candidate.value === modeValue) ?? MODES[1];
    setMatch(createBombMatch(players, option.mode, option.amount));
    setMessage("");
    nextCategory(null);
    setPhase("ready");
  };

  // The hidden fuse runs only while the phase is «running»; leaving the phase clears it.
  useEffect(() => {
    if (phase !== "running") return;
    let timeout = 0;
    const step = () => {
      const fuse = fuseRef.current;
      if (!fuse) return;
      const now = performance.now();
      if (now >= fuse.explodeAt) {
        fuseRef.current = null;
        if (soundRef.current) bombExplosion();
        vibrate([400, 100, 400]);
        setPhase("boom");
        return;
      }
      if (soundRef.current) bombTick();
      setBeat(previous => (previous === "a" ? "b" : "a"));
      timeout = window.setTimeout(step, Math.min(tickInterval(now - fuse.start, fuse.rangeMax), fuse.explodeAt - now));
    };
    timeout = window.setTimeout(step, 0);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  const light = () => {
    const range = FUSE_RANGES.find(option => option.id === fuseId) ?? DEFAULT_FUSE;
    if (soundRef.current) unlockAudio();
    const now = performance.now();
    fuseRef.current = { start: now, explodeAt: now + drawFuseMs(range, rng()), rangeMax: range.max * 1000 };
    setPhase("running");
  };

  const cancel = () => {
    fuseRef.current = null;
    setMessage("Ronda anulada: nadie pierde. Volved a encender la mecha cuando queráis.");
    setPhase("ready");
  };

  const blame = (loser: number) => {
    if (!match) return;
    const updated = explode(match, loser);
    setMatch(updated);
    const name = match.players[loser];
    if (updated.mode === "vidas") {
      const left = updated.counts[loser];
      setMessage(left > 0 ? `${name} pierde una vida: le ${left === 1 ? "queda 1" : `quedan ${left}`}.` : `${name} se queda sin vidas y sale de la partida.`);
    } else setMessage(`${name} suma una explosión (${updated.counts[loser]} en total).`);
    if (updated.finished) { setPhase("final"); return; }
    nextCategory(pile);
    setPhase("ready");
  };

  if (phase === "setup") {
    const option = MODES.find(candidate => candidate.value === modeValue);
    return <div className={styles.game}>
      {ready && <PlayerListEditor players={players} onChange={setPlayers} min={3} />}
      <div className="gs-settings">
        <fieldset className="gs-field">
          <legend>Categorías</legend>
          <div className="rec-options">{GAME_TONES.map(tone => <label className="rec-chip" key={tone}>
            <input type="checkbox" checked={tones.includes(tone)} onChange={event => setTones(event.target.checked ? [...tones, tone] : tones.filter(other => other !== tone))} /><span>{TONE_LABELS[tone]}</span>
          </label>)}</div>
        </fieldset>
        <PackSelector value={pack} onChange={setPack} />
        <label className="gs-field"><span className="rec-label">Mecha</span>
          <select className="gs-select" value={fuseId} onChange={event => setFuseId(event.target.value)}>
            {FUSE_RANGES.map(range => <option key={range.id} value={range.id}>{range.label}</option>)}
          </select>
        </label>
        <label className="gs-field"><span className="rec-label">Partida</span>
          <select className="gs-select" value={modeValue} onChange={event => setModeValue(event.target.value)}>
            {MODES.map(mode => <option key={mode.value} value={mode.value}>{mode.label}</option>)}
          </select>
        </label>
      </div>
      <label className="gs-toggle"><input type="checkbox" checked={sound} onChange={event => setSound(event.target.checked)} /> Sonido (tic-tac y explosión)</label>
      <p className="gs-note">{option?.mode === "vidas" ? "Quien explota pierde una vida; con cero, sale. Gana la última persona en pie." : "Cada explosión suma un punto negativo. Tras las rondas, gana quien tenga menos."} El tiempo real de la mecha no se muestra en ningún sitio.</p>
      <button type="button" className="primary-button gs-start" disabled={!ready || !packReady || players.length < 3} onClick={start}>Empezar partida</button>
    </div>;
  }

  if (!match) return null;

  if (phase === "final") {
    const winners = match.winners.map(index => match.players[index]);
    return <div className={styles.game}>
      <div className={`gs-screen ${styles.stage}`} ref={stageRef} tabIndex={-1} aria-live="polite">
        <p className="gs-label">Fin de la partida</p>
        <p className={styles.category}>{winners.length === 1 ? `¡Gana ${winners[0]}!` : `Empate: ${winners.join(", ")}`}</p>
        {message && <p className="gs-note">{message}</p>}
        <ol className={`gs-steps ${styles.standings}`}>{bombStandings(match).map(row => <li key={row.name}>{row.name}: {match.mode === "vidas" ? countLabel(row.count, "vida", "vidas") : countLabel(row.count, "explosión", "explosiones")}</li>)}</ol>
        <div className="gs-button-row">
          <button type="button" className="secondary-button" onClick={() => setPhase("setup")}>Cambiar ajustes</button>
          <button type="button" className="primary-button" onClick={start}>Revancha</button>
        </div>
      </div>
      <GameEnd game="la-bomba" players={match.players.length} tones={tones} />
    </div>;
  }

  const starter = match.players[match.starter];

  if (phase === "boom") return <div className={styles.game}>
    <div className={`gs-screen ${styles.stage}`} data-state="boom" ref={stageRef} tabIndex={-1} role="alert">
      <p className={styles.boomText}>¡BUM!</p>
      <p className="gs-label">La bomba ha explotado</p>
      <p><strong>¿Quién tenía el móvil en la mano?</strong></p>
      <div className={styles.who}>
        {match.players.map((name, index) => isActive(match, index) && <button key={name} type="button" className="secondary-button" onClick={() => blame(index)}>{name}</button>)}
      </div>
    </div>
  </div>;

  if (phase === "running") return <div className={styles.game}>
    <div className={`gs-screen ${styles.stage}`} data-state="running" ref={stageRef} tabIndex={-1} aria-live="polite">
      <p className="gs-label">Categoría</p>
      <p className={styles.category}>{category?.texto}</p>
      <div className={styles.bomb} data-beat={beat} aria-hidden="true">✹</div>
      <p>Di una palabra de la categoría y pasa el móvil a tu izquierda.</p>
      <p className="gs-note">La mecha está encendida. Nadie sabe cuánto le queda.</p>
    </div>
    <button type="button" className="secondary-button" onClick={cancel}>Anular ronda</button>
  </div>;

  return <div className={styles.game}>
    <Scores match={match} />
    <div className={`gs-screen ${styles.stage}`} ref={stageRef} tabIndex={-1} aria-live="polite">
      {message && <p className="gs-note">{message}</p>}
      <p className="gs-label">Ronda {match.round + 1}{match.mode === "puntos" ? ` de ${match.amount}` : ""} · empieza {starter}</p>
      <p className={styles.category}>{category?.texto}</p>
      <p className="gs-pass-hint">Sentaos en corro. {starter} enciende la mecha, dice una palabra y pasa el móvil. Sin repetir palabras de la ronda.</p>
      <div className="gs-button-row">
        <button type="button" className="secondary-button" onClick={() => nextCategory(pile)}>Otra categoría</button>
        <button type="button" className="primary-button" onClick={light}>Encender la mecha</button>
      </div>
    </div>
  </div>;
}
