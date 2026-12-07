import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SYMBOL_SHAPES } from "./symbols";

/**
 * Share image of one game (1200×630, «Neón de previa», paleta «Verbena»): petrol table, saffron card
 * in the middle with the game's symbol, name, players and «Se juega con un
 * solo móvil», and the El Peaje brand on the left. Everything that matters sits
 * in the central 640 px so the square crop of WhatsApp's small preview still
 * shows it. Flat colours only (no gradients, glows or emoji), one red accent
 * (the symbol), which also keeps each PNG well under 80 KB.
 *
 * Rendered at build time by app/og/[image]/route.tsx. Fonts are local static
 * subsets of the site's fonts (lib/og/fonts/README.md): text with a character
 * outside OG_FONT_CHARSET throws instead of letting next/og fetch Google Fonts.
 */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** Characters the font subsets contain. Keep in sync with lib/og/fonts/README.md. */
export const OG_FONT_CHARSET = Array.from({ length: 0x7f - 0x20 }, (_, index) => String.fromCharCode(0x20 + index)).join("")
  + "ÁÉÍÓÚÜÑáéíóúüñ¿¡«»·–—’…×";

export const SHARE_TAGLINE = "Se juega con un solo móvil";
export const SHARE_BRAND = "El Peaje";
export const SHARE_DOMAIN = "elpejae.com";

export type ShareCardData = { name: string; symbol: string; players: string };

/** Throws when a text would need a glyph the local fonts lack (next/og would fetch it). */
export function assertCovered(text: string, where: string): void {
  const missing = [...new Set(Array.from(text).filter(char => !OG_FONT_CHARSET.includes(char)))];
  if (missing.length > 0) throw new Error(`Share image: ${where} uses characters outside lib/og fonts: ${missing.join(" ")}`);
}
/** Every text a card draws, for the coverage check and tests. */
export function shareCardTexts(data: ShareCardData): string[] {
  return [data.name, data.players, SHARE_TAGLINE, SHARE_BRAND, SHARE_DOMAIN, "P", ...(SYMBOL_SHAPES[data.symbol] ? [] : [data.symbol])];
}

/**
 * Tokens of app/globals.css (Satori cannot read CSS variables). One red accent:
 * the game's symbol. No mood colours, gradients or glows (interfaz-sin-slop).
 */
const C = {
  bg: "#0b2a30", surface: "#113942", surface2: "#184a54", lineStrong: "#2a5c66", ink: "#fcebc8", muted: "#a8c6c1",
  card: "#f6bd2f", cardInk: "#1c1400", cardSoft: "#3a2a04", redDeep: "#b3200f",
  cardAlt: "#7fd0ee", toneAtrevido: "#ff8db4",
} as const;

export { C as SHARE_PALETTE };

const fontFiles = [
  { name: "Bricolage Grotesque", file: "bricolage-800.ttf", weight: 800 },
  { name: "Inter", file: "inter-600.ttf", weight: 600 },
  { name: "Inter", file: "inter-700.ttf", weight: 700 },
  { name: "JetBrains Mono", file: "jetbrains-mono-700.ttf", weight: 700 },
] as const;
let fontsPromise: Promise<{ name: string; data: Buffer; weight: 600 | 700 | 800; style: "normal" }[]> | undefined;
export function loadShareFonts() {
  fontsPromise ??= Promise.all(fontFiles.map(async font => ({
    name: font.name, weight: font.weight, style: "normal" as const,
    data: await readFile(join(process.cwd(), "lib/og/fonts", font.file)),
  })));
  return fontsPromise;
}

/** Names longer than 12 characters wrap to two lines, so they get a smaller size and symbol. */
function nameLayout(name: string): { fontSize: number; symbolSize: number } {
  if (name.length <= 9) return { fontSize: 112, symbolSize: 128 };
  if (name.length <= 12) return { fontSize: 96, symbolSize: 128 };
  return { fontSize: 80, symbolSize: 104 };
}

