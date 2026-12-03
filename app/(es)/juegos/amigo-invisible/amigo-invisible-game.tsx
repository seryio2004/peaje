"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { drawAssignments, MIN_PARTICIPANTS, type Assignment, type DrawResult, type Exclusion } from "@/lib/games/amigo-invisible/logic";
import { normalizePlayers, PLAYER_LIST_MAX } from "@/lib/games/shared/players";
import { randomSeed } from "@/lib/games/shared/random";
import { PlayerListEditor } from "../../../games-shared/player-list";
import styles from "./amigo-invisible.module.css";

type Stage = { phase: "setup"; returning?: boolean } | { phase: "draw"; pending: Assignment[] } | { phase: "finished" };
type Exchange = { budget: string; date: string };
type DrawProblem = { title?: string; text: string; names: string[] };

const listFormat = new Intl.ListFormat("es-ES");
const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const eurosCents = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const dateFormat = new Intl.DateTimeFormat("es-ES", { dateStyle: "long" });
const BUDGET_PRESETS = [5, 10, 20, 30] as const;
/** How long the reveal button must be held with a finger or the mouse. */
const HOLD_MS = 700;

function drawProblem(result: Extract<DrawResult, { ok: false }>): DrawProblem {
  if (result.reason === "too-few-participants") return { text: "Hacen falta al menos tres personas.", names: [] };
  if (result.reason === "duplicate-participants") return { text: "Hay dos nombres iguales. Usa una inicial o un apodo.", names: [] };
  const one = result.givers.length === 1;
  const givers = listFormat.format(result.givers);
  const fix = "Quita alguna pareja o añade a alguien más.";
  if (!result.eligibleRecipients.length) {
    return { title: "Con estas parejas no sale", text: `${givers} no ${one ? "tiene" : "tienen"} a quién regalar. ${fix}`, names: result.givers };
  }
  const recipients = listFormat.format(result.eligibleRecipients);
  return {
    title: "Con estas parejas no sale",
    text: `${givers} solo ${one ? "puede" : "pueden"} regalar a ${recipients}, y no hay para todos. ${fix}`,
    names: result.givers,
  };
}

function formatBudget(value: string): string {
  const amount = Number(value);
  if (!value || !Number.isFinite(amount) || amount <= 0) return "";
  return Number.isInteger(amount) ? euros.format(amount) : eurosCents.format(amount);
}

function formatDate(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}

function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The next 24 December and 6 January from today, for the date shortcuts. */
function holidayShortcuts(): { label: string; value: string }[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const next = (month: number, day: number) => {
    const candidate = new Date(today.getFullYear(), month, day);
    if (candidate < today) candidate.setFullYear(candidate.getFullYear() + 1);
    return isoDate(candidate);
  };
  return [
    { label: "Nochebuena", value: next(11, 24) },
    { label: "Reyes", value: next(0, 6) },
  ];
}

