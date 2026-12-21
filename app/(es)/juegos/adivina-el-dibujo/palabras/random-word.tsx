"use client";
import { useRef, useState } from "react";
import { createDrawPile, createRng, draw, randomSeed, type DrawPile } from "@/lib/games/shared/random";
import { DIFFICULTY_LABELS, THEME_LABELS, WORDS, type DrawWord } from "@/lib/games/adivina-el-dibujo/logic";
import styles from "./palabras.module.css";

/** «Sacar una palabra»: one word at a time, without repeats, for groups drawing on paper. */
export default function RandomWord() {
  const rng = useRef(createRng(randomSeed()));
  const pile = useRef<DrawPile<DrawWord> | null>(null);
  const [word, setWord] = useState<DrawWord | null>(null);
  const [hidden, setHidden] = useState(false);
  const next = () => {
    const result = draw(pile.current ?? createDrawPile(WORDS, rng.current), rng.current);
    pile.current = result.pile;
    setWord(result.item);
    setHidden(false);
  };
  return <div className={styles.random}>
    <div className={styles.randomButtons}>
      <button type="button" className="secondary-button" onClick={next}>{word ? "Sacar otra palabra" : "Sacar una palabra al azar"}</button>
      {word && !hidden && <button type="button" className="secondary-button" onClick={() => setHidden(true)}>Ocultar</button>}
    </div>
    <p className={styles.randomWord} aria-live="polite">
      {word && !hidden ? <><strong>{word.texto}</strong> <span>{THEME_LABELS[word.tema]} · {DIFFICULTY_LABELS[word.dificultad]}</span></> : null}
    </p>
  </div>;
}
