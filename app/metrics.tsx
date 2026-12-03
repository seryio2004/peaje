import { siteConfig } from "@/lib/config";
import { METRICS_SCRIPT } from "@/lib/metrics-client";
import MetricsNavigation from "./metrics-navigation";

export default function Metrics() {
  if (siteConfig.environment !== "production") return null;
  return <>
    <script dangerouslySetInnerHTML={{ __html: METRICS_SCRIPT }} />
    <MetricsNavigation />
  </>;
}
