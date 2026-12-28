import assert from "node:assert/strict";
import test from "node:test";
import { GAMES, giftDraw, gamePath, playHref, relatedGames, formatPlayers } from "../lib/games";
import { gameListStructuredData, gamePageStructuredData, shareImage, siteUrl } from "../lib/seo";
import { SITE_PAGES } from "../lib/site-routes";

const BANNED = /alcohol|beber|bebid|trago|chupito|cerveza|borrach|drink|trink|boire|boisson|álcool|alkohol|alcool|\bcopas?\b|sorbo|brindis/i;
const titleOf = (title: string) => title.includes("El Peaje") ? title : title + " | El Peaje";

test("the catalog has the planned games with valid, unique metadata", () => {
  assert.deepEqual(GAMES.map(game => game.slug), ["el-peaje", "el-impostor", "yo-nunca", "quien-es-mas-probable", "que-prefieres", "verdad-o-reto", "palabras-prohibidas", "la-bomba", "mayor-o-menor", "tres-en-cinco", "en-la-frente", "en-la-onda", "paranoia", "dimelo-sin-decirmelo", "conversaciones-a-dos", "adivina-el-dibujo", "dos-verdades-y-una-mentira", "concurso-de-disfraces"]);
  assert.equal(GAMES.find(game => game.slug === "el-peaje")?.status, "playable");
  const titles = new Set<string>(), descriptions = new Set<string>(), h1s = new Set<string>();
  for (const game of GAMES) {
    assert.match(game.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(game.players.min >= 1);
    assert.ok(game.players.max === null || game.players.max >= game.players.min);
    assert.ok(game.players.ideal[0] >= game.players.min && game.players.ideal[0] <= game.players.ideal[1]);
    assert.ok(game.players.max === null || game.players.ideal[1] <= game.players.max);
    assert.ok(game.tones.length > 0 && game.durations.length > 0);
    assert.ok(game.minutes[0] > 0 && game.minutes[0] <= game.minutes[1]);
    assert.ok(titleOf(game.seo.title).length <= 60, game.slug + " title too long");
    assert.ok(game.seo.description.length >= 110 && game.seo.description.length <= 165, game.slug + " description length " + game.seo.description.length);
    for (const text of [game.name, game.summary, game.seo.title, game.seo.description, game.seo.h1]) assert.ok(!BANNED.test(text), game.slug + ": " + text);
    assert.ok(!titles.has(game.seo.title) && !descriptions.has(game.seo.description) && !h1s.has(game.seo.h1));
    titles.add(game.seo.title); descriptions.add(game.seo.description); h1s.add(game.seo.h1);
    for (const slug of game.related ?? []) assert.ok(GAMES.some(other => other.slug === slug && other.slug !== game.slug), game.slug + " related " + slug);
    for (const page of game.contentPages ?? []) assert.match(page.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(formatPlayers(game).includes("jugador"));
  }
});

test("every game and content page is registered as a route with its own metadata", () => {
  for (const game of GAMES) {
    const entry = SITE_PAGES[gamePath(game.slug)];
    assert.equal(entry?.title, game.seo.title);
    assert.equal(entry?.parent, "/juegos");
    for (const page of game.contentPages ?? []) assert.equal(SITE_PAGES[`/juegos/${game.slug}/${page.slug}`]?.parent, gamePath(game.slug));
    assert.ok(playHref(game).startsWith("/"));
    const related = relatedGames(game);
    assert.equal(related.length, 3);
    assert.ok(!related.includes(game));
  }
});

test("the gift draw keeps its public route and application schema outside the game lists", () => {
  const path = gamePath(giftDraw.slug);
  assert.equal(SITE_PAGES[path]?.title, giftDraw.seo.title);
  assert.ok(shareImage(path).url.endsWith("/og/amigo-invisible.png"));
  assert.equal(gamePageStructuredData(giftDraw)["@graph"].at(-1)?.["@type"], "WebApplication");
  for (const listPath of ["/", "/juegos"] as const) {
    assert.ok(gameListStructuredData(listPath).itemListElement.every(item => item.url !== siteUrl(path)));
  }
});

test("the content of every game is free of banned topics", async () => {
  for (const game of [...GAMES, giftDraw]) {
    const { content } = await import(`../lib/games/${game.slug}/content`);
    assert.ok(content.rules.length >= 3 && content.faqs.length >= 3, game.slug);
    assert.ok(!BANNED.test(JSON.stringify(content)), game.slug + " content mentions a banned topic");
  }
});

test("Conversaciones a dos appears in recommendations, the sitemap in production and related games", async () => {
  const { recommend } = await import("../lib/recommender");
  const { nextGames } = await import("../lib/games/shared/next-games");
  const { siteConfig } = await import("../lib/config");
  const { default: sitemap } = await import("../app/sitemap");
  const slug = "conversaciones-a-dos";
  const path = gamePath(slug);
  const listPath = `${path}/preguntas` as const;
  const criteria = { players: 2, tone: "tranquilo", time: "rapido" } as const;

  assert.ok(recommend(criteria).find(entry => entry.game.slug === slug)?.exact);
  assert.ok(nextGames({ current: "que-prefieres", players: 2, tones: "tranquilo" }).some(game => game.slug === slug));
  assert.ok(nextGames({ current: slug, players: 2, tones: "tranquilo" }).every(game => game.slug !== slug));
  assert.equal(shareImage(listPath).url, shareImage(path).url);
  if (siteConfig.environment === "production") {
    const urls = sitemap().map(entry => entry.url);
    assert.ok(urls.includes(siteUrl(path)));
    assert.ok(urls.includes(siteUrl(listPath)));
  }
});

test("the English recommender ranks the eleven English games and their registered lists", async () => {
  const { ENGLISH_GAME_SLUGS, englishGameRoute } = await import("../lib/english-catalog-routes");
  const { englishGame } = await import("../lib/translations/catalog-en/content");
  const { getGame } = await import("../lib/games");
  const { recommend, DEFAULT_CRITERIA } = await import("../lib/recommender");
  const games = ENGLISH_GAME_SLUGS.map(slug => {
    const route = englishGameRoute(slug)!;
    if (route.spanishList) assert.ok(SITE_PAGES[`/juegos/${route.spanish}/${route.spanishList}`]);
    return englishGame(slug, getGame(route.spanish), route.path);
  });
  assert.deepEqual(ENGLISH_GAME_SLUGS, ["would-you-rather", "never-have-i-ever", "truth-or-dare", "imposter", "most-likely-to", "couples-questions", "five-second-rule", "forbidden-words", "heads-up", "two-truths-and-a-lie", "draw-and-guess"]);
  for (const entry of recommend(DEFAULT_CRITERIA, games)) {
    assert.equal(playHref(entry.game), `/en/games/${entry.game.slug}/`);
  }
});

test("«Jugar» outside a game page lands on its play zone", async () => {
  const { startHref, getGame } = await import("../lib/games");
  assert.equal(startHref(getGame("la-bomba")), "/juegos/la-bomba/#jugar");
  assert.equal(startHref(getGame("la-bomba"), "?pack=navidad"), "/juegos/la-bomba/?pack=navidad#jugar");
  assert.equal(startHref(getGame("el-peaje")), "/jugar");
});

test("English game pages quote their own decks, answer four questions and never mention drinking", async () => {
  const { ENGLISH_GAME_SLUGS } = await import("../lib/english-catalog-routes");
  const { englishCards, gameCopy } = await import("../lib/translations/catalog-en/content");
  const { englishCatalogMetadata } = await import("../lib/seo");
  for (const slug of ENGLISH_GAME_SLUGS) {
    const copy = gameCopy[slug];
    const cards = englishCards(slug);
    for (const example of copy.examples) assert.ok(cards.includes(example.card), `${slug}: «${example.card}» is not in the deck`);
    assert.equal(copy.faqs.length, 4, slug);
    assert.ok(copy.tips.length >= 3 && copy.rules.length >= 4 && copy.setup.length >= 2, slug);
    const text = JSON.stringify(copy);
    assert.doesNotMatch(text, /alcohol|drink|beer|\bshots?\b|drunk|impostor/i, slug);
    assert.doesNotMatch(text, /\s—\s/, slug);
    const { absolute: title } = englishCatalogMetadata(`/en/games/${slug}/`).title as { absolute: string };
    assert.ok(title.length <= 60 && title.endsWith(" | El Peaje"), title);
  }
});

test("Adivina el dibujo appears in recommendations, situations, share images and the production sitemap", async () => {
  const { recommend } = await import("../lib/recommender");
  const { nextGames } = await import("../lib/games/shared/next-games");
  const { situationsForGame } = await import("../lib/situations");
  const { siteConfig } = await import("../lib/config");
  const { default: sitemap } = await import("../app/sitemap");
  const slug = "adivina-el-dibujo";
  const path = gamePath(slug);
  const listPath = `${path}/palabras` as const;

  assert.ok(recommend({ players: 8, tone: "risas", time: "normal" }).some(entry => entry.game.slug === slug && entry.exact));
  assert.ok(nextGames({ current: slug, players: 6, tones: "risas" }).every(game => game.slug !== slug));
  assert.deepEqual(situationsForGame(slug).map(situation => situation.slug).sort(), ["juegos-para-fiestas-en-casa", "juegos-para-grupos-grandes"]);
  assert.equal(SITE_PAGES[listPath]?.parent, path);
  assert.ok(shareImage(path).url.endsWith("/og/adivina-el-dibujo.png"));
  assert.equal(shareImage(listPath).url, shareImage(path).url);
  if (siteConfig.environment === "production") {
    const urls = sitemap().map(entry => entry.url);
    assert.ok(urls.includes(siteUrl(path)));
    assert.ok(urls.includes(siteUrl(listPath)));
  }
});

test("English drawing packs and writing prompts are complete and distinct", async () => {
  const { englishDecks } = await import("../lib/translations/catalog-en/decks");
  const { DIFFICULTIES, THEMES, wordPool } = await import("../lib/games/adivina-el-dibujo/logic");
  const { IDEA_THEMES } = await import("../lib/games/dos-verdades-y-una-mentira/data/ideas");
  const ideas = englishDecks["two-truths-and-a-lie"];
  const words = englishDecks["draw-and-guess"];
  assert.equal(ideas.length, 96);
  assert.equal(words.length, 180);
  for (const { id } of IDEA_THEMES) assert.equal(ideas.filter(idea => idea.tema === id).length, 16, id);
  for (const level of DIFFICULTIES) for (const theme of THEMES) {
    assert.equal(wordPool(words, [level], [theme]).length, 12, level + " " + theme);
  }
  for (const deck of [ideas, words]) {
    const texts = deck.map(item => item.texto.trim().toLowerCase());
    assert.equal(new Set(texts).size, deck.length);
    assert.ok(texts.every(Boolean));
    assert.doesNotMatch(texts.join(" "), /alcohol|drink|beer|wine|cocktail|\bshots?\b|drunk|\bbar\b|\bpub\b/i);
  }
});

test("English decks, long game guides and Spanish pairs agree", async () => {
  const { englishGameRoute, catalogEquivalent } = await import("../lib/english-catalog-routes");
  const { englishGame, gameCopy } = await import("../lib/translations/catalog-en/content");
  const { englishDecks } = await import("../lib/translations/catalog-en/decks");
  const { getGame } = await import("../lib/games");
  const couples = englishDecks["couples-questions"];
  assert.deepEqual(Object.keys(couples), ["Icebreakers", "Go Deeper", "For Couples"]);
  for (const questions of Object.values(couples)) assert.equal(new Set(questions).size, 40);
  const categories = englishDecks["five-second-rule"];
  assert.equal(new Set(categories).size, 120);
  assert.ok(categories.every(category => category.startsWith("Name 3 ")));
  const cards = englishDecks["forbidden-words"];
  assert.equal(cards.length, 120);
  assert.equal(new Set(cards.map(card => card.palabra.toLowerCase())).size, 120);
  for (const { palabra, prohibidas } of cards) {
    assert.equal(prohibidas.length, 5);
    assert.equal(new Set([palabra.toLowerCase(), ...prohibidas]).size, 6, palabra);
  }
  const packs = englishDecks["heads-up"];
  assert.equal(new Set(packs.map(pack => pack.id)).size, 5);
  assert.equal(new Set(packs.flatMap(pack => pack.palabras)).size, 200);
  const { reduce, INITIAL_STATE } = await import("../lib/games/en-la-frente/logic");
  for (const pack of packs) {
    assert.equal(pack.palabras.length, 40);
    const ready = reduce(INITIAL_STATE, { type: "start", players: ["A", "B", "C"], seed: 1, packs, settings: { packs: [pack.id], seconds: 45 } });
    assert.deepEqual(ready.pile?.pool.map(word => word.palabra), pack.palabras);
  }
  const decks = JSON.stringify([couples, categories, cards, packs]);
  assert.doesNotMatch(decks, /alcohol|drink|beer|wine|cocktail|\bshots?\b|drunk|\bbar\b|\bpub\b/i);

  const pairs = {
    "two-truths-and-a-lie": { es: "/juegos/dos-verdades-y-una-mentira", list: null, esList: null, players: [3, 10], occasions: ["icebreaker-games", "house-party-games"] },
    "draw-and-guess": { es: "/juegos/adivina-el-dibujo", list: "/en/games/draw-and-guess/words/", esList: "/juegos/adivina-el-dibujo/palabras", players: [3, null], occasions: ["party-games-for-adults", "house-party-games"] },
    "couples-questions": { es: "/juegos/conversaciones-a-dos", list: "/en/games/couples-questions/questions/", esList: "/juegos/conversaciones-a-dos/preguntas", players: [2, 6], occasions: ["couples-games-at-home", "icebreaker-games"] },
    "five-second-rule": { es: "/juegos/tres-en-cinco", list: "/en/games/five-second-rule/categories/", esList: "/juegos/tres-en-cinco/categorias", players: [2, 10], occasions: ["party-games-for-adults", "house-party-games"] },
    "forbidden-words": { es: "/juegos/palabras-prohibidas", list: "/en/games/forbidden-words/cards/", esList: "/juegos/palabras-prohibidas/tarjetas", players: [4, null], occasions: ["party-games-for-adults", "house-party-games"] },
    "heads-up": { es: "/juegos/en-la-frente", list: "/en/games/heads-up/words/", esList: "/juegos/en-la-frente/palabras", players: [3, 20], occasions: ["party-games-for-adults", "icebreaker-games"] },
  } as const;
  for (const [slug, pair] of Object.entries(pairs) as [keyof typeof pairs, (typeof pairs)[keyof typeof pairs]][]) {
    const route = englishGameRoute(slug)!;
    assert.equal(route.listPath, pair.list);
    assert.equal(catalogEquivalent(route.path)?.es, pair.es);
    assert.equal(catalogEquivalent(pair.es)?.en, route.path);
    if (pair.esList) {
      assert.ok(route.listPath);
      assert.equal(catalogEquivalent(route.listPath)?.es, pair.esList);
      assert.equal(catalogEquivalent(pair.esList)?.en, pair.list);
    }
    const copy = gameCopy[slug];
    assert.deepEqual([copy.rules.length, copy.tips.length, copy.examples.length, copy.faqs.length], [5, 4, 4, 4]);
    assert.deepEqual(copy.occasions.map(item => item.slug), pair.occasions);
    const game = englishGame(slug, getGame(route.spanish), route.path);
    assert.deepEqual([game.players.min, game.players.max], pair.players);
    // The guide around the game: setup, rules, tips, examples, FAQ and occasions.
    const words = [copy.summary, ...copy.setup, ...copy.rules.flatMap(rule => [rule.title, rule.text]),
      ...copy.tips.flatMap(tip => [tip.title, tip.text]), ...copy.examples.flatMap(example => [example.card, example.note]),
      ...copy.faqs.flatMap(faq => [faq.question, faq.answer]), ...copy.occasions.flatMap(item => [item.before, item.link, item.after])]
      .join(" ").split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 800, `${slug}: ${words} words`);
    if (pair.list) assert.ok(copy.listDescription && copy.listDescription.length >= 110 && copy.listDescription.length <= 165, slug);
    if (slug === "draw-and-guess" || slug === "two-truths-and-a-lie") {
      assert.equal(copy.rules.length, 5);
      assert.equal(copy.tips.length, 4);
      assert.equal(copy.examples.length, 4);
      assert.ok(words > 800);
    }
    assert.ok(copy.summary.length >= 110 && copy.summary.length <= 165, slug);
  }
});
