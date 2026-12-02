import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "En este juego del impostor online para un solo móvil, todos reciben la misma palabra secreta menos una persona, que tiene que disimular sin saber de qué se habla. Gratis y sin registro: cada uno mira su papel a solas, dais una pista por turnos con el orden en pantalla, votáis señalando a la vez y el móvil lleva el marcador entre rondas.",
  setup: [
    "Sentaos en círculo y apuntad los nombres en el orden en que estáis sentados (de 3 a 12). El móvil recuerda la lista para la próxima vez.",
    "Elegid las categorías de palabras, el número de impostores (dos solo a partir de siete jugadores), si queréis modo fácil y si cada pista tiene tiempo límite.",
    "Pulsad «Repartir papeles» y pasad el móvil. Cada persona toca para ver su papel, lo tapa y lo pasa a la siguiente sin enseñar la pantalla.",
  ],
  rules: [
    { title: "Reparto en secreto", text: "Todos ven la misma palabra y su categoría menos el impostor, que solo ve la categoría y el aviso «Eres el impostor». En modo fácil también ve una pista orientativa." },
    { title: "Una pista por persona", text: "Siguiendo el orden de la pantalla, cada jugador dice una sola palabra relacionada con la secreta. No vale la palabra en sí, ni derivados evidentes, ni gestos que la delaten." },
    { title: "Turno rotatorio", text: "Cada ronda empieza a dar pistas la siguiente persona de la lista, para que nadie cargue siempre con la desventaja de abrir sin haber escuchado a nadie." },
    { title: "Votación a la vez", text: "Cuando acaba la vuelta (o dos, si nadie lo ve claro), contáis hasta tres y señaláis todos a la vez. Apuntáis en el móvil cuántos dedos señalan a cada uno." },
    { title: "Empates", text: "Si hay empate, se vuelve a señalar solo entre los empatados. Si el empate se repite, el grupo no se pone de acuerdo y el impostor se escapa." },
    { title: "Última oportunidad", text: "Si el acusado es el impostor, antes de ver la palabra dice en voz alta cuál cree que es. Si acierta, se lleva la ronda igualmente." },
    { title: "Puntos", text: "Si el grupo descubre al impostor y este no adivina la palabra, cada jugador inocente suma 1 punto. Si el impostor se escapa o adivina la palabra, cada impostor suma 2." },
  ],
  tips: [
    { title: "Impostor: escucha antes de hablar", text: "Si te toca pronto, usa una sola palabra amplia de la categoría («casero» en Comida, «rutina» en Piso compartido). Si hablas tarde, apóyate en las pistas de los demás sin repetirlas." },
    { title: "Impostor: no te vayas a lo raro", text: "Una pista demasiado concreta llama la atención si no encaja. Mejor una palabra que podría valer para dos o tres opciones de la categoría." },
    { title: "Impostor: prepara tu respuesta", text: "Mientras los demás hablan, ve descartando palabras. Si te pillan, tienes una oportunidad de acertar y robar la ronda." },
    { title: "Grupo: ni obvio ni críptico", text: "Si la palabra es «Croqueta», decir «bechamel» se la sirve al impostor; «bar» o «abuela» demuestran que la conoces sin regalarla." },
    { title: "Grupo: fíjate en quien duda", text: "Quien tarda en contestar, repite la idea de otro o da una pista que vale para cualquier cosa merece una segunda mirada. Ojo: los nervios también delatan a inocentes." },
    { title: "Grupo: no votéis al primero", text: "Quien abre la ronda no tiene ninguna pista que escuchar y suele parecer sospechoso. Juzgad por lo que dice, no por el orden." },
  ],
  variants: [
    { title: "Dos impostores", text: "A partir de siete personas, dos jugadores no conocen la palabra y ninguno sabe quién es el otro. Basta con pillar a uno para que gane el grupo, salvo que adivine la palabra." },
    { title: "Modo fácil", text: "El impostor recibe una frase que orienta sobre la palabra. Viene bien para grupos que empiezan o cuando el impostor tiene que hablar de los primeros." },
    { title: "Pistas contrarreloj", text: "Activad 20, 30 o 45 segundos por pista. Con prisa salen pistas más espontáneas y es más difícil que el impostor prepare una respuesta." },
    { title: "Sin móvil", text: "Una persona hace de narrador: elige una palabra de la lista de palabras para el impostor, la escribe en papelitos para todos menos uno y no juega esa ronda." },
  ],
  faqs: [
    { question: "¿Cómo se juega al impostor con un solo móvil?", answer: "Se apuntan los nombres, cada persona toca la pantalla para ver su palabra en secreto y la tapa antes de pasar el móvil. Después el móvil se queda en la mesa: marca el orden de las pistas, recoge los votos y revela el resultado. Es gratis y no pide registro." },
    { question: "¿Qué puedo decir si me toca ser el impostor?", answer: "Apóyate en la categoría y usa comodines de una sola palabra que encajen con varias opciones («compartir» en Comida, «práctico» en Objetos de casa, «paciencia» en Profesiones). Si hablas de los últimos, combina la idea de dos pistas anteriores sin repetirlas." },
    { question: "¿Qué palabras funcionan con personas que no conoces?", answer: "Las categorías generales como Comida, Animales, Objetos de casa o Deportes: todo el mundo las visualiza rápido y nadie se queda fuera por referencias internas. Cuando haya confianza, probad Grupo de WhatsApp o Primera cita." },
    { question: "¿Cuántas personas hacen falta para jugar al impostor?", answer: "De 3 a 12. Con tres es muy rápido y tenso; entre cuatro y ocho es lo más equilibrado. A partir de siete podéis activar dos impostores para que no sea demasiado fácil encontrarlo." },
    { question: "¿El impostor sabe la categoría y qué pasa si hay empate?", answer: "Sí, todos ven la categoría, y en modo fácil el impostor ve además una pista orientativa. Si la votación acaba en empate, se vuelve a señalar solo entre los empatados; un segundo empate hace que el impostor se escape." },
    { question: "¿Se repiten las palabras o se pierde la partida al recargar?", answer: "No se repite ninguna palabra mientras queden disponibles en las categorías elegidas. Además, si recargas la página a mitad de partida, vuelve al mismo punto con la pantalla tapada; se guarda solo en tu navegador y se borra al cerrar la pestaña." },
  ],
};
