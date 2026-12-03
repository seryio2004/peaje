import assert from "node:assert/strict";
import test from "node:test";
import { GAMES, giftDraw, formatPlayers, gamePath } from "../lib/games";
import { gameShareImagePath, pageMetadata, shareImage } from "../lib/seo";
import { SITE_PATHS } from "../lib/site-routes";
import { OG_FONT_CHARSET, SHARE_IMAGE_SIZE, assertCovered, shareCardResponse, shareCardTexts } from "../lib/og/share-card";
import { SYMBOL_SHAPES } from "../lib/og/symbols";

const sharePages = [...GAMES, giftDraw];
const cardOf = (game: (typeof sharePages)[number]) => ({ name: game.name, symbol: game.symbol, players: formatPlayers(game) });

test("game pages, their lists and the gift draw share the game's own image; other pages keep the site image", () => {
  for (const path of SITE_PATHS) {
    const image = shareImage(path);
    const game = sharePages.find(candidate => path === gamePath(candidate.slug) || path.startsWith(gamePath(candidate.slug) + "/"));
    assert.equal(image.url.endsWith(game ? gameShareImagePath(game.slug) : "/share-image.png"), true, path + " → " + image.url);
    assert.equal(image.width, 1200); assert.equal(image.height, 630); assert.ok(image.alt.length > 20);
    const metadata = pageMetadata(path);
    assert.deepEqual(metadata.openGraph?.images, [image], path);
    assert.deepEqual(metadata.twitter?.images, [image.url], path);
  }
  assert.equal(shareImage("/juegos/yo-nunca").alt, "Yo nunca, de 3 a 12+ jugadores: se juega con un solo móvil en El Peaje");
  assert.equal(shareImage("/juegos/yo-nunca/frases").url, shareImage("/juegos/yo-nunca").url);
  assert.equal(shareImage("/juegos-para-2-personas").url.endsWith("/share-image.png"), true);
});

test("share cards draw only glyphs bundled in lib/og (no remote fonts or emoji at build time)", () => {
  for (const game of sharePages) {
    assert.ok(SYMBOL_SHAPES[game.symbol] || Array.from(game.symbol).every(char => OG_FONT_CHARSET.includes(char)), game.slug + ": add «" + game.symbol + "» to lib/og/symbols.ts");
    for (const text of shareCardTexts(cardOf(game))) assert.doesNotThrow(() => assertCovered(text, game.slug));
  }
  assert.throws(() => assertCovered("Juego ☃", "test"), /☃/);
});

test("every dedicated share image is a 1200×630 PNG under 80 KB", async () => {
  for (const game of sharePages) {
    const png = Buffer.from(await (await shareCardResponse(cardOf(game))).arrayBuffer());
    assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", game.slug);
    assert.equal(png.readUInt32BE(16), SHARE_IMAGE_SIZE.width); assert.equal(png.readUInt32BE(20), SHARE_IMAGE_SIZE.height);
    assert.ok(png.length < 80 * 1024, `${game.slug}: ${(png.length / 1024).toFixed(1)} KB`);
  }
});
