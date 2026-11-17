/**
 * Tiny Web Audio helpers for Dímelo sin decírmelo (no audio files). The AudioContext is
 * created on the first user tap (`unlockAudio`), as browsers require.
 * Everything fails silently: the game never depends on sound alone.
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
export function beep(frequency: number, duration = 0.12, at = 0, volume = 0.2): void {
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

/** Time is up: a low buzzer. */
export function timeUpAlarm(): void {
  beep(330, 0.25, 0, 0.25);
  beep(220, 0.45, 0.22, 0.25);
}

export function vibrate(pattern: number | number[]): void {
  try { navigator.vibrate?.(pattern); } catch { /* Not supported. */ }
}
