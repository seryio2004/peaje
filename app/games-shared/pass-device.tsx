"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * «Pasa el móvil a X» screen. The secret (children) stays hidden until the
 * named person taps «Ver»; then «Ocultar y pasar» calls onDone. The secret is
 * not rendered at all while hidden, so it cannot be read by looking closely.
 *
 * Render it with `key={turn}` so each turn starts hidden.
 *
 * @example
 * <PassDevice key={turn} to={players[turn]} onDone={() => setTurn(turn + 1)}>
 *   <p>Tu palabra es <strong>{word}</strong></p>
 * </PassDevice>
 */
/** Longer than a double tap (about 300 ms), shorter than handing the phone over. */
const REVEAL_GUARD_MS = 500;

export default function PassDevice({ to, children, onDone, revealLabel = "Soy yo: ver", doneLabel = "Ocultar y pasar el móvil", hint = "Que nadie más mire la pantalla.", passLabel = "Pasa el móvil a", privateLabel = "Solo para", doneDisabled = false }: {
  to: string;
  children: ReactNode;
  onDone: () => void;
  revealLabel?: string;
  doneLabel?: string;
  hint?: string;
  passLabel?: string;
  privateLabel?: string;
  /** Keeps the done button off while the secret step is incomplete (e.g. a form to fill in). */
  doneDisabled?: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const secretRef = useRef<HTMLDivElement>(null);
  // A quick double tap on «Ocultar y pasar» (or on the start button) must not open the next
  // person's secret, and one on «Ver» must not hide it unseen: each button ignores taps for a
  // moment after the screen changes.
  const shownAt = useRef(0);
  useEffect(() => { shownAt.current = performance.now(); }, []);
  const settled = () => performance.now() - shownAt.current >= REVEAL_GUARD_MS;
  useEffect(() => { if (revealed) secretRef.current?.focus(); }, [revealed]);
  return <div className="gs-pass" aria-live="polite">
    <p className="gs-pass-to">{revealed ? privateLabel : passLabel}</p>
    <p className="gs-pass-name">{to}</p>
    {revealed
      ? <>
          <div className="gs-pass-secret" ref={secretRef} tabIndex={-1}>{children}</div>
          <button type="button" className="primary-button" disabled={doneDisabled} onClick={() => { if (doneDisabled || !settled()) return; shownAt.current = performance.now(); setRevealed(false); onDone(); }}>{doneLabel}</button>
        </>
      : <>
          <p className="gs-pass-hint">{hint}</p>
          <button type="button" className="primary-button" onClick={() => { if (!settled()) return; shownAt.current = performance.now(); setRevealed(true); }}>{revealLabel}</button>
        </>}
  </div>;
}
