/**
 * Optional feedback for En la frente: Web Audio beeps (no audio files) and
 * vibration. The AudioContext is created on the first tap, as browsers
 * require. Everything fails silently: the game never depends on it.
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

function beep(frequency: number, duration = 0.12, at = 0, volume = 0.22, type: OscillatorType = "sine"): void {
  try {
    if (!context) return;
    const start = context.currentTime + at;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  } catch { /* Sound is optional. */ }
}

export const sounds = {
  hit: () => { beep(660, 0.1, 0); beep(990, 0.16, 0.1); },
  pass: () => beep(240, 0.22, 0, 0.2, "triangle"),
  tick: () => beep(1100, 0.05, 0, 0.1, "square"),
  go: () => beep(880, 0.2, 0, 0.2),
  timeUp: () => { beep(880, 0.16, 0, 0.25, "square"); beep(660, 0.16, 0.2, 0.25, "square"); beep(440, 0.4, 0.4, 0.25, "square"); },
};

export function vibrate(pattern: number | number[]): void {
  try { navigator.vibrate?.(pattern); } catch { /* Not supported. */ }
}
