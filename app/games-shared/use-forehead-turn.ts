"use client";
import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";
import { useCountdown } from "./countdown";
import { COUNTDOWN_SECONDS, gestureResult, INITIAL_STATE, reduce, type Result } from "@/lib/games/en-la-frente/logic";
import { calibrate, createTiltState, pitchFromOrientation, updateTilt, uprightRotation, type TiltState } from "@/lib/games/en-la-frente/tilt";
import { enterImmersive, exitImmersive, keepScreenOn, motionNeedsPrompt, requestMotionAccess, type MotionAccess } from "../(es)/juegos/en-la-frente/device";
import { foreheadSounds, unlockAudio, vibrate } from "./sound";

/** How long the green/amber flash stays after each answer. */
const FEEDBACK_MS = 650;

function subscribePortrait(onChange: () => void) {
  const query = window.matchMedia("(orientation: portrait)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const isPortrait = () => window.matchMedia("(orientation: portrait)").matches;

/** Turn controls shared by En la frente and Heads Up. */
export function useForeheadTurn() {
  const [state, dispatch] = useReducer(reduce, INITIAL_STATE);
  const [useTilt, setUseTilt] = useState(true);
  const [sound, setSound] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [motion, setMotion] = useState<MotionAccess>("unknown");
  const [sensorSeen, setSensorSeen] = useState(false);
  const [rotation, setRotation] = useState<0 | 90 | -90>(0);
  const [count, setCount] = useState(COUNTDOWN_SECONDS);
  const [finished, setFinished] = useState(false);
  const portrait = useSyncExternalStore(subscribePortrait, isPortrait, () => false);

  const rootRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(state.phase);
  const tiltRef = useRef<TiltState>(createTiltState());
  const samplesRef = useRef<number[]>([]);
  const releaseWakeRef = useRef<() => void>(() => undefined);
  const pausedByHideRef = useRef(false);

  const { phase } = state;
  const onStage = phase === "countdown" || phase === "playing" || phase === "feedback";
  const listening = onStage && useTilt && motion === "granted";
  const player = state.players[state.turn] ?? "";

  const timer = useCountdown(state.settings.seconds * 1000, {
    onEnd: () => {
      if (sound) foreheadSounds.timeUp();
      if (vibration) vibrate([200, 100, 400]);
      dispatch({ type: "end", timeUp: true });
    },
  });
  const { start: startTimer, pause: pauseTimer, reset: resetTimer, running } = timer;

  useEffect(() => { phaseRef.current = phase; }, [phase]);

  // Answer from any source (tilt, touch, keyboard). The ref blocks a second answer before React re-renders.
  const answer = useCallback((result: Result) => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "feedback";
    dispatch({ type: "answer", result });
    if (sound) (result === "acierto" ? foreheadSounds.hit : foreheadSounds.pass)();
    if (vibration) vibrate(result === "acierto" ? 70 : [30, 50, 30]);
  }, [sound, vibration]);

  const endTurn = useCallback(() => { pauseTimer(); dispatch({ type: "end", timeUp: false }); }, [pauseTimer]);

  // 3-second countdown, then the first word and the clock.
  useEffect(() => {
    if (phase !== "countdown") return;
    let left = COUNTDOWN_SECONDS;
    const id = window.setInterval(() => {
      left -= 1;
      setCount(left);
      if (left > 0) { if (sound) foreheadSounds.tick(); return; }
      window.clearInterval(id);
      tiltRef.current = createTiltState(calibrate(samplesRef.current));
      if (sound) foreheadSounds.go();
      dispatch({ type: "go" });
      resetTimer(state.settings.seconds * 1000);
      startTimer();
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, sound, resetTimer, startTimer, state.settings.seconds]);

  // Feedback flash, then the next word.
  useEffect(() => {
    if (phase !== "feedback") return;
    const id = window.setTimeout(() => dispatch({ type: "next" }), FEEDBACK_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  // Tilt sensor: only while a turn is on screen. Readings stay in memory and are discarded.
  useEffect(() => {
    if (!listening) return;
    const onOrientation = (event: DeviceOrientationEvent) => {
      const pitch = pitchFromOrientation(event.beta, event.gamma);
      if (pitch === null) return;
      setSensorSeen(true);
      setRotation(previous => uprightRotation(event.beta, event.gamma, previous));
      if (phaseRef.current === "countdown") { samplesRef.current.push(pitch); return; }
      const result = updateTilt(tiltRef.current, { beta: event.beta, gamma: event.gamma, time: event.timeStamp });
      tiltRef.current = result.state;
      if (result.gesture) answer(gestureResult(result.gesture));
    };
    window.addEventListener("deviceorientation", onOrientation);
    return () => window.removeEventListener("deviceorientation", onOrientation);
  }, [listening, answer]);

  // Keep keyboard navigation inside the turn overlay while it covers the page.
  useEffect(() => {
    if (!onStage) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Tab" && !event.altKey && !event.ctrlKey && !event.metaKey) {
        const stage = stageRef.current;
        if (!stage) return;
        const buttons = stage.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const focused = document.activeElement;
        const outside = focused === stage || !stage.contains(focused);
        if (outside || focused === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
        return;
      }
      if (event.key === "Escape") { event.preventDefault(); endTurn(); return; }
      if (phaseRef.current !== "playing") return;
      if (event.key === "ArrowDown") { event.preventDefault(); answer("acierto"); }
      if (event.key === "ArrowUp") { event.preventDefault(); answer("paso"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStage, answer, endTurn]);

  // While on stage: no page scroll, screen kept on, clock paused if the page is hidden (a call, another app).
  useEffect(() => {
    if (!onStage) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stageRef.current?.focus();
    const onVisibility = () => {
      if (document.visibilityState === "hidden" && phaseRef.current !== "countdown") { pausedByHideRef.current = true; pauseTimer(); return; }
      if (document.visibilityState === "visible") {
        void keepScreenOn().then(release => { releaseWakeRef.current(); releaseWakeRef.current = release; });
        if (pausedByHideRef.current) { pausedByHideRef.current = false; startTimer(); }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [onStage, pauseTimer, startTimer]);

  // Leaving the stage: release the screen, exit full screen and the orientation lock.
  useEffect(() => {
    if (onStage) return;
    releaseWakeRef.current();
    releaseWakeRef.current = () => undefined;
    exitImmersive();
  }, [onStage]);
  useEffect(() => () => { releaseWakeRef.current(); exitImmersive(); }, []);

  // Last five seconds: a short tick per second.
  const secondsLeft = Math.ceil(timer.remaining / 1000);
  useEffect(() => {
    if (sound && phase === "playing" && running && secondsLeft <= 5 && secondsLeft > 0) foreheadSounds.tick();
  }, [secondsLeft, phase, running, sound]);

  useEffect(() => { if (!onStage) focusRef.current?.focus(); }, [phase, onStage, finished]);

  const startTurn = async () => {
    if (sound) unlockAudio();
    samplesRef.current = [];
    setCount(COUNTDOWN_SECONDS);
    let access = motion;
    if (useTilt && access === "unknown") {
      if (motionNeedsPrompt()) {
        // iOS: the permission prompt must come straight from this tap. Full screen is not available on iPhone anyway.
        access = await requestMotionAccess();
      } else {
        void enterImmersive(rootRef.current);
        access = await requestMotionAccess();
      }
      setMotion(access);
    } else {
      void enterImmersive(rootRef.current);
    }
    void keepScreenOn().then(release => { releaseWakeRef.current(); releaseWakeRef.current = release; });
    dispatch({ type: "countdown" });
  };

  return {
    state, dispatch, phase, player, finished, setFinished, rootRef, stageRef, focusRef, timer,
    useTilt, setUseTilt, sound, setSound, vibration, setVibration, motion, sensorSeen, rotation, portrait,
    count, startTurn, endTurn, answer,
  };
}
