import { meta } from "@/lib/games/dos-verdades-y-una-mentira/meta";
import { content } from "@/lib/games/dos-verdades-y-una-mentira/content";
import { getGame } from "@/lib/games";
import { listLink, situationLink } from "@/lib/editorial-links";
import AdPlacement from "../../../ad-placement";
import GamePage, { gameMetadata } from "../../../games-shared/game-page";
import RelatedReading from "../../../games-shared/related-reading";
import TwoTruthsGame from "./two-truths-game";

export const metadata = gameMetadata(meta);

const reading = [
  situationLink("juegos-para-romper-el-hielo"),
  ...listLink(getGame("conversaciones-a-dos")),
  { href: "/juegos-sin-material", label: "Juegos sin material para jugar con amigos" },
];

export default function Page() {
  return <GamePage game={meta} content={content} editorial={<>
    <AdPlacement position="after-faq" />
    <RelatedReading title="Más ideas para conoceros" links={reading} />
  </>}><TwoTruthsGame /></GamePage>;
}
