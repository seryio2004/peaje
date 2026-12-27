"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useMatchMetrics } from "@/app/games-shared/use-match-metrics";
import GameEnd from "../../../games-shared/game-end";
import PassDevice from "../../../games-shared/pass-device";
import { PlayerListEditor, usePlayerList } from "../../../games-shared/player-list";
import { POSES, PREMIOS, type Prize } from "@/lib/games/concurso-de-disfraces/data/concurso";
import {
  castVote, DEFAULT_PRIZES, emptyBallot, grandPrize, isValidBallot, joinNames, MAX_PLAYERS, MAX_PRIZES, MIN_PLAYERS, missingVotes,
  prizeResult, votesLabel, type Ballot,
} from "@/lib/games/concurso-de-disfraces/logic";
import { meta } from "@/lib/games/concurso-de-disfraces/meta";
import { playerCountError } from "@/lib/games/shared/players";
import { createRng, randomSeed, shuffle } from "@/lib/games/shared/random";
import styles from "./costume-contest.module.css";

type Phase = "parade" | "vote" | "gala" | "over";
type Contest = { players: readonly string[]; prizes: readonly Prize[]; poses: readonly string[] };

/** Moves focus to the heading of each new step, so keyboard and screen reader users follow along. */
function useStepFocus(key: string) {
  const ref = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.focus();
  }, [key]);
  return ref;
}

