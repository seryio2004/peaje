import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import type { Pin } from "../pins";
import { pinArt, type PinArt, type PinGround, type PinSample } from "./pin-content";
import { assertCovered, GameSymbol, loadShareFonts, SHARE_DOMAIN, SHARE_PALETTE as C } from "./share-card";
import { SYMBOL_SHAPES } from "./symbols";

/**
 * Pinterest pins (1000×1500, paleta «Verbena»). People meet them about 180 px
 * wide, so titles never go below 88 px here (16 px in the feed) and each pin
 * has one subject:
 *  - game: its symbol and name, plus what you do in one sentence.
 *  - list: the total and real entries on a sheet that reaches the bottom edge.
 *  - situation: the recommended games as a column of overlapping cards.
 * Flat colours only. Pinterest rounds the corners and puts its buttons on the
 * right, so text keeps to MARGIN and the domain sits bottom left.
 */
export const PIN_SIZE = { width: 1000, height: 1500 } as const;
const MARGIN = 72;
const INNER = PIN_SIZE.width - MARGIN * 2;
const FOOTER = 150;

const DISPLAY = { fontFamily: "Sansita", fontWeight: 800 } as const;
const GROUNDS: Record<PinGround, { background: string; text: string; symbol: string }> = {
  saffron: { background: C.card, text: C.cardInk, symbol: C.redDeep },
  petrol: { background: C.bg, text: C.ink, symbol: C.card },
  sky: { background: C.cardAlt, text: C.cardInk, symbol: C.bg },
  cream: { background: C.ink, text: C.cardInk, symbol: C.redDeep },
};

/** Advance in em, by groups of similar glyphs. Wide enough for Overpass 700; Sansita 800 runs a little narrower. */
function advance(text: string): number {
  return Array.from(text).reduce((sum, char) => sum
    + (/[ iíjlI.,:;!¡’]/.test(char) ? 0.3 : /[frtJ1¿?]/.test(char) ? 0.45 : /[mwMW%…]/.test(char) ? 0.96 : /[A-ZÁÉÍÓÚÑ«»]/.test(char) ? 0.7 : 0.62), 0);
}
/** Lines that `text` takes at `size`, or Infinity when a single word is wider than the column. */
function countLines(text: string, width: number, size: number): number {
  const words = text.split(" ").map(word => advance(word) * size);
  if (Math.max(...words) > width) return Infinity;
  let lines = 1, used = 0;
  for (const word of words) {
    const next = used === 0 ? word : used + 0.25 * size + word;
    if (next > width) { lines += 1; used = word; } else used = next;
  }
  return lines;
}
/** Largest size from `max` down to `min` whose lines fit. Satori lays text out but cannot shrink it to fit. */
function fitText(text: string, { max, min, width = INNER, lines }: { max: number; min: number; width?: number; lines: (size: number) => number }): number {
  let size = max;
  while (size > min && countLines(text, width, size) > lines(size)) size -= 2;
  return size;
}

function Title({ text, size, color }: { text: string; size: number; color: string }) {
  return <div style={{ display: "flex", ...DISPLAY, fontSize: size, lineHeight: 1, color, textWrap: "balance" }}>{text}</div>;
}
function Domain({ color, language }: { color: string; language?: string }) {
  return <div style={{ position: "absolute", left: MARGIN, bottom: 62, display: "flex", fontFamily: "Overpass", fontWeight: 700, fontSize: language ? 48 : 38, lineHeight: 1, color }}>{language ? language + " · " + SHARE_DOMAIN : SHARE_DOMAIN}</div>;
}
function Canvas({ background, children }: { background: string; children: ReactNode }) {
  return <div style={{ position: "relative", display: "flex", flexDirection: "column", width: "100%", height: "100%", background, fontFamily: "Overpass", overflow: "hidden" }}>{children}</div>;
}

const LINE_SIZE = 54;
const LINE_LEADING = 1.26;
function GamePin({ art }: { art: Extract<PinArt, { kind: "game" }> }) {
  const ground = GROUNDS[art.ground];
  const nameSize = fitText(art.name, { max: 200, min: 96, lines: size => size > 150 ? 2 : 3 });
  const copyHeight = countLines(art.name, INNER, nameSize) * nameSize + 34 + countLines(art.line, INNER, LINE_SIZE) * LINE_SIZE * LINE_LEADING;
  // The symbol takes the height the words leave. Wide ones (the arc, the waves) grow to the column instead.
  const { width, height } = SYMBOL_SHAPES[art.symbol] ?? { width: 1, height: 1 };
  const space = PIN_SIZE.height - FOOTER - MARGIN - 110 - copyHeight;
  const symbol = <div style={{ display: "flex", justifyContent: art.symbolFirst ? "flex-start" : "flex-end" }}>
    <GameSymbol symbol={art.symbol} size={Math.round(Math.min(720, space * Math.max(1, width / height)))} color={ground.symbol} />
  </div>;
  const copy = <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
    <Title text={art.name} size={nameSize} color={ground.text} />
    <div style={{ display: "flex", fontSize: LINE_SIZE, fontWeight: 600, lineHeight: LINE_LEADING, color: ground.text, textWrap: "pretty" }}>{art.line}</div>
  </div>;
  return <Canvas background={ground.background}>
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: PIN_SIZE.height - FOOTER, padding: `${MARGIN}px ${MARGIN}px 20px` }}>
      {art.symbolFirst ? symbol : copy}
      {art.symbolFirst ? copy : symbol}
    </div>
    <Domain color={ground.text} />
    <div style={{ position: "absolute", right: MARGIN, bottom: 60, display: "flex", fontSize: 38, fontWeight: 700, lineHeight: 1, color: ground.text }}>{art.players}</div>
  </Canvas>;
}

