import assert from "node:assert/strict";
import test from "node:test";
import { calibrate, createTiltState, DEFAULT_TILT, pitchFromOrientation, updateTilt, uprightRotation, type Gesture, type TiltConfig, type TiltState } from "./tilt";

const close = (actual: number | null, expected: number, epsilon = 0.5) => assert.ok(actual !== null && Math.abs(actual - expected) < epsilon, `${actual} ≈ ${expected}`);
const RAW: TiltConfig = { ...DEFAULT_TILT, smoothing: 1 };

/** Landscape on the forehead: beta ≈ 0, |gamma| = 90 is upright. Tilting the screen down moves beta to ±180. */
function landscape(pitch: number, side: 1 | -1 = 1): { beta: number; gamma: number } {
  // Screen facing up (pitch > 0): beta 0, |gamma| = 90 − pitch. Facing down: beta 180, |gamma| = 90 + pitch.
  return pitch >= 0 ? { beta: 0, gamma: side * (90 - pitch) } : { beta: 180, gamma: side * (90 + pitch) };
}

function run(pitches: readonly number[], config = RAW, start: TiltState = createTiltState(), stepMs = 100): { gestures: (Gesture | null)[]; state: TiltState } {
  let state = start;
  const gestures = pitches.map((pitch, index) => {
    const result = updateTilt(state, { ...landscape(pitch), time: index * stepMs }, config);
    state = result.state;
    return result.gesture;
  });
  return { gestures, state };
}

test("pitch: same angle in portrait and both landscapes", () => {
  close(pitchFromOrientation(0, 0), 90);
  close(pitchFromOrientation(180, 0), -90);
  close(pitchFromOrientation(90, 0), 0);
  close(pitchFromOrientation(0, 90), 0);
  close(pitchFromOrientation(0, -90), 0);
  close(pitchFromOrientation(0, 50), 40);
  close(pitchFromOrientation(0, -50), 40);
  close(pitchFromOrientation(180, 50), -40);
  close(pitchFromOrientation(-180, -50), -40);
  close(pitchFromOrientation(45, 0), 45);
  close(pitchFromOrientation(135, 0), -45);
  assert.equal(pitchFromOrientation(null, 10), null);
  assert.equal(pitchFromOrientation(10, undefined), null);
  assert.equal(pitchFromOrientation(Number.NaN, 0), null);
});

test("detector: down = abajo, up = arriba, once per tilt", () => {
  assert.deepEqual(run([0, -10, -45, -60, -50]).gestures, [null, null, "abajo", null, null]);
  assert.deepEqual(run([0, 15, 45, 70]).gestures, [null, null, "arriba", null]);
});

test("detector: must return to neutral before the next gesture (no double fire)", () => {
  // Down, stays in the dead zone (−30) and goes down again: one gesture only.
  assert.deepEqual(run([0, -50, -30, -55, -60]).gestures, [null, "abajo", null, null, null]);
  // Down, back to neutral, then up: two gestures.
  assert.deepEqual(run([0, -50, -5, 0, 50], RAW, createTiltState(), 400).gestures, [null, "abajo", null, null, "arriba"]);
  // Straight from down to up without passing through neutral: no second gesture.
  assert.deepEqual(run([0, -50, 50]).gestures, [null, "abajo", null]);
});

test("detector: not armed until the phone is upright (flat in the hand does not fire)", () => {
  assert.deepEqual(run([85, 80, 70]).gestures, [null, null, null]);
  assert.deepEqual(run([85, 10, 60]).gestures, [null, null, "arriba"]);
});

test("detector: cooldown blocks a second gesture that comes too fast", () => {
  const fast = run([0, -50, 0, 50], RAW, createTiltState(), 150);
  assert.deepEqual(fast.gestures, [null, "abajo", null, null], "300 ms later is inside the 700 ms cooldown");
  const slow = run([0, -50, 0, 50], RAW, createTiltState(), 400);
  assert.deepEqual(slow.gestures, [null, "abajo", null, "arriba"]);
});

test("detector: thresholds are relative to the calibrated baseline", () => {
  // Player holds the phone slightly face-down (−20). −45 is only 25° away: no gesture.
  assert.deepEqual(run([-20, -45], RAW, createTiltState(-20)).gestures, [null, null]);
  assert.deepEqual(run([-20, -65], RAW, createTiltState(-20)).gestures, [null, "abajo"]);
  // From that baseline, upright (0) is 20° up and does not count as «arriba».
  assert.deepEqual(run([-20, 0, 15], RAW, createTiltState(-20)).gestures, [null, null, null]);
});

test("detector: smoothing ignores a single-sample spike", () => {
  const { gestures } = run([0, 0, -60, 0, 0], DEFAULT_TILT);
  assert.deepEqual(gestures, [null, null, null, null, null]);
});

test("detector: invalid readings change nothing", () => {
  const state = createTiltState();
  const result = updateTilt(state, { beta: null, gamma: null, time: 0 });
  assert.equal(result.state, state);
  assert.equal(result.gesture, null);
});

test("calibrate: median of the countdown, 0 when missing or not upright", () => {
  assert.equal(calibrate([]), 0);
  assert.equal(calibrate([-10, -12, 50, -11]), -10.5);
  assert.equal(calibrate([5, 6, 7]), 6);
  assert.equal(calibrate([80, 85, 82]), 0, "flat in a hand is not a baseline");
  assert.equal(calibrate([Number.NaN, 4]), 4);
});

test("upright rotation: which edge points up, sticky when ambiguous", () => {
  assert.equal(uprightRotation(90, 0), 0, "portrait upright");
  assert.equal(uprightRotation(0, -90), 90, "right edge up → rotate text clockwise");
  assert.equal(uprightRotation(0, 90), -90, "left edge up");
  assert.equal(uprightRotation(0, 0, 90), 90, "flat: keep previous");
  assert.equal(uprightRotation(null, null, -90), -90);
  assert.equal(uprightRotation(-90, 0, 90), 90, "upside-down portrait keeps the last landscape");
});
