import { meta } from "@/lib/games/paranoia/meta";
import { content } from "@/lib/games/paranoia/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import ParanoiaGame from "./paranoia-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: lee, nombra y lanza la moneda">
    <ParanoiaGame />
  </GamePage>;
}