function Rows({ rows }: { rows: Extract<PinSample, { kind: "rows" }>["rows"] }) {
  const withNotes = rows.some(row => row.note);
  const size = Math.min(...rows.map(row => withNotes
    ? fitText(row.text, { max: 96, min: 64, lines: () => 1 })
    : fitText(row.text, { max: 76, min: 54, lines: () => rows.length > 2 ? 2 : 3 })));
  const noteSize = Math.min(...rows.map(row => fitText(row.note ?? "", { max: 52, min: 42, lines: () => 1 })));
  return <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
    {rows.map((row, index) => <div key={row.text} style={{ display: "flex", flexDirection: "column", flexGrow: 1, flexBasis: 0, justifyContent: "center", gap: 12, borderTop: index > 0 ? `4px solid ${C.cardInk}` : "none" }}>
      <div style={withNotes
        ? { display: "flex", ...DISPLAY, fontSize: size, lineHeight: 1 }
        : { display: "flex", fontSize: size, fontWeight: 700, lineHeight: 1.18, textWrap: "balance" }}>{row.text}</div>
      {row.note ? <div style={{ display: "flex", fontSize: noteSize, fontWeight: 600, lineHeight: 1.2 }}>{row.note}</div> : null}
    </div>)}
  </div>;
}

/** The game's two cards, edge to edge. Saffron and sky are the ones on the voting screen. */
function Versus({ options, cards }: Pick<Extract<PinSample, { kind: "versus" }>, "options" | "cards">) {
  const faces = cards.map(card => GROUNDS[card].background);
  const size = Math.min(...options.map(option => fitText(option.text, { max: 104, min: 72, lines: () => 3 })));
  return <div style={{ position: "relative", display: "flex", flexDirection: "column", flexGrow: 1 }}>
    {options.map((option, index) => <div key={option.text} style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18, flexGrow: 1, flexBasis: 0, padding: index === 0 ? `0 ${MARGIN}px` : `0 ${MARGIN}px 110px`, background: faces[index], color: C.cardInk }}>
      {option.label ? <div style={{ display: "flex", fontSize: 46, fontWeight: 700 }}>{option.label}</div> : null}
      <Title text={option.text} size={size} color={C.cardInk} />
    </div>)}
  </div>;
}

function Forbidden({ word, banned }: { word: string; banned: readonly string[] }) {
  return <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
    <Title text={word} size={fitText(word, { max: 190, min: 100, lines: () => 1 })} color={C.cardInk} />
    {banned.map(entry => <div key={entry} style={{ display: "flex", alignItems: "center", gap: 32 }}>
      <GameSymbol symbol="✕" size={52} />
      <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.15 }}>{entry}</div>
    </div>)}
  </div>;
}

