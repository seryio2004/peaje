import { useEffect, useState } from "react";
import { createMatchMetrics } from "@/lib/match-metrics";

/** Call start from a start action, and pass the game's closing state. */
export function useMatchMetrics(slug: string, finished: boolean) {
  const [metrics] = useState(() => createMatchMetrics(slug));

  useEffect(() => {
    if (finished) metrics.finish();
  }, [finished, metrics]);

  return metrics;
}