export function GameSymbol({ symbol, size, color = C.redDeep }: { symbol: string; size: number; color?: string }) {
  const shape = SYMBOL_SHAPES[symbol];
  if (!shape) return <div style={{ display: "flex", height: size, alignItems: "center", color, fontFamily: "Bricolage Grotesque", fontSize: size * 1.12, fontWeight: 800, lineHeight: 1 }}>{symbol}</div>;
  const scale = size / Math.max(shape.width, shape.height);
  return <svg width={Math.round(shape.width * scale)} height={Math.round(shape.height * scale)} viewBox={`0 0 ${shape.width} ${shape.height}`}>
    {shape.paths.map(path => <path key={path} d={path} fill={color} />)}
  </svg>;
}

function PhoneIcon() {
  return <svg width="26" height="40" viewBox="0 0 26 40">
    <rect x="2" y="2" width="22" height="36" rx="5" fill="none" stroke={C.cardSoft} strokeWidth="4" />
    <rect x="9" y="31" width="8" height="3" rx="1.5" fill={C.cardSoft} />
  </svg>;
}

/** A tilted card of the deck behind the main one: flat surface, visible edge. */
function BackCard({ rotate, left }: { rotate: number; left: number }) {
  return <div style={{ position: "absolute", top: 70, left, width: 560, height: 500, borderRadius: 36, border: `4px solid ${C.lineStrong}`, background: C.surface, transform: `rotate(${rotate}deg)` }} />;
}

export function ShareCard({ name, symbol, players }: ShareCardData) {
  const layout = nameLayout(name);
  return <div style={{ position: "relative", display: "flex", width: "100%", height: "100%", background: C.bg, fontFamily: "Inter" }}>
    <BackCard rotate={-11} left={250} />
    <BackCard rotate={10} left={390} />

    {/* Brand, left column */}
    <div style={{ position: "absolute", left: 44, top: 44, display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ display: "flex", width: 54, height: 54, borderRadius: 14, border: `3px solid ${C.lineStrong}`, background: C.surface2, color: C.ink, alignItems: "center", justifyContent: "center", fontFamily: "Bricolage Grotesque", fontSize: 36, fontWeight: 800 }}>P</div>
      <div style={{ display: "flex", color: C.ink, fontFamily: "Bricolage Grotesque", fontSize: 38, fontWeight: 800, letterSpacing: -1 }}>{SHARE_BRAND}</div>
    </div>
    <div style={{ position: "absolute", right: 44, bottom: 40, display: "flex", color: C.muted, fontFamily: "JetBrains Mono", fontSize: 24, fontWeight: 700, letterSpacing: 1 }}>{SHARE_DOMAIN}</div>

    {/* Main saffron card, centred */}
    <div style={{ position: "absolute", left: 280, top: 34, width: 640, height: 562, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "40px 40px 38px", borderRadius: 40, background: C.card, color: C.cardInk }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexGrow: 1, justifyContent: "center", gap: 22 }}>
        <GameSymbol symbol={symbol} size={layout.symbolSize} />
        <div style={{ display: "flex", textAlign: "center", justifyContent: "center", fontFamily: "Bricolage Grotesque", fontSize: layout.fontSize, fontWeight: 800, lineHeight: 1, letterSpacing: -2.5, color: C.cardInk, maxWidth: 560 }}>{name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", padding: "10px 26px 12px", borderRadius: 999, background: C.cardInk, color: C.ink, fontSize: 36, fontWeight: 700 }}>{players}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: C.cardSoft, fontSize: 32, fontWeight: 600 }}><PhoneIcon />{SHARE_TAGLINE}</div>
      </div>
    </div>
  </div>;
}

export async function shareCardResponse(data: ShareCardData): Promise<ImageResponse> {
  for (const text of shareCardTexts(data)) assertCovered(text, `«${data.name}»`);
  return new ImageResponse(<ShareCard {...data} />, { ...SHARE_IMAGE_SIZE, fonts: await loadShareFonts() });
}