/** Concurso de disfraces: catwalk, secret ballots and envelopes. Votes live in memory only. */
export default function CostumeContestGame() {
  const { players, setPlayers, ready } = usePlayerList();
  const [prizeIds, setPrizeIds] = useState<readonly string[]>(DEFAULT_PRIZES);
  const [parade, setParade] = useState(true);
  const [contest, setContest] = useState<Contest | null>(null);
  const [phase, setPhase] = useState<Phase>("parade");
  /** Person on the catwalk, voter or prize, depending on the phase. */
  const [step, setStep] = useState(0);
  const [opened, setOpened] = useState(false);
  const [ballots, setBallots] = useState<readonly Ballot[]>([]);
  const [draft, setDraft] = useState<Ballot>([]);
  const metrics = useMatchMetrics(meta.slug, !!contest && phase === "over");
  const headingRef = useStepFocus(`${contest ? phase : "setup"}:${step}:${opened}`);

  if (!ready) return null;

  if (!contest) {
    const countError = playerCountError(players.length, MIN_PLAYERS, MAX_PLAYERS);
    const start = () => {
      if (countError || !prizeIds.length) return;
      const prizes = PREMIOS.filter(prize => prizeIds.includes(prize.id));
      metrics.start();
      setContest({ players, prizes, poses: shuffle(POSES, createRng(randomSeed())) });
      setBallots([]);
      setDraft(emptyBallot(prizes.length));
      setOpened(false);
      setStep(0);
      setPhase(parade ? "parade" : "vote");
    };
    const toggle = (id: string) => setPrizeIds(prizeIds.includes(id) ? prizeIds.filter(prize => prize !== id) : [...prizeIds, id]);
    return <div className="gs-play">
      <PlayerListEditor players={players} onChange={setPlayers} min={MIN_PLAYERS} max={MAX_PLAYERS} label="Quién va disfrazado" />
      <fieldset className="gs-field">
        <legend>Premios ({prizeIds.length} de {MAX_PRIZES} como máximo)</legend>
        <div className="rec-options">{PREMIOS.map(prize => {
          const checked = prizeIds.includes(prize.id);
          return <label key={prize.id} className="rec-chip">
            <input type="checkbox" checked={checked} disabled={!checked && prizeIds.length >= MAX_PRIZES} onChange={() => toggle(prize.id)} />
            <span className={styles.prizeChip}>{prize.nombre}</span>
          </label>;
        })}</div>
      </fieldset>
      <label className="gs-toggle"><input type="checkbox" checked={parade} onChange={event => setParade(event.target.checked)} /> Desfile con pose antes de votar</label>
      {!prizeIds.length && <p className="gs-error" role="status">Elegid al menos un premio.</p>}
      <button type="button" className="primary-button gs-start" disabled={!!countError || !prizeIds.length} onClick={start}>Empezar el concurso</button>
    </div>;
  }

  const { players: people, prizes, poses } = contest;
  const last = step === (phase === "gala" ? prizes.length : people.length) - 1;
  const go = (next: Phase, nextStep = 0) => { setOpened(false); setStep(nextStep); setPhase(next); };
  const foot = <div className="gs-game-foot">
    <button type="button" className="secondary-button gs-small" onClick={() => setContest(null)}>Cancelar el concurso</button>
  </div>;

  if (phase === "parade") return <div className="gs-play">
    <section className="gs-cardface" aria-labelledby="cdd-parade">
      <p className="gs-label">Desfile, {step + 1} de {people.length}</p>
      <h3 id="cdd-parade" className={`gs-cardface-word ${styles.heading}`} ref={headingRef} tabIndex={-1}>Sale {people[step]}</h3>
      <p className={`${styles.pose} gs-deal`} key={step}>{poses[step]}</p>
    </section>
    <button type="button" className="primary-button" onClick={() => last ? go("vote") : go("parade", step + 1)}>
      {last ? "Empezar la votación" : "Llamar al siguiente"}
    </button>
    {foot}
  </div>;

  if (phase === "vote") {
    const missing = missingVotes(draft);
    const cast = () => {
      if (!isValidBallot(draft, step, people.length)) return;
      setBallots([...ballots, draft]);
      setDraft(emptyBallot(prizes.length));
      go(last ? "gala" : "vote", last ? 0 : step + 1);
    };
    return <div className="gs-play">
      <p className="gs-label">Papeleta {step + 1} de {people.length}</p>
      <PassDevice key={step} to={people[step]} revealLabel="Soy yo: votar" hint="Nadie más puede ver tu papeleta."
        doneLabel={last ? "Guardar y cerrar la urna" : "Guardar y pasar el móvil"} doneDisabled={missing > 0} onDone={cast}>
        <div className={styles.ballot}>
          {prizes.map((prize, index) => <PrizeVote key={prize.id} prize={prize} people={people} voter={step} value={draft[index]}
            onChange={candidate => setDraft(castVote(draft, index, candidate))} />)}
          <p className="gs-note" role="status">{missing === 0 ? "Papeleta completa." : missing === 1 ? "Te falta un voto." : `Te faltan ${missing} votos.`}</p>
        </div>
      </PassDevice>
      {foot}
    </div>;
  }

  if (phase === "gala") {
    const prize = prizes[step];
    const result = prizeResult(ballots, step, people.length);
    const winners = result.winners.map(index => people[index]);
    return <div className="gs-play">
      <section className="gs-cardface" aria-labelledby="cdd-prize">
        <p className="gs-label">Premio {step + 1} de {prizes.length}</p>
        <h3 id="cdd-prize" className={opened ? styles.prizeName : `gs-cardface-word ${styles.heading}`} ref={headingRef} tabIndex={-1}>{prize.nombre}</h3>
        {opened
          ? <div className={styles.envelope} role="status">
              <p className="gs-cardface-word">{joinNames(winners)}</p>
              <p>{winners.length > 1 ? `Empate a ${votesLabel(result.votes)}. El premio se comparte.` : `Con ${votesLabel(result.votes)}.`}</p>
            </div>
          : <p>{prize.pista}</p>}
      </section>
      {opened
        ? <button type="button" className="primary-button" onClick={() => last ? go("over") : go("gala", step + 1)}>{last ? "Ver el gran premio" : "Siguiente premio"}</button>
        : <button type="button" className="primary-button" onClick={() => setOpened(true)}>Abrir el sobre</button>}
    </div>;
  }

  const grand = grandPrize(ballots, people.length);
  return <div className="gs-play">
    <section className="gs-panel" aria-labelledby="cdd-final">
      <h3 id="cdd-final" ref={headingRef} tabIndex={-1}>Gran premio para {joinNames(grand.winners.map(index => people[index]))}</h3>
      <p className="gs-lead" role="status">{grand.winners.length > 1 ? `Han empatado a ${votesLabel(grand.votes)}` : `Suma ${votesLabel(grand.votes)}`} entre {prizes.length === 1 ? "el único premio" : `los ${prizes.length} premios`}.</p>
      <table className="gs-table">
        <caption>Palmarés</caption>
        <thead><tr><th scope="col">Premio</th><th scope="col">Quién gana</th></tr></thead>
        <tbody>{prizes.map((prize, index) => <tr key={prize.id}>
          <th scope="row">{prize.nombre}</th><td>{joinNames(prizeResult(ballots, index, people.length).winners.map(winner => people[winner]))}</td>
        </tr>)}</tbody>
      </table>
    </section>
    <button type="button" className="primary-button" onClick={() => setContest(null)}>Preparar otro concurso</button>
    <GameEnd game={meta.slug} players={people.length} tones={meta.tones} />
  </div>;
}

function PrizeVote({ prize, people, voter, value, onChange }: {
  prize: Prize;
  people: readonly string[];
  voter: number;
  value: number | null;
  onChange: (candidate: number) => void;
}) {
  const name = useId();
  return <fieldset className={styles.vote}>
    <legend>{prize.nombre}</legend>
    <p className={styles.hint}>{prize.pista}</p>
    <div className={styles.names}>{people.map((person, index) => index === voter ? null : <label key={person} className={styles.name}>
      <input type="radio" name={name} checked={value === index} onChange={() => onChange(index)} /><span>{person}</span>
    </label>)}</div>
  </fieldset>;
}