/** Two arrows crossed out: neither of the two gives to the other. */
function NoSwapIcon() {
  return (
    <svg className={styles.noSwap} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path d="M4 8h13m0 0-3-3m3 3-3 3M20 16H7m0 0 3-3m-3 3 3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 21 19 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Decorative wrapped present, drawn with CSS. */
function Gift() {
  return (
    <div className={styles.gift} aria-hidden="true">
      <span className={styles.giftRibbon} />
      <span className={styles.giftBow} />
    </div>
  );
}

/**
 * A button that only fires after being held for HOLD_MS with a finger or the
 * mouse, so a stray tap never reveals a secret. Keyboard and screen reader
 * activations (a click with no pointer press before it) fire at once.
 */
function HoldButton({ onConfirm, children, describedBy, variant = "cream" }: {
  /** `byPointer` is true when a finger or the mouse is still pressing. */
  onConfirm: (byPointer: boolean) => void;
  children: ReactNode;
  describedBy?: string;
  variant?: "cream" | "quiet";
}) {
  const [holding, setHolding] = useState(false);
  const [nudge, setNudge] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const pressed = useRef(false);
  const nudgeId = useId();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function cancel() {
    window.clearTimeout(timer.current);
    setHolding(false);
  }

  return (
    <div className={styles.holdWrap}>
      <button
        type="button"
        className={styles.hold}
        data-variant={variant}
        data-holding={holding}
        style={{ "--hold-ms": `${HOLD_MS}ms` } as CSSProperties}
        aria-describedby={[describedBy, nudge ? nudgeId : ""].filter(Boolean).join(" ") || undefined}
        onPointerDown={event => {
          if (event.button !== 0) return;
          pressed.current = true;
          // The nudge stays put: removing it would move the button under the finger.
          setHolding(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => {
            setHolding(false);
            pressed.current = false;
            onConfirm(true);
          }, HOLD_MS);
        }}
        onPointerUp={() => { if (holding) setNudge(true); cancel(); }}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={event => event.preventDefault()}
        onClick={() => {
          // A pointer press that ended early asks for a longer press instead of revealing.
          if (pressed.current) { pressed.current = false; return; }
          cancel();
          onConfirm(false);
        }}
      >
        <span className={styles.holdFill} aria-hidden="true" />
        <span className={styles.holdText}>{children}</span>
      </button>
      {nudge && <p className={styles.nudge} id={nudgeId}>Mantén el dedo hasta que se llene el botón.</p>}
    </div>
  );
}

function ExchangeDetails({ exchange, className }: { exchange: Exchange; className: string }) {
  const budget = formatBudget(exchange.budget);
  const date = formatDate(exchange.date);
  if (!budget && !date) return null;
  return (
    <dl className={className}>
      {budget && <div><dt>Presupuesto</dt><dd>{budget}</dd></div>}
      {date && <div><dt>Intercambio</dt><dd><time dateTime={exchange.date}>{date}</time></dd></div>}
    </dl>
  );
}

function Progress({ done, total }: { done: number; total: number }) {
  return (
    <div className={styles.progress}>
      <p className="gs-label">Turno {done + 1} de {total}</p>
      <ol className={styles.dots} aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <li key={index} data-state={index < done ? "done" : index === done ? "current" : "next"} />
        ))}
      </ol>
    </div>
  );
}

