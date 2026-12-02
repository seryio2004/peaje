#!/usr/bin/env node
// Comprobador de redacción «sin slop» para elpejae.com.
// Uso: node .agents/skills/redaccion-sin-slop/check.mjs [archivos o carpetas...]
// Sin argumentos revisa app/ y lib/. Solo avisa: sale con código 1 si hay avisos.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";

const L = "\\p{L}";
const word = (source) => new RegExp(`(?<![${L}])(?:${source})(?![${L}])`, "iu");

const RULES = [
  ["apertura de relleno", word("en el mundo de|en la era de|hoy en día|¿alguna vez te has preguntado|no busques más|has llegado al lugar (?:indicado|adecuado)")],
  ["cierre de relleno", word("en resumen|en definitiva|en conclusión|sin duda alguna|cabe destacar|es importante destacar|vale la pena mencionar")],
  ["promesa hueca", word("diversión garantizada|risas aseguradas|experiencia (?:única|inolvidable|inmersiva)|al siguiente nivel|el plan perfecto|ideal para cualquier ocasión|para todos los gustos")],
  ["verbo de folleto", word("sumérgete|sumergirte|desata|da rienda suelta|déjate llevar|descubre (?:el|la|los|las|cómo|por qué)")],
  ["adjetivo inflado", word("mágic[oa]s?|épic[oa]s?|increíble(?:s|mente)?|fascinante|apasionante|trepidante")],
  ["estructura de IA", word("no solo .{1,60}, sino (?:también )?")],
  ["calco del inglés", word("hace sentido|tiene sentido que|jugar un rol|a nivel de|en orden a|es por eso que")],
  ["raya como muletilla", /\s—\s/u],
  ["emoji", /[\u{1F300}-\u{1FAFF}\u{2600}-\u{265F}\u{2668}-\u{2712}\u{2714}\u{2716}-\u{27BF}]/u], // permite palos (♠♥♦♣), ✓ y ✕
  ["exclamaciones en serie", /!.{0,80}¡|!!|¡¡/u],
  ["cifra sin fuente", word("miles de (?:grupos|personas|jugadores|usuarios)|millones de|el \\d{2,3} ?% de")],
];

const TEXT_EXT = new Set([".ts", ".tsx", ".md", ".mdx", ".json"]);
const SKIP_DIR = new Set(["node_modules", ".next", "out", "tiktok", "growth-automation", ".git"]);
const isTest = (file) => /\.test\.[tj]sx?$/.test(file) || file.includes("/tests/");

function collect(path, files) {
  const stat = statSync(path);
  if (stat.isDirectory()) {
    for (const entry of readdirSync(path)) if (!SKIP_DIR.has(entry)) collect(join(path, entry), files);
  } else if (TEXT_EXT.has(extname(path)) && !isTest(path)) files.push(path);
}

// Only look at human-readable strings in code: string literals, template text and JSX text.
function textChunks(line, ext) {
  if (ext === ".md" || ext === ".mdx") return [line];
  const chunks = [];
  for (const m of line.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) chunks.push(m[1] ?? m[2] ?? m[3] ?? "");
  for (const m of line.matchAll(/>([^<>{}]+)</g)) chunks.push(m[1]);
  return chunks.filter((chunk) => /\p{L}{3,}/u.test(chunk) && !/^[\w./@:-]+$/.test(chunk));
}

const targets = process.argv.slice(2);
const files = [];
for (const target of targets.length ? targets : ["app", "lib"]) collect(target, files);

let warnings = 0;
for (const file of files) {
  const ext = extname(file);
  readFileSync(file, "utf8").split("\n").forEach((line, index) => {
    for (const chunk of textChunks(line, ext)) {
      for (const [label, pattern] of RULES) {
        // Game content (lib/games/*/data) is dialogue for players: hyperbole there is part of the joke.
        if (label === "adjetivo inflado" && file.includes("/data/")) continue;
        const hit = chunk.match(pattern);
        if (hit) {
          warnings += 1;
          console.log(`${relative(process.cwd(), file)}:${index + 1}  [${label}]  «${hit[0].trim()}»`);
        }
      }
    }
  });
}

console.log(warnings ? `\n${warnings} avisos en ${files.length} archivos. Corrígelos o justifica en Kanvas por qué se quedan.` : `Sin avisos en ${files.length} archivos.`);
process.exit(warnings ? 1 : 0);
