---
name: interfaz-sin-slop
description: Reglas de interfaz de elpejae.com («Neón de previa») para que las pantallas parezcan diseñadas por una persona con criterio y no plantillas genéricas de IA. Úsala SIEMPRE antes de crear o cambiar componentes, CSS, maquetación o imágenes del proyecto, y al terminar, con la lista de comprobación.
---

# Interfaz sin slop

elpejae.com se usa de noche, en un salón, con el móvil en una mano y a veces pasándolo de mano en mano. La interfaz tiene que dejar claro en un segundo qué hay que pulsar y no distraer del grupo. El estilo se llama **«Neón de previa»**: fondo oscuro casi negro, una carta color crema como protagonista y un solo color fuerte para la acción.

## Antes de tocar nada

1. Lee los tokens de `app/globals.css`, los bloques de `app/neon.css` y las clases `gs-*` de `app/games-shared/games.css`. Lee también las notas de UI-01 y UI-02 en Kanvas, que explican las decisiones.
2. Busca una pantalla parecida que ya exista y parte de ella. Reutiliza componentes (`PageHero`, `GamePage`, `GameCard`, `PassDevice`, `PlayerListEditor`, `CountdownDisplay`) y clases antes de crear nada nuevo.
3. Si de verdad necesitas algo nuevo y se va a repetir, créalo como clase compartida `gs-*` o como token, no como estilo suelto en un módulo.

## El sistema

- **Color.** Solo tokens (`--bg`, `--surface`, `--surface-2`, `--ink`, `--ink-soft`, `--muted`, `--card`, `--card-ink`, `--red`, `--green`, `--tone-*`). Nada de hex sueltos en los módulos.
  - `--red` es **la** acción principal: una por pantalla.
  - Verde (`--green`) solo para acierto o confirmación.
  - Los `--tone-tranquilo|risas|atrevido`, solo en detalles pequeños (símbolo, etiqueta) para identificar el tono, nunca como fondo de bloques grandes.
- **Carta crema** (`--card` + `--card-ink`): para lo que es el centro de la pantalla (la cabecera de ficha `.hero-card`, la palabra secreta, el primer resultado del recomendador). Si todo es carta, nada destaca.
- **Tipografía.**
  - Sansita ExtraBold (`--font-display`) para títulos y la palabra en juego, sin tracking negativo.
  - Overpass (`--font-body`), de la familia de los carteles de autopista, para todo lo demás. No hay letra monoespaciada ni etiquetas en mayúsculas espaciadas.
  - Las cartas de El Peaje conservan su letra clásica.
- **Contraste.** El texto corrido es crema, casi `--ink`. La jerarquía la dan el tamaño y el peso, no el gris. `--muted` no baja de 8:1.
- **Esquinas.** Según el objeto: `--r-card` solo en lo que es una carta, `--r-control` en botones y campos, `--r-panel` (recto) en paneles, filas y tablas. Círculos, solo en cosas redondas.
- **Dibujos.** Cada juego tiene el suyo en `public/images/juegos/<slug>.svg` (800×600, tintas planas, sin texto ni alcohol) y se pone con `GameArt`. Un juego nuevo no se publica sin dibujo.
- **Composición.** Vive en `app/composicion.css`. Un destacado con imagen grande y el resto en filas; reglas en lista numerada, consejos en prosa, variantes como nombre y definición.
- **Botones.** Planos, grandes (mínimo 44 px de alto y pulsables con el pulgar), texto con verbo. Primario rojo, secundario con borde visible. En juego, las parejas de decisión (Acierto/Fallo, Verdad/Reto) son dos botones del mismo tamaño en la parte baja.

## Prohibido (marca de interfaz genérica)

- Degradados morado-azul, texto con degradado, brillos o resplandores (`box-shadow` de color, `text-shadow` neón) como decoración, glassmorphism (`backdrop-filter` con fondos translúcidos) y manchas o blobs de fondo.
- Emojis como iconos o como decoración de títulos. Iconos de librerías añadidos por adorno.
- La plantilla de landing de IA: hero centrado + tres tarjetas «icono + título + frase» + franja de cifras + testimonios. Aquí no hay testimonios ni cifras inventadas.
- Etiquetas pequeñas encima de los títulos (kickers), numeración decorativa «01 /» y sellos de adorno.
- Franjas de color en el borde de tarjetas, avisos o filas.
- Rejillas de tarjetas iguales, y datos en pastillas: van en una línea de texto.
- Tarjetas dentro de tarjetas, bordes y sombras en todo, `border-radius` grande igual en cada caja, pastillas o badges en cada elemento.
- Más de una acción roja por pantalla. Tres botones del mismo peso compitiendo.
- Animaciones de entrada en cada bloque, parallax, contadores que suben, confeti por defecto. El movimiento solo sirve para el juego (temporizador, giro de moneda, revelado), y con `prefers-reduced-motion` se quita.
- Texto gris claro sobre gris, letra de menos de 14 px para leer, textos en mayúsculas largos.
- Placeholders, «Lorem», imágenes de stock o generadas que imiten fotos reales, y capturas falsas de móviles.
- Estilos que solo funcionan en escritorio: primero se diseña a 390 px.

## Pantallas de juego

- En cada estado tiene que verse a la primera qué pasa y qué hay que pulsar: «Pasa el móvil a Ana», «Ver mi palabra», «Empezar turno».
- Lo secreto (palabra, rol, resultado del sorteo) solo aparece tras un gesto explícito y se oculta antes de pasar el móvil. El lector de pantalla no lo anuncia antes de tiempo.
- El temporizador y el marcador se leen de lejos, porque el móvil puede estar en la mesa.
- Final de partida: resultado claro, «Otra ronda» como acción principal y nada más compitiendo.

## Comprobar antes de entregar

1. Capturas a 390 px y a 1280 px de cada estado que hayas tocado, con Chromium sin interfaz: `/home/sk/.cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell` (`--no-sandbox`) y playwright-core en `/home/sk/.t3/runtime/versions/0.1.13/node_modules/playwright-core` (con require por ruta absoluta; no se instala nada en el proyecto). Contra el servidor compartido `http://localhost:3210`, que no se para ni se reinicia.
2. Pon tu captura junto a la de una pantalla vecina ya aprobada (una ficha de juego, por ejemplo). Si no parecen del mismo producto, no está terminado.
3. Sin desbordamiento horizontal (`document.documentElement.scrollWidth <= innerWidth`), contraste AA, foco visible con el teclado, objetivos de 44 px y `prefers-reduced-motion` respetado.
4. Busca en tu diff: hex sueltos, `linear-gradient`, `backdrop-filter`, `text-shadow`, emojis, más de un `primary-button` por estado. Cada uno necesita una razón que puedas escribir en la nota de Kanvas.
5. Adjunta las capturas a la tarea con `kanvas attach`.