/** One person's turn: pass the phone, hold to reveal, hide, look again, pass on. */
function DrawTurn({ assignment, done, total, nextGiver, exchange, onPass, onCancel }: {
  assignment: Assignment;
  done: number;
  total: number;
  nextGiver: string | null;
  exchange: Exchange;
  onPass: () => void;
  onCancel: () => void;
}) {
  const [view, setView] = useState<"pass" | "shown" | "hidden">("pass");
  const [confirmCancel, setConfirmCancel] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pressTail = useRef(false);
  const hintId = useId();

  // Each view starts at the top of the play zone, with focus on its heading.
  useEffect(() => {
    screen.current?.scrollIntoView({ block: "start", behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [view]);

  // Leaving the app (lock screen, switching apps) hides the result.
  useEffect(() => {
    function hideOnBackground() {
      if (document.hidden) setView(current => current === "shown" ? "hidden" : current);
    }
    document.addEventListener("visibilitychange", hideOnBackground);
    return () => document.removeEventListener("visibilitychange", hideOnBackground);
  }, []);

  function reveal(byPointer: boolean) {
    // The finger that revealed the card is still down: its release must not press «Ocultar».
    pressTail.current = byPointer;
    if (byPointer) {
      const release = () => window.setTimeout(() => { pressTail.current = false; }, 0);
      window.addEventListener("pointerup", release, { once: true });
      window.addEventListener("pointercancel", release, { once: true });
    }
    setConfirmCancel(false);
    setView("shown");
  }

  if (view === "shown") {
    return (
      <div className={styles.screen} data-view="shown" ref={screen}>
        <Progress done={done} total={total} />
        <div className={styles.tag}>
          <span className={styles.tagHole} aria-hidden="true" />
          <p className={`gs-label ${styles.tagLabel}`}>Tu amigo invisible</p>
          <h3 ref={heading} tabIndex={-1} className={styles.tagHeading}>
            <span className={styles.tagLead}>{assignment.giver}, te toca regalar a</span>{" "}
            <span className={styles.recipient}>{assignment.recipient}</span>
          </h3>
          <ExchangeDetails exchange={exchange} className={styles.tagDetails} />
          <p className={styles.tagNote}>Apréndetelo y no se lo digas a nadie.</p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.big}
            onClick={() => { if (!pressTail.current) setView("hidden"); }}
          >
            Ocultar resultado
          </button>
        </div>
      </div>
    );
  }

  if (view === "hidden") {
    return (
      <div className={styles.screen} data-view="hidden" ref={screen}>
        <Progress done={done} total={total} />
        <Gift />
        <div className={styles.copy}>
          <h3 ref={heading} tabIndex={-1} className={styles.title}>Resultado oculto</h3>
          <p className={styles.lead}>
            {nextGiver
              ? <>¿Ya sabes a quién regalas? Pulsa «Listo» y pasa el móvil a <strong>{nextGiver}</strong>.</>
              : <>¿Ya sabes a quién regalas? Pulsa «Listo» para cerrar el sorteo.</>}
          </p>
          <p className="gs-note" id={hintId}>Al pulsar «Listo», tu resultado se borra de este móvil.</p>
        </div>
        <div className={styles.actions}>
          <HoldButton onConfirm={reveal} variant="quiet" describedBy={hintId}>
            Volver a verlo<span className={styles.holdHint}> (mantén pulsado)</span>
          </HoldButton>
          <button type="button" className={styles.big} onClick={onPass}>
            {nextGiver ? <>Listo: pasar a {nextGiver}</> : "Listo: terminar el sorteo"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen} data-view="pass" ref={screen}>
      <Progress done={done} total={total} />
      <h3 ref={heading} tabIndex={-1} className={styles.passHeading}>
        <span className={styles.passTo}>Pasa el móvil a</span>{" "}
        <span className={styles.passName}>{assignment.giver}</span>
      </h3>
      <Gift />
      <p className={styles.lead} id={hintId}>
        Cuando lo tengas solo tú, <strong>mantén pulsado</strong> el botón para ver a quién regalas.
      </p>
      <div className={styles.actions}>
        <HoldButton onConfirm={reveal} describedBy={hintId}>Soy {assignment.giver}: ver a quién regalo</HoldButton>
        {confirmCancel ? (
          <div className={styles.cancel} role="group" aria-labelledby={`${hintId}-cancel`}>
            <p id={`${hintId}-cancel`} className="gs-note">¿Cancelar el sorteo? Se pierde el reparto y hay que repetirlo con todos.</p>
            <div className={styles.cancelRow}>
              <button type="button" className={styles.small} onClick={onCancel}>Sí, cancelar</button>
              <button type="button" className={styles.small} onClick={() => setConfirmCancel(false)} autoFocus>Seguir sorteando</button>
            </div>
          </div>
        ) : (
          <button type="button" className={styles.link} onClick={() => setConfirmCancel(true)}>Cancelar sorteo</button>
        )}
      </div>
    </div>
  );
}

export default function AmigoInvisibleGame() {
  const [players, setPlayers] = useState<string[]>([]);
  const [exclusions, setExclusions] = useState<Exclusion[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [pairStatus, setPairStatus] = useState("");
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [nameError, setNameError] = useState("");
  const [problem, setProblem] = useState<DrawProblem | null>(null);
  const [stage, setStage] = useState<Stage>({ phase: "setup" });
  const [editorVersion, setEditorVersion] = useState(0);
  const [shortcuts] = useState(holidayShortcuts);
  const stageFocus = useRef<HTMLHeadingElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const exchange: Exchange = { budget, date };

  useEffect(() => {
    if (stage.phase === "finished" || (stage.phase === "setup" && stage.returning)) {
      stageFocus.current?.closest("section")?.scrollIntoView({ block: "start", behavior: "instant" });
      stageFocus.current?.focus({ preventScroll: true });
    }
  }, [stage]);

  useEffect(() => {
    if (problem) problemRef.current?.scrollIntoView({ block: "nearest" });
  }, [problem]);

  function updatePlayers(next: string[]) {
    const clean = normalizePlayers(next);
    if (clean.length < next.length) {
      // The shared editor uses uncontrolled name fields. Remount to restore the previous names.
      setEditorVersion(version => version + 1);
      setNameError("Ese nombre ya está en la lista. Usa una inicial o un apodo.");
      return;
    }
    setPlayers(clean);
    setExclusions(current => current.filter(pair => pair.every(name => clean.includes(name))));
    setPicked(current => current && clean.includes(current) ? current : null);
    setNameError("");
    setProblem(null);
  }

  const isExcluded = (a: string, b: string) => exclusions.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

  function tapName(name: string) {
    setProblem(null);
    if (!picked) {
      setPicked(name);
      setPairStatus(`Has elegido a ${name}. Toca ahora el segundo nombre.`);
      return;
    }
    if (picked === name) {
      setPicked(null);
      setPairStatus(`Has desmarcado a ${name}.`);
      return;
    }
    if (isExcluded(picked, name)) {
      setPairStatus(`${picked} y ${name} ya estaban en la lista.`);
      setPicked(null);
      return;
    }
    setExclusions(current => [...current, [picked, name]]);
    setPairStatus(`${picked} y ${name} no se regalarán entre sí.`);
    setPicked(null);
  }

  function removePair(index: number) {
    const [a, b] = exclusions[index];
    setExclusions(current => current.filter((_, position) => position !== index));
    setPairStatus(`Has quitado la pareja ${a} y ${b}.`);
    setProblem(null);
  }

  function startDraw() {
    setPicked(null);
    const result = drawAssignments(players, exclusions, randomSeed());
    if (!result.ok) {
      setProblem(drawProblem(result));
      return;
    }
    setProblem(null);
    setPairStatus("");
    setStage({ phase: "draw", pending: result.assignments });
  }

  if (stage.phase === "draw") {
    const [turn, ...remaining] = stage.pending;
    return (
      <div className={styles.root}>
        <DrawTurn
          key={turn.giver}
          assignment={turn}
          done={players.length - stage.pending.length}
          total={players.length}
          nextGiver={remaining[0]?.giver ?? null}
          exchange={exchange}
          onPass={() => setStage(current => {
            if (current !== stage) return current;
            return remaining.length ? { phase: "draw", pending: remaining } : { phase: "finished" };
          })}
          onCancel={() => setStage({ phase: "setup", returning: true })}
        />
      </div>
    );
  }

  if (stage.phase === "finished") {
    return (
      <div className={styles.root}>
        <div className={styles.screen} data-view="finished">
          <Gift />
          <div className={styles.copy}>
            <p className={styles.kicker}>Sorteo terminado</p>
            <h3 ref={stageFocus} tabIndex={-1} className={styles.title}>Cada uno ya sabe a quién regala</h3>
            <p className={styles.lead}>
              Las {players.length} personas han visto su resultado. Este móvil no guarda las asignaciones, así que nadie puede volver a mirarlas.
            </p>
          </div>
          <ExchangeDetails exchange={exchange} className={styles.summary} />
          <p className="gs-note">Si alguien olvida a quién le toca, hay que repetir el sorteo con todos.</p>
          <div className={styles.actions}>
            <button type="button" className={styles.big} onClick={() => setStage({ phase: "setup", returning: true })}>
              Preparar otro sorteo
            </button>
            <Link prefetch={false} className="secondary-button" href="/juegos-para-navidad/#seleccion">
              Ver juegos para Navidad
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const budgetText = formatBudget(budget);
  const dateText = formatDate(date);
  const recap = [
    `${players.length} personas`,
    exclusions.length === 0 ? "sin parejas excluidas" : exclusions.length === 1 ? "1 pareja excluida" : `${exclusions.length} parejas excluidas`,
    budgetText,
    dateText,
  ].filter(Boolean).join(" · ");

  return (
    <div className={`${styles.root} ${styles.setup}`}>
      <h3 ref={stageFocus} tabIndex={-1} className="sr-only">Preparar el sorteo</h3>

      <div className={styles.step}>
        <PlayerListEditor key={editorVersion} players={players} onChange={updatePlayers} min={MIN_PARTICIPANTS} max={PLAYER_LIST_MAX} label="Quién participa" />
        {nameError && <p className={styles.problem} role="alert">{nameError}</p>}
      </div>

      {players.length >= MIN_PARTICIPANTS && (
        <>
          <fieldset className={styles.step}>
            <legend>Parejas que no se regalan <span className={styles.optional}>(opcional)</span></legend>
            <p className="gs-lead">Toca un nombre y luego otro. Esas dos personas no se regalarán entre sí.</p>
            <ul className={styles.names}>
              {players.map(name => (
                <li key={name}>
                  <button
                    type="button"
                    className={styles.nameChip}
                    aria-pressed={picked === name}
                    data-linked={picked !== null && picked !== name && isExcluded(picked, name)}
                    data-conflict={problem?.names.includes(name) ?? false}
                    onClick={() => tapName(name)}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
            <p className={styles.status} role="status">{pairStatus}</p>
            {exclusions.length > 0 && (
              <ul className={styles.pairs} aria-label="Parejas que no se regalan">
                {exclusions.map(([a, b], index) => (
                  <li key={`${a}\u0000${b}`} className={styles.pair}>
                    <span className={styles.pairNames}>
                      <span className={styles.pairName}>{a}</span>
                      <NoSwapIcon />
                      <span className="sr-only"> y </span>
                      <span className={styles.pairName}>{b}</span>
                    </span>
                    <button type="button" className="gs-icon-button" aria-label={`Quitar la pareja ${a} y ${b}`} onClick={() => removePair(index)}>×</button>
                  </li>
                ))}
              </ul>
            )}
          </fieldset>

          <fieldset className={styles.step}>
            <legend>Presupuesto y fecha <span className={styles.optional}>(opcional)</span></legend>
            <p className="gs-lead">Cada uno lo verá junto a su resultado.</p>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="amigo-invisible-budget">Presupuesto por regalo</label>
                <div className={styles.quick} role="group" aria-label="Importes habituales">
                  {BUDGET_PRESETS.map(amount => (
                    <button key={amount} type="button" className={styles.quickChip} aria-pressed={Number(budget) === amount}
                      onClick={() => setBudget(Number(budget) === amount ? "" : String(amount))}>
                      {amount} €
                    </button>
                  ))}
                </div>
                <div className={styles.inputWrap} data-unit="€">
                  <input id="amigo-invisible-budget" className={styles.input} type="number" inputMode="decimal" min="0" step="0.01"
                    placeholder="Otra cantidad" value={budget} onChange={event => setBudget(event.target.value)} />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="amigo-invisible-date">Día del intercambio</label>
                <div className={styles.quick} role="group" aria-label="Fechas habituales">
                  {shortcuts.map(option => (
                    <button key={option.label} type="button" className={styles.quickChip} aria-pressed={date === option.value}
                      onClick={() => setDate(date === option.value ? "" : option.value)}>
                      {option.label}
                    </button>
                  ))}
                </div>
                <input id="amigo-invisible-date" className={styles.input} type="date" max="9999-12-31" value={date}
                  onChange={event => setDate(event.target.value)} />
              </div>
            </div>
          </fieldset>

          <div className={styles.go}>
            <p className={styles.recap}>{recap}</p>
            {problem && (
              <div className={styles.problem} role="alert" ref={problemRef}>
                {problem.title && <p className={styles.problemTitle}>{problem.title}</p>}
                <p>{problem.text}</p>
              </div>
            )}
            <button type="button" className={`primary-button ${styles.submit}`} onClick={startDraw}>Hacer sorteo</button>
            <p className="gs-note">El sorteo solo existe en este móvil: si recargas la página, se pierde.</p>
          </div>
        </>
      )}
    </div>
  );
}
