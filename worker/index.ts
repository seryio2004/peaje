import { PIN_FEED_PATHS, PIN_IMAGE_DIR } from "../lib/pins";
import { createMetricsWorker } from "./metrics";
import { PIN_ROBOTS, pinterestFeed } from "./pinterest";

export { Metrics } from "./metrics-store";

const metrics = createMetricsWorker();
const pinFeedSet = new Set<string>(PIN_FEED_PATHS);
type Bindings = Parameters<typeof metrics.fetch>[1] & { PINTEREST_START_DATE?: string };

const worker = {
  async fetch(request: Request, env: Bindings): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pinFeedSet.has(pathname)) return pinterestFeed(request, env.PINTEREST_START_DATE);
    if (!pathname.startsWith(PIN_IMAGE_DIR)) return metrics.fetch(request, env);

    const asset = await env.ASSETS.fetch(request);
    const image = new Response(asset.body, asset);
    image.headers.set("X-Robots-Tag", PIN_ROBOTS);
    return image;
  },
};

export default worker;
