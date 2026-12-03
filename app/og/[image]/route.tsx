import { GAMES, giftDraw, formatPlayers } from "@/lib/games";
import { gameShareImagePath } from "@/lib/seo";
import { shareCardResponse } from "@/lib/og/share-card";

/**
 * One share image per game, `/og/<slug>.png`, prerendered by `next build`
 * (static export writes out/og/<slug>.png). Linked from og:image and
 * twitter:image of the game page and its lists (lib/seo.ts).
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...GAMES, giftDraw].map(game => ({ image: gameShareImagePath(game.slug).split("/").pop()! }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const game = [...GAMES, giftDraw].find(candidate => gameShareImagePath(candidate.slug).endsWith("/" + image));
  if (!game) return new Response("Not found", { status: 404 });
  return shareCardResponse({ name: game.name, symbol: game.symbol, players: formatPlayers(game) });
}
