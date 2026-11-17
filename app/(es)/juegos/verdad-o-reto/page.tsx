import { meta } from "@/lib/games/verdad-o-reto/meta";
import { content } from "@/lib/games/verdad-o-reto/content";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import VerdadORetoGame from "./verdad-o-reto-game";

export const metadata = gameMetadata(meta);

export default function Page() {
  return <GamePage game={meta} content={content} playZoneTitle="Juega ahora: el móvil sortea">
    <VerdadORetoGame />
  </GamePage>;
}
