/**
 * Web Audio for La bomba (no audio files): a two-tone tick and a noise burst
 * for the explosion. The AudioContext is created on a user tap (`unlockAudio`).
 * Everything fails silently: the screen and vibration also show the explosion.
 */
let context: AudioContext | null = null;
let tock = false;

export function unlockAudio(): void {
  try {
    if (typeof window === "undefined") return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    context ??= new Ctor();
    if (context.state === "suspended") void context.resume();
  } catch { context = null; }
}

export function tick(): void {
  try {
    if (!context) return;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = (tock = !tock) ? 1250 : 950;
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.06);
  } catch { /* Sound is optional. */ }
}

export function boom(): void {
  try {
    if (!context) return;
    const now = context.currentTime;
    const length = Math.floor(context.sampleRate * 1.2);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < length; index++) data[index] = (Math.random() * 2 - 1) * (1 - index / length) ** 2;
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(120, now + 1.1);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.9, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    noise.connect(filter).connect(gain).connect(context.destination);
    noise.start(now);
  } catch { /* Sound is optional. */ }
}

export function vibrate(pattern: number | number[]): void {
  try { navigator.vibrate?.(pattern); } catch { /* Not supported. */ }
}
