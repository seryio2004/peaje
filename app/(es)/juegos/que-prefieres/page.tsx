import { meta } from "@/lib/games/que-prefieres/meta";
import { content } from "@/lib/games/que-prefieres/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import QuePrefieresGame from "./que-prefieres-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: elegid bando">
    <QuePrefieresGame />
  </GamePage>;
}
