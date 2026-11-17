/**
 * En la frente: tilt detector as pure functions of DeviceOrientation readings.
 *
 * The phone is held on the forehead, screen towards the group, usually in
 * landscape. What matters is where the screen points:
 *   - vertical (facing the group) → neutral;
 *   - towards the floor (nod down) → «abajo» = acierto;
 *   - towards the ceiling (head back) → «arriba» = paso.
 *
 * `pitchFromOrientation` turns beta/gamma into one angle that is the same in
 * portrait and in both landscapes, so the detector does not need to know how
 * the phone is rotated. Nothing here touches the browser.
 */

export type Gesture = "abajo" | "arriba";

/**
 * Elevation of the screen normal above the horizon, in degrees (−90…90).
 * 0 = screen vertical, +90 = screen facing the ceiling (phone flat, face up),
 * −90 = facing the floor. Null when the reading is missing or not finite.
 *
 * W3C DeviceOrientation: R = Rz(alpha)·Rx(beta)·Ry(gamma), so the vertical
 * component of the device z axis (out of the screen) is cos(beta)·cos(gamma).
 */
export function pitchFromOrientation(beta: number | null | undefined, gamma: number | null | undefined): number | null {
  if (typeof beta !== "number" || typeof gamma !== "number" || !Number.isFinite(beta) || !Number.isFinite(gamma)) return null;
  const rad = Math.PI / 180;
  const up = Math.cos(beta * rad) * Math.cos(gamma * rad);
  return Math.asin(Math.max(-1, Math.min(1, up))) / rad;
}

export type TiltConfig = {
  /** Degrees away from the baseline needed to fire a gesture. */
  trigger: number;
  /** Must come back within this many degrees of the baseline before the next gesture. */
  rearm: number;
  /** Minimum time between two gestures, in ms. */
  cooldownMs: number;
  /** Exponential smoothing factor (0–1]; 1 = no smoothing. */
  smoothing: number;
};

export const DEFAULT_TILT: TiltConfig = { trigger: 40, rearm: 20, cooldownMs: 700, smoothing: 0.45 };

export type TiltState = {
  /** True when back in the neutral zone and ready to fire. Starts false: the phone must first be held upright. */
  armed: boolean;
  /** Smoothed pitch, or null before the first valid reading. */
  pitch: number | null;
  /** Pitch considered «upright» for this player (see `calibrate`). */
  baseline: number;
  /** Time of the last gesture (ms, same clock as the readings). */
  lastFireAt: number;
};

export function createTiltState(baseline = 0): TiltState {
  return { armed: false, pitch: null, baseline, lastFireAt: Number.NEGATIVE_INFINITY };
}

/** Largest baseline accepted: beyond this the phone is not on a forehead (e.g. flat in a hand). */
export const MAX_BASELINE = 30;

/**
 * Neutral position for this player, from the pitches read during the 3-second
 * countdown (median, robust to a jolt). Falls back to 0 when there are no
 * readings or the phone was clearly not upright.
 */
export function calibrate(pitches: readonly number[]): number {
  const valid = pitches.filter(Number.isFinite).slice().sort((a, b) => a - b);
  if (!valid.length) return 0;
  const middle = valid.length >> 1;
  const median = valid.length % 2 ? valid[middle] : (valid[middle - 1] + valid[middle]) / 2;
  return Math.abs(median) <= MAX_BASELINE ? median : 0;
}

/**
 * Feeds one reading into the detector. Returns the next state and the gesture
 * fired by this reading, if any. Guarantees:
 *   - a gesture fires only once per tilt (it must return to neutral to re-arm);
 *   - never two gestures within `cooldownMs`;
 *   - the zone between `rearm` and `trigger` is a dead zone (no change);
 *   - invalid readings are ignored.
 */
export function updateTilt(state: TiltState, reading: { beta: number | null | undefined; gamma: number | null | undefined; time: number }, config: TiltConfig = DEFAULT_TILT): { state: TiltState; gesture: Gesture | null } {
  const raw = pitchFromOrientation(reading.beta, reading.gamma);
  if (raw === null) return { state, gesture: null };
  const pitch = state.pitch === null ? raw : state.pitch + config.smoothing * (raw - state.pitch);
  const offset = pitch - state.baseline;
  if (!state.armed) {
    const armed = Math.abs(offset) <= config.rearm;
    return { state: { ...state, pitch, armed }, gesture: null };
  }
  if (Math.abs(offset) >= config.trigger && reading.time - state.lastFireAt >= config.cooldownMs) {
    return { state: { ...state, pitch, armed: false, lastFireAt: reading.time }, gesture: offset < 0 ? "abajo" : "arriba" };
  }
  return { state: { ...state, pitch }, gesture: null };
}

/**
 * Rotation (degrees, CSS clockwise) to keep the word upright for the group
 * when the browser did not rotate the page (rotation lock on, no orientation
 * lock API). Only used when the viewport is portrait. Uses which device edge
 * points up; keeps `previous` when the phone is tilted or the reading is
 * ambiguous, so the text does not flip back and forth.
 */
export function uprightRotation(beta: number | null | undefined, gamma: number | null | undefined, previous: 0 | 90 | -90 = 0): 0 | 90 | -90 {
  if (typeof beta !== "number" || typeof gamma !== "number" || !Number.isFinite(beta) || !Number.isFinite(gamma)) return previous;
  const rad = Math.PI / 180;
  // Vertical components of the device x axis (right edge) and y axis (top edge).
  const upX = -Math.cos(beta * rad) * Math.sin(gamma * rad);
  const upY = Math.sin(beta * rad);
  const strongest = Math.max(Math.abs(upX), Math.abs(upY));
  if (strongest < 0.6) return previous;
  if (Math.abs(upY) >= Math.abs(upX)) return upY > 0 ? 0 : previous;
  return upX > 0 ? 90 : -90;
}
