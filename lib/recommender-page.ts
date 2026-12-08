import type { RecommendCriteria } from "./recommender";

export type RecommenderPage = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  how: { heading: string; paragraphs: readonly string[] };
  cases: {
    heading: string;
    intro: string;
    items: readonly { title: string; text: string; criteria: RecommendCriteria }[];
  };
  after: { heading: string; paragraphs: readonly string[] };
  faqs: readonly { question: string; answer: string }[];
};

export const RECOMMENDER_PAGE: RecommenderPage = {
  title: "Recomendador de juegos para previas con amigos",
  description:
    "Recomendador de juegos para previas: di cuántos sois, el ambiente, el tiempo y si os conocéis, y te propone tres juegos gratis para jugar con un solo móvil.",
  h1: "Recomendador de juegos para previas",
  intro:
    "Si la previa se enfría y nadie quiere pensar a qué jugar, marca cuántos sois, el ambiente y el tiempo. Ordenamos los 15 juegos del catálogo y os proponemos tres que se juegan con un solo móvil.",
  how: {
    heading: "Cómo decide qué juegos enseñarte",
    paragraphs: [
      "Aquí no hay inteligencia artificial ni historial de partidas. La herramienta aplica reglas fijas sobre los 15 juegos del catálogo: los mismos filtros devuelven siempre los mismos tres resultados y en el mismo orden.",
      "Lo que más pesa son los jugadores: entrar en el rango ideal del juego suma 50 puntos, caber fuera de ese rango suma 40 y quedarse corto o pasarse resta 12 por cada persona de diferencia. El ambiente suma 30 si coincide y el tiempo suma 20 si acierta exacto, o 6 si solo se desvía un tramo (por ejemplo, pedir rápido y que el juego sea normal).",
      "Al marcar «No mucho» en confianza, los juegos que piden conoceros pierden 15 puntos y el resto suma 5; marcar «Sí» da 5 puntos extra a los de confianza sin penalizar a los demás. Los juegos que cumplen todo lo que pedís van siempre delante y, si hay empate, manda el orden del catálogo. Si menos de tres encajan del todo, el podio se completa con las alternativas más cercanas indicando qué filtro falla.",
    ],
  },
  cases: {
    heading: "Seis grupos típicos y qué sale arriba",
    intro:
      "Cada caso usa una combinación real de filtros. Abre cualquiera en el recomendador para probarlo o ajustar un dato.",
    items: [
      {
        title: "Pareja o dos personas sin prisa",
        text: "Dos en el sofá con veinte minutos y sin ganas de levantar la voz. Con ambiente tranquilo, tiempo normal y «Da igual» en confianza, suben propuestas de ida y vuelta como El Peaje, ¿Qué prefieres? y Conversaciones a dos.",
        criteria: { players: 2, tone: "tranquilo", time: "normal", seConocen: null },
      },
      {
        title: "Cuatro amigos con ganas de picarse rápido",
        text: "Sois pocos, os conocéis bien y buscáis rondas cortas con algo de pique. Marcar «Sí» en confianza con cuatro jugadores empuja a Paranoia al primer puesto, seguido de Yo nunca y ¿Qué prefieres?",
        criteria: { players: 4, tone: "atrevido", time: "rapido", seConocen: true },
      },
      {
        title: "Seis de toda la vida con media hora",
        text: "Grupo de confianza al completo antes de salir de casa. Con tiempo normal, tono atrevido y «Sí» en confianza, salen delante los tres juegos que más tiran de conoceros: ¿Quién es más probable?, Verdad o reto y En la onda.",
        criteria: { players: 6, tone: "atrevido", time: "normal", seConocen: true },
      },
      {
        title: "Siete personas con gente nueva en el grupo",
        text: "Cuando alguien trae a dos amigos que acaban de llegar, las bromas internas dejan gente fuera. Marcar «No mucho» penaliza los juegos de confianza y coloca arriba El impostor, Yo nunca y ¿Qué prefieres?",
        criteria: { players: 7, tone: "risas", time: "normal", seConocen: false },
      },
      {
        title: "Diez minutos antes de salir con nueve en casa",
        text: "Ya estáis con las chaquetas puestas y solo cabe una ronda corta antes de bajar. Con tiempo rápido, risas y «No mucho», para no depender de la confianza, salen Yo nunca, La bomba y 3 en 5.",
        criteria: { players: 9, tone: "risas", time: "rapido", seConocen: false },
      },
      {
        title: "Doce o más personas para una previa larga",
        text: "Con el salón lleno, los juegos con tope de jugadores se quedan cortos. Marcar 12+ y tiempo largo prioriza opciones por equipos sin límite de gente, como Palabras prohibidas y Dímelo sin decírmelo, junto a Verdad o reto.",
        criteria: { players: 12, tone: "risas", time: "largo", seConocen: null },
      },
    ],
  },
  after: {
    heading: "Qué cambiar si la primera opción no os convence",
    paragraphs: [
      "Si ya habéis jugado mucho al primero o no os apetece esa mecánica, mira la segunda y la tercera tarjeta: a menudo empatan en puntos y solo cambia el orden del catálogo. Si ninguna cuadra, cambia un solo filtro cada vez en vez de reiniciar todo.",
      "Empieza por pasar el ambiente a «Da igual» o por cambiar el tiempo. Si el grupo mezcla amigos de siempre con gente nueva, deja «No mucho» al principio y cámbialo a «Sí» cuando el salón ya haya entrado en calor.",
    ],
  },
  faqs: [
    {
      question: "¿Usa inteligencia artificial o guarda nuestras selecciones?",
      answer:
        "No. Todo se calcula en tu navegador con reglas fijas de puntuación y sin cuenta. No guarda historial ni cambia resultados por partidas anteriores.",
    },
    {
      question: "¿Por qué sale «alternativa» en algunas tarjetas?",
      answer:
        "Porque menos de tres juegos cumplían todos tus filtros a la vez. Primero aparecen las coincidencias exactas y después las opciones más cercanas, avisando qué criterio no encaja.",
    },
    {
      question: "¿Puedo pasar al grupo el enlace con los filtros marcados?",
      answer:
        "Sí. Cada cambio actualiza los parámetros de la dirección del navegador. Copias la URL y quien la abra verá exactamente las mismas tres recomendaciones.",
    },
    {
      question: "¿Por qué no sale un juego que sé que encaja?",
      answer:
        "El recomendador solo enseña los tres primeros puestos. Cuando varios empatan a puntos, salen primero los que van antes en el catálogo; cambiando un filtro o abriendo el listado completo ves el resto.",
    },
    {
      question: "¿Qué hace la opción «Da igual» en un filtro?",
      answer:
        "Deja ese criterio fuera del cálculo: no suma, no resta ni marca fallos. Úsala cuando solo tengas claro el número de personas y te valga cualquier duración o ambiente.",
    },
  ],
};
