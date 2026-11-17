import { meta } from "@/lib/games/en-la-onda/meta";
import { content } from "@/lib/games/en-la-onda/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import EnLaOndaGame from "./en-la-onda-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: pista, aguja y diana">
    <EnLaOndaGame />
  </GamePage>;
}
