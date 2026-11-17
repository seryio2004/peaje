"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Countdown driven by real elapsed time (survives slow frames and background
 * tabs). `remaining` is in milliseconds. onEnd fires once when it reaches 0.
 *
 * @example Visible timer
 * const timer = useCountdown(60_000, { onEnd: () => setPhase("fin") });
 * <button onClick={timer.start}>Empezar</button>
 * <CountdownDisplay remaining={timer.remaining} />
 *
 * @example Hidden timer (La bomba): pick a random duration and do not render the display.
 * const timer = useCountdown(randomInt(10_000, 60_000, rng), { onEnd: explode });
 */
export function useCountdown(durationMs: number, { onEnd }: { onEnd?: () => void } = {}) {
  const [remaining, setRemaining] = useState(durationMs);
  const [running, setRunning] = useState(false);
  const endAt = useRef(0);
  const left = useRef(durationMs);
  const onEndRef = useRef(onEnd);
  useEffect(() => { onEndRef.current = onEnd; }, [onEnd]);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const tick = () => {
      const now = Math.max(0, endAt.current - performance.now());
      left.current = now;
      setRemaining(now);
      if (now === 0) { setRunning(false); onEndRef.current?.(); return; }
      frame = window.setTimeout(tick, Math.min(250, now));
    };
    tick();
    return () => window.clearTimeout(frame);
  }, [running]);

  const start = useCallback(() => { if (left.current <= 0) return; endAt.current = performance.now() + left.current; setRunning(true); }, []);
  const pause = useCallback(() => { left.current = Math.max(0, endAt.current - performance.now()); setRunning(false); }, []);
  const reset = useCallback((next = durationMs) => { left.current = next; setRemaining(next); setRunning(false); }, [durationMs]);
  return { remaining, running, start, pause, reset };
}

/** Seconds left, announced to screen readers only every 10 s and in the last 5 s. */
export function CountdownDisplay({ remaining, urgentBelowMs = 10_000, label = "Tiempo restante" }: { remaining: number; urgentBelowMs?: number; label?: string }) {
  const seconds = Math.ceil(remaining / 1000);
  const announce = seconds <= 5 || seconds % 10 === 0;
  return <div className="gs-timer" data-urgent={remaining > 0 && remaining <= urgentBelowMs} role="timer" aria-label={label} aria-live={announce ? "polite" : "off"}>
    {seconds}<small>s</small>
  </div>;
}
