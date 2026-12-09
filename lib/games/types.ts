/**
 * Catalog contract shared by every game folder (`lib/games/<slug>/`).
 * Pure data: no React, no browser APIs. The home recommender imports the
 * catalog on the client, so keep `meta.ts` small; long texts go in `content.ts`.
 */

/** `playable`: the page embeds a working game. `guide`: rules only, for now. */
export type GameStatus = "playable" | "guide";
/** Mood of the game. «atrevido» = light flirting or mild embarrassment, never explicit. */
export type GameTone = "tranquilo" | "risas" | "atrevido";
/** rapido: under 10 minutes · normal: 10–30 · largo: 30 or more. */
export type GameDuration = "rapido" | "normal" | "largo";

export const GAME_TONES: readonly GameTone[] = ["tranquilo", "risas", "atrevido"];
export const GAME_DURATIONS: readonly GameDuration[] = ["rapido", "normal", "largo"];
export const TONE_LABELS: Record<GameTone, string> = { tranquilo: "Tranquilo", risas: "Risas", atrevido: "Atrevido" };
export const DURATION_LABELS: Record<GameDuration, string> = { rapido: "Rápido", normal: "Normal", largo: "Largo" };

/** Extra content page under `/juegos/<slug>/<slug>/` (lists of words, questions…). */
export type GameContentPage = {
  /** URL segment, lowercase with hyphens: `frases` → `/juegos/yo-nunca/frases/`. */
  slug: string;
  /** Unique `<title>` (≤ 60 characters including « | El Peaje» if it is not already in the title). */
  title: string;
  /** Unique meta description, 120–160 characters. */
  description: string;
  /** Short link text for navigation and breadcrumbs. */
  label: string;
};

export type GameMeta = {
  /** Folder name and URL segment: `/juegos/<slug>/`. Never change once published. */
  slug: string;
  /** Visible name, e.g. «El impostor». */
  name: string;
  /** One or two sentences: what you do in the game. Shown in cards and recommendations. */
  summary: string;
  /** `max: null` means no upper limit (12+). `ideal` is the comfortable range. */
  players: { min: number; max: number | null; ideal: readonly [number, number] };
  tones: readonly GameTone[];
  durations: readonly GameDuration[];
  /** Typical length of one session, in minutes, for display. */
  minutes: readonly [number, number];
  /** True when the game works much better if the group already knows each other. */
  needsAcquaintance: boolean;
  status: GameStatus;
  /** Name of the drawing in /images/juegos/ when it is not the slug (the English catalogue). */
  art?: string;
  /** Decorative glyph (end-of-game list, share images). Hidden from screen readers. */
  symbol: string;
  /** What you need besides the phone, if anything (e.g. «papel y boli»). */
  materials?: string;
  /** Where the «Jugar» button points. Defaults to `/juegos/<slug>/`. */
  playPath?: string;
  /** Hand-picked related slugs; the page fills up to three with catalog matches. */
  related?: readonly string[];
  seo: {
    /** Unique `<title>`, ≤ 60 characters with the « | El Peaje» suffix. */
    title: string;
    /** Unique meta description, 120–160 characters. */
    description: string;
    /** The page H1 (may differ from the title). */
    h1: string;
  };
  /** Content pages registered in the sitemap and route registry automatically. */
  contentPages?: readonly GameContentPage[];
};

export type GameRule = { title: string; text: string };
export type GameFaq = { question: string; answer: string };

/** Long-form, prerendered text for `/juegos/<slug>/`. Lives in `lib/games/<slug>/content.ts`. */
export type GameContent = {
  /** Paragraph under the H1. */
  intro: string;
  /** Preparation steps, in order. */
  setup: readonly string[];
  /** How to play, in order. */
  rules: readonly GameRule[];
  tips: readonly GameRule[];
  variants?: readonly GameRule[];
  /** Rendered visibly and mirrored in FAQPage JSON-LD. Keep 3–6. */
  faqs: readonly GameFaq[];
};
