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

type CountdownDisplayProps = {
  remaining: number;
  urgentBelowMs?: number;
  label?: string;
  announceEvery?: number;
  className?: string;
  showUnit?: boolean;
  finishedText?: string;
};

/** Announces at the configured interval and throughout the final 5 seconds. */
export function CountdownDisplay({
  remaining,
  urgentBelowMs = 10_000,
  label = "Tiempo restante",
  announceEvery = 10,
  className = "gs-timer",
  showUnit = true,
  finishedText,
}: CountdownDisplayProps) {
  const seconds = Math.ceil(remaining / 1000);
  const finished = finishedText !== undefined;
  const announce = !finished && (seconds <= 5 || seconds % announceEvery === 0);
  return <div
    className={className}
    data-urgent={remaining > 0 && remaining <= urgentBelowMs}
    role="timer"
    aria-label={label}
    aria-live={announce ? "polite" : "off"}
    aria-atomic={announceEvery === 1 || undefined}
  >
    {finishedText ?? seconds}{showUnit && !finished && <small>s</small>}
  </div>;
}