/** Where the needle of each drawn scale points: it only shows that a clue can fall anywhere. */
const NEEDLES = [0.78, 0.24, 0.56];
function Scales({ scales }: { scales: Extract<PinSample, { kind: "scales" }>["scales"] }) {
  return <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-around" }}>
    {scales.map((scale, index) => <div key={scale.left} style={{ display: "flex", flexDirection: "column", gap: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", ...DISPLAY, fontSize: 80, lineHeight: 1 }}>
        <div style={{ display: "flex" }}>{scale.left}</div><div style={{ display: "flex" }}>{scale.right}</div>
      </div>
      <div style={{ position: "relative", display: "flex", alignItems: "center", height: 64 }}>
        <div style={{ display: "flex", width: "100%", height: 12, background: C.cardInk }} />
        <div style={{ position: "absolute", top: 0, left: Math.round(INNER * NEEDLES[index % NEEDLES.length]), width: 24, height: 64, background: C.redDeep }} />
      </div>
    </div>)}
  </div>;
}

function ListPin({ art, language }: { language?: string; art: Extract<PinArt, { kind: "list" }> }) {
  const { sample } = art;
  const sheet = sample.kind === "rows" && sample.sheet === "cream" ? C.ink : C.card;
  const accent = art.bold ? C.toneAtrevido : sheet === C.card ? C.ink : C.card;
  const titleSize = fitText(art.title, { max: art.count ? 108 : 132, min: 88, lines: () => art.count ? 2 : 3 });
  return <Canvas background={C.bg}>
    <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: `${MARGIN}px ${MARGIN}px 56px` }}>
      {art.count ? <div style={{ display: "flex", ...DISPLAY, fontSize: 290, lineHeight: 0.78, letterSpacing: -4, color: accent }}>{art.count}</div> : null}
      <Title text={art.title} size={titleSize} color={art.count ? C.ink : accent} />
    </div>
    {sample.kind === "versus" ? <Versus options={sample.options} cards={sample.cards} /> : <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: `44px ${MARGIN}px ${FOOTER}px`, background: sheet, color: C.cardInk }}>
      {sample.kind === "rows" ? <Rows rows={sample.rows} /> : null}
      {sample.kind === "forbidden" ? <Forbidden word={sample.word} banned={sample.banned} /> : null}
      {sample.kind === "scales" ? <Scales scales={sample.scales} /> : null}
    </div>}
    <Domain language={language} color={C.cardInk} />
  </Canvas>;
}

const STRIP = 176;
const LEAD_SIZE = 104;
/** Alternating faces keep the overlapping cards apart without borders or shadows. */
const FACES: Record<PinGround, readonly string[]> = {
  petrol: [C.card, C.ink], cream: [C.bg, C.card], sky: [C.card, C.ink], saffron: [C.bg, C.ink],
};
function SituationPin({ art, language }: { language?: string; art: Extract<PinArt, { kind: "situation" }> }) {
  const ground = GROUNDS[art.ground];
  const top = PIN_SIZE.height - FOOTER - STRIP * art.games.length;
  const nameWidth = INNER - 190;
  return <Canvas background={ground.background}>
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, height: top, padding: `24px ${MARGIN}px 0` }}>
      <Title text={art.lead} size={LEAD_SIZE} color={ground.text} />
      <Title text={art.topic} size={fitText(art.topic, { max: 210, min: 110, lines: size => /^\d/.test(art.topic) ? 1 : Math.floor((top - LEAD_SIZE - MARGIN - 40) / size) })} color={ground.text} />
    </div>
    {art.games.map((game, index) => {
      const face = FACES[art.ground][index % 2];
      const dark = face === C.bg;
      return <div key={game.name} style={{ position: "absolute", left: 36, top: top + STRIP * index, width: PIN_SIZE.width - 72, height: 600, display: "flex", borderRadius: "44px 44px 0 0", background: face, color: dark ? C.ink : C.cardInk }}>
        <div style={{ display: "flex", alignItems: "center", height: STRIP, paddingLeft: 40 }}>
          <div style={{ display: "flex", width: 100, marginRight: 36, justifyContent: "center" }}><GameSymbol symbol={game.symbol} size={92} color={dark ? C.card : C.redDeep} /></div>
          <Title text={game.name} size={fitText(game.name, { width: nameWidth, max: 92, min: 58, lines: () => 1 })} color={dark ? C.ink : C.cardInk} />
        </div>
      </div>;
    })}
    <Domain language={language} color={FACES[art.ground][(art.games.length - 1) % 2] === C.bg ? C.ink : C.cardInk} />
  </Canvas>;
}

/** Every text an image draws, for the glyph check. */
export function pinTexts(art: PinArt): string[] {
  if (art.kind === "game") return [art.name, art.line, art.players];
  if (art.kind === "situation") return [art.lead, art.topic, ...art.games.map(game => game.name)];
  const { sample } = art;
  return [art.title, ...(sample.kind === "rows" ? sample.rows.flatMap(row => [row.text, row.note ?? ""])
    : sample.kind === "versus" ? sample.options.flatMap(option => [option.text, option.label ?? ""])
      : sample.kind === "forbidden" ? [sample.word, ...sample.banned]
        : sample.scales.flatMap(scale => [scale.left, scale.right]))];
}

export async function pinterestCardResponse(pin: Pin): Promise<ImageResponse> {
  const art = pinArt(pin);
  for (const text of pinTexts(art)) assertCovered(text, `pin ${pin.slug}`);
  const language = pin.language === "en" ? "English" : art.kind === "list" && !pin.path.startsWith("/juegos/") ? "Español" : undefined;
  const card = art.kind === "game" ? <GamePin art={art} /> : art.kind === "list" ? <ListPin language={language} art={art} /> : <SituationPin language={language} art={art} />;
  return new ImageResponse(card, { ...PIN_SIZE, fonts: await loadShareFonts() });
}
