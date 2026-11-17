/**
 * Tiny Web Audio helpers (no audio files). The AudioContext is created on the
 * first user tap (`unlock`), as browsers require. Everything fails silently:
 * the game never depends on sound alone.
 */
let context: AudioContext | null = null;

export function unlockAudio(): void {
  try {
    if (typeof window === "undefined") return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    context ??= new Ctor();
    if (context.state === "suspended") void context.resume();
  } catch { context = null; }
}

/** A short beep. `at` is the delay in seconds from now. */
export function beep(frequency: number, duration = 0.15, at = 0, volume = 0.25): void {
  try {
    if (!context) return;
    const start = context.currentTime + at;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  } catch { /* Sound is optional. */ }
}

/** End-of-turn alarm: three descending beeps. */
export function timeUpAlarm(): void {
  beep(880, 0.18, 0);
  beep(660, 0.18, 0.22);
  beep(440, 0.45, 0.44);
}

export function vibrate(pattern: number | number[]): void {
  try { navigator.vibrate?.(pattern); } catch { /* Not supported. */ }
}
