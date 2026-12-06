import { recordGameMetric } from "./metrics-client";

/** One in-memory lifecycle per mounted game. A replay explicitly starts another match. */
export function createMatchMetrics(slug: string) {
  let playing = false;

  function emit(event: "game_start" | "game_end") {
    try {
      recordGameMetric(event, slug);
    } catch { /* Measurement must not interrupt play. */ }
  }

  return {
    start() {
      playing = true;
      emit("game_start");
    },
    resume() {
      playing = true;
    },
    finish() {
      if (!playing) return;
      playing = false;
      emit("game_end");
    },
  };
}
