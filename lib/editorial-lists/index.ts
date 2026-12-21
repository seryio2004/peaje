/**
 * Long editorial lists (CC-04): stand-alone pages with original content, no game of their own.
 * Titles carry the real count of each list, so adding items never leaves a stale number.
 */
import { DOS_VERDADES_TOTAL } from "./dos-verdades";
import { MIMICA_TOTAL } from "./mimica";
import { PAREJA_TOTAL } from "./pareja";
import { RETOS_TOTAL } from "./retos";

export const EDITORIAL_LIST_PAGES = {
  "/palabras-para-mimica": {
    title: `Palabras para mímica: ${MIMICA_TOTAL} ideas por dificultad`,
    description: `${MIMICA_TOTAL} palabras y frases para jugar a mímica y charadas en casa: películas, profesiones, objetos y situaciones absurdas, de fáciles a difíciles.`,
    label: "Palabras para mímica",
  },
  "/ejemplos-de-dos-verdades-y-una-mentira": {
    title: `Dos verdades y una mentira: ${DOS_VERDADES_TOTAL} ejemplos`,
    description: `${DOS_VERDADES_TOTAL} ejemplos de dos verdades y una mentira por temas (viajes, manías, infancia, trabajo, comida y anécdotas) y tríos resueltos para jugar bien.`,
    label: "Dos verdades y una mentira",
  },
  "/preguntas-para-conocer-a-tu-pareja": {
    title: `Preguntas para conocer a tu pareja: ${PAREJA_TOTAL} ideas`,
    description: `${PAREJA_TOTAL} preguntas para conocer a tu pareja según el momento: primeras citas, convivencia, recuerdos, futuro y humor, con consejos para que no parezca un examen.`,
    label: "Preguntas para tu pareja",
  },
  "/retos-para-amigos-en-casa": {
    title: `Retos para amigos en casa: ${RETOS_TOTAL} ideas`,
    description: `${RETOS_TOTAL} retos para hacer con amigos en casa sin material: de 30 segundos, por equipos, de mímica y voz y graciosos sin incomodar, para fiestas y sobremesas.`,
    label: "Retos para amigos en casa",
  },
} as const;

export type EditorialListPath = keyof typeof EDITORIAL_LIST_PAGES;
export const EDITORIAL_LIST_PATHS = Object.keys(EDITORIAL_LIST_PAGES) as EditorialListPath[];
