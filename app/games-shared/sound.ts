// Optional feedback. Browsers require a user gesture to open the AudioContext.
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

type BeepOptions = {
  duration?: number;
  delay?: number;
  volume?: number;
  wave?: OscillatorType;
  stopDelay?: number;
};

/** Plays a short tone. Durations and delays are in seconds. */
export function beep(frequency: number, {
  duration = 0.12,
  delay = 0,
  volume = 0.2,
  wave = "square",
  stopDelay = 0.02,
}: BeepOptions = {}): void {
  try {
    if (!context) return;
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = wave;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + stopDelay);
  } catch { /* Sound is optional. */ }
}

export function lowBuzzer(): void {
  beep(330, { duration: 0.25, volume: 0.25 });
  beep(220, { duration: 0.45, delay: 0.22, volume: 0.25 });
}

export function descendingAlarm(): void {
  beep(880, { duration: 0.18, volume: 0.25 });
  beep(660, { duration: 0.18, delay: 0.22, volume: 0.25 });
  beep(440, { duration: 0.45, delay: 0.44, volume: 0.25 });
}

export const foreheadSounds = {
  hit: () => {
    beep(660, { duration: 0.1, volume: 0.22, wave: "sine" });
    beep(990, { duration: 0.16, delay: 0.1, volume: 0.22, wave: "sine" });
  },
  pass: () => beep(240, { duration: 0.22, wave: "triangle" }),
  tick: () => beep(1100, { duration: 0.05, volume: 0.1 }),
  go: () => beep(880, { duration: 0.2, wave: "sine" }),
  timeUp: () => {
    beep(880, { duration: 0.16, volume: 0.25 });
    beep(660, { duration: 0.16, delay: 0.2, volume: 0.25 });
    beep(440, { duration: 0.4, delay: 0.4, volume: 0.25 });
  },
};

export function bombTick(): void {
  if (!context) return;
  tock = !tock;
  beep(tock ? 1250 : 950, { duration: 0.05, volume: 0.22, wave: "triangle", stopDelay: 0.01 });
}

export function bombExplosion(): void {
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
