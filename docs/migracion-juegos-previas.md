# Migración de elpejae.com a «juegos para previas»

Documento único de coordinación. **Todos los agentes lo leen entero antes de empezar y anotan su progreso en la sección «Registro de progreso» (al final), añadiendo entradas; nunca borran ni reescriben las de otros.**

Inicio: 16 de noviembre de 2026. Coordinador: sesión principal. Ejecutores: subagentes.

## Objetivo

Convertir elpejae.com de «web de un solo juego de cartas» en **un sitio de juegos para previas y quedadas que se juegan con un solo móvil**, con un recomendador en la portada, una página con SEO propio por juego y contenido original suficiente para que Google AdSense apruebe la monetización (la última solicitud fue denegada).

Diagnóstico del que partimos:
1. Sitio de un solo juego → patrón de «contenido de poco valor».
2. Temática de beber (≈130 menciones en 25 archivos, página `/juegos-de-beber/` en 6 idiomas) → contenido restringido para anunciantes.
3. Tráfico mínimo (24 clics / 28 días).

## Reglas para todos los agentes

- **Lee `AGENTS.md`**: esta versión de Next.js (16.3.3) tiene cambios incompatibles. Lee la guía relevante en `node_modules/next/dist/docs/` antes de escribir código. El sitio es `output: "export"` (estático, Cloudflare Pages): nada de servidor, rutas API dinámicas ni `headers()`.
- **Aprovecha lo existente**: layouts, `page-hero`, `editorial-article`, `page-breadcrumb`, `playing-card`, CSS (`editorial.css`, `journey.css`…), registro de rutas (`lib/site-routes.ts`), SEO (`lib/seo.ts`), consentimiento, analítica, tests. No reescribas el motor de El Peaje (`lib/game.ts`) ni cambies sus mecánicas.
- **Cero alcohol**: ninguna mención a alcohol, beber, bebidas, tragos, chupitos, cerveza, copas, borrachera, «drinking», ni equivalentes en ningún idioma, en ningún texto publicado, metadato, JSON-LD, alt, ni identificador visible. Tampoco «sin alcohol» ni «versión sin beber»: el tema simplemente no existe. «Previa» se usa como «quedada en casa antes de salir». Si un juego admite penalizaciones, son puntos, retos o pruebas que decide el grupo.
- **Apto para AdSense**: nada sexual explícito, ni drogas, ni apuestas con dinero, ni violencia, ni humillaciones, ni contenido dirigido a menores. El tono más subido se llama **«atrevido»** y es de ligoteo/vergüenza ligera, apto para todos los públicos adultos. Contenido original, en español de España, útil y sin relleno; no inventes cifras de jugadores, reseñas, premios ni datos del titular.
- **No hagas commits, push ni despliegues.** No toques `tiktok/` ni `growth-automation/`. No imprimas secretos. Hay cambios previos del usuario sin confirmar en 9 archivos (i18n, SEO, FAQ, tests): consérvalos y trabaja encima.
- **Marca**: el sitio se sigue llamando **El Peaje** (dominio `elpejae.com`) y El Peaje es además el juego insignia. Lema orientativo: «Juegos para previas con un solo móvil».
- **Calidad**: TypeScript estricto, tests con `node --test` (ver `tests/`), accesibilidad (teclado, contraste, `aria`), móvil primero, sin dependencias nuevas salvo necesidad justificada aquí.
- **Al terminar** (o si te quedas sin poder seguir), añade tu entrada al registro: qué hiciste, archivos clave, decisiones, comprobaciones ejecutadas con su resultado real, y pendientes/dudas.

## Decisiones de arquitectura (cerradas por el coordinador)

### URLs
| URL | Contenido |
| --- | --- |
| `/` | Portada nueva: recomendador (nº de jugadores + 2-3 variables) y escaparate de juegos. |
| `/juegos/` | Índice de todos los juegos con filtros. |
| `/juegos/<slug>/` | Página de cada juego: juego jugable arriba, reglas y consejos debajo, FAQ breve, JSON-LD propio, título y descripción propios. |
| `/juegos/<slug>/<lista>/` | Página de contenido del juego (p. ej. `/juegos/yo-nunca/frases/`, `/juegos/el-impostor/palabras/`). |
| `/juegos/el-peaje/` | Ficha de El Peaje: hereda el contenido de la portada antigua y enlaza a sus guías. |
| `/jugar/`, `/como-jugar/`, `/modos-de-juego/`, `/probabilidades/`, `/estrategia/`, `/preguntas-frecuentes/` | Se mantienen (tienen posiciones en Google) como guías de El Peaje, enlazadas desde su ficha. |
| `/juegos-para-…/` | Páginas fijas por situación (2 personas, grupos grandes, romper el hielo…), generadas desde el catálogo. Fase 3. |
| `/juegos-de-beber/` y sus traducciones | **Eliminadas**, con redirección 301 a `/` (o a la portada del idioma). |
| `/variantes/` | Se fusiona en `/modos-de-juego/` (301). |
| `/desarrollo/` | Se retira (301 a `/sobre-el-juego/`). |

### Catálogo y recomendador
- Cada juego tiene su carpeta `lib/games/<slug>/` con `meta.ts` (ficha: slug, nombre, resumen, jugadores mín/máx/ideal, tonos, duración, si requiere conocerse, estado `playable | guide`, SEO) y su lógica pura con tests.
- `lib/games/index.ts` reúne todas las fichas. **Rutas, sitemap, navegación, portada e índice se derivan del catálogo**, de modo que añadir o terminar un juego solo toca su carpeta `lib/games/<slug>/` y `app/(es)/juegos/<slug>/`.
- `lib/recommender.ts`: función pura `recommend(criteria) → juegos ordenados con motivo`, con tests. Criterios: jugadores (2–12+), tono (`tranquilo | risas | atrevido`), tiempo (`rapido | normal | largo`), `seConocen` (opcional). La selección se refleja en la URL (`/?j=6&tono=risas`) leyéndola en cliente (el sitio es estático).
- Componentes compartidos para juegos de «pasar el móvil»: lista de jugadores persistida en `localStorage` (reutiliza `lib/storage.ts`), pantalla «pasa el móvil a X», temporizador, contenedor de página de juego.

### Juegos previstos
| Slug | Juego | Fase |
| --- | --- | --- |
| `el-peaje` | El Peaje (existente) | 1 |
| `el-impostor` | El impostor: todos ven la palabra menos uno | 2A |
| `yo-nunca` | Yo nunca | 2B |
| `quien-es-mas-probable` | ¿Quién es más probable? | 2B |
| `que-prefieres` | ¿Qué prefieres? | 2B |
| `verdad-o-reto` | Verdad o reto | 2B |
| `palabras-prohibidas` | Palabras prohibidas (describir sin decir las vetadas, por equipos) | 2C |
| `la-bomba` | La bomba (temporizador oculto + categorías) | 2C |
| `mayor-o-menor` | Mayor o menor exprés (racha, 1 jugador o por turnos; reutiliza la baraja de `lib/game.ts`) | 2C |

Todo el contenido de los juegos (palabras, frases, preguntas, retos) es **original**, escrito para este sitio; no copies listas de otras webs ni de juegos comerciales.

### Idiomas
- Lo nuevo se publica solo en español.
- Las páginas traducidas existentes de El Peaje (en/it/de/fr/pt) se conservan, **sin** su página de «drinking games» ni menciones a alcohol. Sus portadas pasan a ser alternativas hreflang de `/juegos/el-peaje/`, no de `/`.

## Fases

1. **Fase 1 — Base** (un agente): limpieza de alcohol, catálogo + recomendador + tests, portada nueva, `/juegos/`, plantilla y componentes compartidos, ficha `/juegos/el-peaje/`, fichas `guide` provisionales del resto, navegación, sitemap, redirecciones, tests y build en verde.
2. **Fase 2 — Juegos** (tres agentes en paralelo, cada uno solo en sus carpetas): 2A impostor · 2B juegos de frases · 2C juegos de temporizador. **En esta fase no se ejecuta `npm run build`** (tres builds a la vez en el mismo directorio se pisan); se valida con `npx tsc --noEmit`, los tests propios y `npx eslint` sobre los archivos propios.
3. **Fase 3 — Integración y SEO** (un agente): páginas por situación, enlazado interno, retirada/fusión de páginas antiguas, datos estructurados, textos legales y «quién hace esto», build completo, `check:site`, auditoría, QA en navegador.
4. **Fase 4 — Revisión AdSense** (un agente independiente): auditoría contra las políticas de AdSense y de calidad de contenido, corrección de lo que encuentre y lista final de lo que solo puede hacer el titular.

## Pendiente del titular (no lo pueden hacer los agentes)
- Nombre y datos reales del titular para el aviso legal (LSSI) y la página «quién hace esto».
- Confirmar que `help@elpejae.com` recibe correo y que el publisher ID de `ads.txt` es el de su cuenta.
- Revisar, hacer commit, desplegar y volver a solicitar la revisión de AdSense.

## Guía para los agentes de la fase 2

Contrato fijado por la fase 1. Si algo de aquí no basta, anótalo en el registro en lugar de tocar archivos compartidos.

### Qué toca cada juego (y nada más)
| Puedes crear/editar | No toques |
| --- | --- |
| `lib/games/<slug>/meta.ts`, `lib/games/<slug>/content.ts` | `lib/games/index.ts`, `lib/games/types.ts`, `lib/site-routes.ts`, `lib/seo.ts`, `lib/recommender.ts` |
| `lib/games/<slug>/*.ts` (lógica pura) y `lib/games/<slug>/*.test.ts` | `app/games-shared/*` (si necesitas un cambio, anótalo para la fase 3) |
| `app/(es)/juegos/<slug>/page.tsx` y componentes propios en esa carpeta (`*.tsx`, `"use client"`) | layouts, cabecera, pie, sitemap, `public/_redirects`, `scripts/`, `tests/` existentes, otros juegos |
| `app/(es)/juegos/<slug>/<lista>/page.tsx` (páginas de contenido) | `lib/games/<slug>/data/*` lo escribe otro modelo (ver entrada de coordinación): úsalo si existe, no lo reescribas |

Los estilos propios van en un `*.module.css` dentro de `app/(es)/juegos/<slug>/` o reutilizando las clases `gs-*` de `app/games-shared/games.css`, `primary-button` y `secondary-button`.

### Forma exacta de `meta.ts`
Tipo `GameMeta` en `lib/games/types.ts` (documentado campo a campo). Ejemplo real:
```ts
import type { GameMeta } from "../types";
export const meta: GameMeta = {
  slug: "el-impostor",                // = carpeta = URL /juegos/el-impostor/. No cambiar.
  name: "El impostor",
  summary: "1–2 frases: qué se hace.", // tarjetas y recomendador
  players: { min: 3, max: null, ideal: [4, 8] },   // max null = sin límite (12+)
  tones: ["risas"],                    // "tranquilo" | "risas" | "atrevido"
  durations: ["rapido", "normal"],     // rapido <10 min · normal 10–30 · largo 30+
  minutes: [10, 25],
  needsAcquaintance: false,            // true si funciona mucho mejor conociéndose
  status: "guide",                     // "guide" | "playable"
  symbol: "?",                         // glifo decorativo
  materials: "papel y boli",           // opcional
  playPath: undefined,                 // opcional; por defecto /juegos/<slug>/
  related: ["palabras-prohibidas"],    // opcional, slugs existentes
  seo: { title: "≤ 49 car. (se añade « | El Peaje»)", description: "110–165 car., única", h1: "único", kicker: "texto sobre el H1" },
  contentPages: [{ slug: "palabras", title: "…", description: "…", label: "Lista de palabras" }], // opcional
};
```
`content.ts` exporta `content: GameContent` (intro, setup, rules, tips, variants?, faqs 3–6). `tests/catalog.test.ts` valida longitudes, unicidad y que no aparezca el tema vetado.

### De `guide` a `playable`
1. Lógica pura y sus tests en `lib/games/<slug>/` (usa `lib/games/shared/random.ts` con semilla para poder probar).
2. Componente de cliente en `app/(es)/juegos/<slug>/` (p. ej. `impostor-game.tsx` con `"use client"`).
3. En `page.tsx`, pásalo como hijo de la plantilla: `<GamePage game={meta} content={content}><ImpostorGame /></GamePage>`. La plantilla muestra entonces «Juega ahora» arriba y la preparación debajo.
4. Cambia `status: "playable"` en `meta.ts`. Recomendador, tarjetas («Se juega aquí»), JSON-LD (`Game` + `WebApplication`) y botón «Jugar» se actualizan solos.

### API de los componentes compartidos (`app/games-shared/`)
- `game-page.tsx` — `GamePage({ game, content, children?, extra?, playZoneTitle? })` (servidor) y `gameMetadata(meta)` para `export const metadata`. Incluye breadcrumb, JSON-LD de página, juego y FAQ, reglas, consejos, variantes, enlaces a `contentPages` y juegos relacionados.
- `game-card.tsx` — `GameCard({ game, headingLevel? })`, `GameFacts({ game })`, `statusLabel`, `playLabel`.
- `player-list.tsx` (cliente) — `usePlayerList(initial?) → { players, setPlayers, ready }` (persistido en `localStorage` `peaje.players.v1`, ya declarado en /cookies/; renderiza tras `ready`) y `PlayerListEditor({ players, onChange, min?, max?, label? })`.
- `pass-device.tsx` (cliente) — `PassDevice({ to, children, onDone, revealLabel?, doneLabel?, hint? })`: «Pasa el móvil a X», el secreto solo se monta al tocar «Ver». Úsalo con `key={turno}`.
- `countdown.tsx` (cliente) — `useCountdown(ms, { onEnd }) → { remaining, running, start, pause, reset }` y `CountdownDisplay({ remaining })`. Para un temporizador oculto, no pintes el display.
- `lib/games/shared/` (puro, con tests): `createRng(seed)`, `randomSeed()`, `randomInt`, `shuffle`, `pick`, `createDrawPile`/`draw` (sin repetir hasta agotar); `nextTurn`, `previousTurn`, `turnOrder`, `nextActiveTurn`, `roundStarter`; `normalizePlayers`, `cleanPlayerName`, `defaultPlayers`, `playerCountError`.

Ejemplo mínimo de turno con pase de móvil:
```tsx
"use client";
const { players, setPlayers, ready } = usePlayerList();
const [turn, setTurn] = useState(0);
if (!ready) return null;
if (players.length < 3) return <PlayerListEditor players={players} onChange={setPlayers} min={3} />;
return <PassDevice key={turn} to={players[turn]} onDone={() => setTurn(nextTurn(turn, players.length))}><p>Tu palabra: <strong>{word}</strong></p></PassDevice>;
```

### Páginas de contenido `/juegos/<slug>/<lista>/`
1. Añade la entrada a `contentPages` de tu `meta.ts` (slug, title, description, label). Con eso entra sola en el registro de rutas, el sitemap, el breadcrumb (Inicio / Juegos / Juego / Lista) y el bloque «Listas e ideas» de la ficha.
2. Crea `app/(es)/juegos/<slug>/<lista>/page.tsx` con `export const metadata = pageMetadata("/juegos/<slug>/<lista>")` y un `<PageHero path="/juegos/<slug>/<lista>" kicker="…" title="…">` (un solo H1, breadcrumb incluido). `check:site` falla si existe la carpeta sin entrada o la entrada sin página.

### Validación sin build (la fase 2 no ejecuta `npm run build`)
```bash
npx tsc --noEmit                                   # ignora errores en .next/types si aparecen rutas borradas
node --import tsx --test "lib/games/<slug>/*.test.ts" tests/catalog.test.ts tests/recommender.test.ts
npx eslint "lib/games/<slug>" "app/(es)/juegos/<slug>"
```

---

## Registro de progreso

<!-- Añade tu entrada al final con este formato:
### [Fase X · nombre] AAAA-MM-DD HH:MM — estado (en curso | terminado | bloqueado)
- Hecho:
- Archivos clave:
- Decisiones:
- Comprobaciones (comando → resultado):
- Pendiente / dudas:
-->

### [Coordinación] 2026-11-16 — plan creado
- Copia de seguridad de los cambios sin confirmar previos a la migración: `git diff` guardado fuera del repositorio por el coordinador.
- Fase 1 lanzada.

### [Fase 1 · Base] 2026-11-16 — en curso
- Empiezo: lectura del plan, AGENTS.md, README y guías de Next; exploración del código existente.

### [Coordinación] 2026-11-16 — contenido de los juegos delegado a Sol 6.1
- El contenido (palabras, frases, preguntas, retos, tarjetas) lo escribe otro modelo, lanzado a mano por el titular, según `docs/tareas-sol.md`.
- Se entrega en `lib/games/<slug>/data/*.ts` (archivos nuevos, sin imports, `as const`) y `tests/games-content.test.ts`. La fase 1 no debe crear ni tocar esas rutas.
- Los agentes de la fase 2 **usan esos datos si existen** (revisándolos contra las reglas del plan) y solo escriben contenido propio si faltan.

### [Fase 1 · Base] 2026-11-16 — terminado
- Hecho:
  - Limpieza: eliminadas `/juegos-de-beber/` y su página en las 5 traducciones (`drinking` fuera de `LocalPage`, `lib/translations/*`), con 301 en `public/_redirects` (`/juegos-de-beber/` → `/`, traducciones → portada de su idioma). Reescritos `/castigos-para-previas/` (retos y pruebas, misma URL), `/previa/`, `/como-jugar/`, `/sobre-el-juego/`, FAQ y modos (`lib/site-content.ts`), textos del modo Peaje seguro (`app/game.tsx`, `lib/game-i18n.ts`) y metadatos.
  - Catálogo `lib/games/` (tipos, 9 `meta.ts` + `content.ts`, `index.ts`); El Peaje `playable`, el resto `guide` con reglas, consejos, variantes y FAQ reales.
  - Recomendador puro `lib/recommender.ts` (motivo en texto, alternativas, orden estable, lectura/escritura de `?j=&tono=&tiempo=&conocen=`).
  - Portada nueva `/` (recomendador en cliente con estado en la URL, 3 resultados prerenderizados, escaparate de los 9 juegos, texto editorial), índice `/juegos/` con filtros, plantilla `app/games-shared/game-page.tsx` y 9 páginas `app/(es)/juegos/<slug>/page.tsx`. `/juegos/el-peaje/` hereda la portada antigua y enlaza a las guías.
  - Componentes compartidos: `game-card`, `player-list` (persistida), `pass-device`, `countdown`, `games.css`; utilidades puras `lib/games/shared/` (RNG con semilla, mazo sin repetición, turnos, jugadores) con tests.
  - Rutas, sitemap, cabecera y pie (grupos Juegos / Guías de El Peaje / El sitio) derivados del catálogo; breadcrumbs anidados por `parent` (las guías de El Peaje cuelgan de `/juegos/el-peaje/`). Las portadas traducidas son alternativas hreflang de `/juegos/el-peaje/`.
  - `/variantes/` fusionada en `/modos-de-juego/#variantes`; `/desarrollo/` retirada (resumen técnico en `/sobre-el-juego/`); ambas con 301.
- Archivos clave: `lib/games/**`, `lib/recommender.ts`, `lib/site-routes.ts`, `lib/seo.ts`, `lib/i18n.ts`, `app/(es)/page.tsx`, `app/(es)/juegos/**`, `app/games-shared/**`, `app/home-recommender.tsx`, `app/game-filter.tsx`, `app/page-breadcrumb.tsx`, `app/site-header.tsx`, `app/site-footer.tsx`, `app/language-switcher.tsx`, `scripts/verify-export.ts`, `tests/{catalog,recommender}.test.ts`, `lib/games/shared/shared.test.ts`, `public/_redirects`.
- Decisiones fuera del plan:
  - El recomendador admite también 1 jugador (El Peaje y Mayor o menor se juegan solos); 12 = «12+».
  - Contenido largo en `content.ts` aparte de `meta.ts` para que el catálogo que carga el cliente sea pequeño.
  - `npm test` ahora es `node --import tsx --test "tests/*.test.ts" "lib/**/*.test.ts"` para recoger los tests de cada carpeta de juego.
  - Nueva clave `localStorage` `peaje.players.v1` documentada en `/cookies/` y `/privacidad/`.
  - `verify-export` añade: descripciones únicas, breadcrumb según el registro, FAQPage = preguntas visibles en todas las páginas, enlaces sin JS a los 9 juegos en `/` y `/juegos/`, rutas registradas a cualquier profundidad y búsqueda del tema vetado en todo el export.
  - Excepciones conocidas del grep del tema vetado: `public/_redirects` (y su copia en `out/`), por las URLs antiguas que se redirigen, y las expresiones regulares de control en `tests/catalog.test.ts` y `scripts/verify-export.ts`. Ninguna es texto publicado.
- Comprobaciones (comando → resultado):
  - `npm test` → 72 tests, 72 pass.
  - `npx tsc --noEmit` → 0 errores (tras regenerar `.next/types` con el build).
  - `npm run lint` → 0 errores, 7 avisos preexistentes en `tiktok/`.
  - `npm run build` → 61 páginas estáticas, «SEO/security: 55 routes … verified».
  - `npm run check:site` → OK (55 rutas).
  - `npm run audit:site` → PASS 688, WARN 1 (propiedad de `ads.txt`), FAIL 0.
  - Script propio sobre `out/**/index.html` → título, descripción, canonical y H1 únicos en todas las páginas (solo `404` y `_not-found` comparten título/H1 por defecto de Next; son noindex).
  - Capturas a 390 px de `/?j=2&tono=atrevido`, `/juegos/` y `/juegos/el-impostor/` con Chromium sin interfaz: el recomendador lee la URL y la maquetación móvil es correcta.
- Pendiente / dudas (fases 2 y 3):
  - Fase 2: hacer jugables los 8 juegos y añadir sus `contentPages` (p. ej. el título de Yo nunca ya promete «frases»).
  - Fase 3: páginas `/juegos-para-…/`, revisar `docs/` antiguos (siguen hablando de `/juegos-de-beber/`), QA en navegador real, revisar textos legales y «quién hace esto»; la 404 usa la página por defecto de Next (título en inglés), conviene darle `app/not-found.tsx` global.
  - En la captura sin interfaz el botón «ES» del selector de idioma no se vio aunque está en el HTML con `aria-current`; comprobar en un navegador real.

### [Fase 2B · Juegos de frases] 2026-11-16 — en curso
- Empiezo: lectura del plan, AGENTS.md, guías de Next y de `app/games-shared/`; revisión de los datos de `yo-nunca`, `quien-es-mas-probable`, `que-prefieres` y `verdad-o-reto`.

### [Fase 2A · El impostor] 2026-11-16 — en curso
- Empiezo: lectura del plan, AGENTS.md, guías de Next, plantilla `app/games-shared/`, utilidades `lib/games/shared/` y datos `lib/games/el-impostor/data/palabras.ts`. Alcance: solo `lib/games/el-impostor/` y `app/(es)/juegos/el-impostor/`.

### [Fase 2C · Juegos de temporizador] 2026-11-16 — en curso
- Empiezo: lectura del plan, AGENTS.md y guías de Next; Mayor o menor primero. `data/tarjetas.ts` y `data/categorias.ts` aún no existen al empezar.

### [Contenido · Sol 6.1] 2026-11-16 23:05 — terminado
- Hecho: ocho archivos nuevos de datos, sin imports, con exports `as const` y contenido original en español de España; 1.470 entradas en total.
- Archivos y cantidades: `lib/games/el-impostor/data/palabras.ts` (12 categorías × 30 palabras con pista = 360); `lib/games/yo-nunca/data/frases.ts` (240, 80 por tono); `lib/games/quien-es-mas-probable/data/preguntas.ts` (180, 60 por tono); `lib/games/que-prefieres/data/dilemas.ts` (150, 50 por tono); `lib/games/verdad-o-reto/data/verdades.ts` y `retos.ts` (150 cada uno, 50 por tono en cada lista); `lib/games/palabras-prohibidas/data/tarjetas.ts` (150 tarjetas con cinco prohibidas cada una); `lib/games/la-bomba/data/categorias.ts` (90, 30 por tono).
- Validación: `tests/games-content.test.ts` comprueba cantidades, tonos, duplicados normalizados, máximo de 110 caracteres, prefijos, preguntas, pistas que no revelan la palabra, tarjetas y vocabulario vetado. Incluye casos de regresión del filtro para evitar falsos positivos como «adivino».
- Comprobaciones (comando → resultado): `node --import tsx --test tests/games-content.test.ts` → correcto, código 0; `node --import tsx tests/games-content.test.ts` → 8 pruebas aprobadas; `npx eslint lib/games/*/data tests/games-content.test.ts` → correcto, sin errores; `npx tsc --noEmit --strict --target ES2017 --module esnext --moduleResolution bundler --esModuleInterop --skipLibCheck tests/games-content.test.ts` → correcto, código 0.
- Decisiones: la indicación de no repetir palabras entre tarjetas se aplica a sus palabras objetivo; las prohibidas son únicas dentro de cada tarjeta y pueden coincidir entre tarjetas cuando resultan las pistas más obvias. Retos realizables mediante voz, gestos o imaginación, sin material obligatorio, contacto ni terceros. Se respeta la excepción expresa de añadir esta entrada al plan; los demás cambios se limitan a los archivos asignados. No se han ejecutado builds, commits, push ni despliegues.
- Pendiente / dudas: ninguna lista pendiente. Los datos quedan disponibles para la integración por los agentes de los juegos.

### [Fase 2A · El impostor] 2026-11-16 23:30 — terminado
- Hecho:
  - El impostor pasa a `status: "playable"` (3–12 jugadores, `players.max: 12`). Juego completo con un solo móvil en `/juegos/el-impostor/`: lista de jugadores compartida (`usePlayerList`), categorías (mínimo una), 1 o 2 impostores (2 solo con 7+), modo fácil (el impostor ve la pista) y temporizador opcional por pista (20/30/45 s). Reparto con `PassDevice` (secreto sin montar hasta tocar; se vuelve a tapar solo si la pestaña pasa a segundo plano), ronda de pistas con orden en pantalla y primer turno rotatorio, votación «señalad a la vez y apuntad cuántos dedos» con contadores (nunca más votos que jugadores), desempate restringido a los empatados (segundo empate → el impostor se escapa), veredicto en tres pasos (revelar papel → el impostor pillado dice su apuesta en voz alta → se muestra la palabra y el grupo decide si acertó), resumen con marcador acumulado por nombre y «Otra ronda» sin repetir palabra.
  - Recarga a mitad de partida: el estado (reducer puro, JSON) se guarda en `sessionStorage` `peaje.impostor.v1` y se restaura validado, siempre en la pantalla tapada de «Pasa el móvil a…», con aviso «Partida recuperada». Se borra al cerrar la pestaña.
  - Accesibilidad: foco al encabezado de cada paso (con desplazamiento bajo la cabecera fija), `aria-live` en turno, revelados, veredicto y resultado, `role="alert"` al acabar el tiempo, controles nativos (radio/checkbox, botones ≥44 px), tabla de marcador con `caption`/`th`. Sin JS el HTML muestra una explicación y enlace a la lista de palabras (`<noscript>`), además de todas las reglas prerenderizadas.
  - Lógica pura con tests: `logic.ts` (pool por categorías, `pickWord` sin repetición hasta agotar y sin repetir la última al reiniciar, reparto de impostores con semilla, orden rotatorio, `tallyVotes` con empates y desempate, resultado y puntos: grupo gana → +1 a cada inocente; impostor escapa o adivina → +2 a cada impostor; marcador y clasificación) y `game-state.ts` (reducer de fases `setup → reveal → clues → vote → verdict → summary`, guardas y validador del estado guardado).
  - `content.ts` reescrito para el juego en pantalla: preparación, 7 reglas (incluye empates y puntos), 6 consejos (3 para impostor, 3 para el grupo), 4 variantes, 6 FAQ reales. SEO propio: título «Juego del impostor online con un solo móvil», H1 y descripción orientados a «impostor online / con un móvil».
  - Página de contenido `/juegos/el-impostor/palabras/` (entrada en `contentPages`): introducción, cómo jugar sin móvil con narrador y papelitos, cómo elegir categoría, las 360 palabras con su pista por categoría (índice con anclas) y enlaces al juego y a juegos parecidos. Todo prerenderizado.
  - Revisión de `data/palabras.ts` (Sol lo reformateó y corrigió en paralelo mientras yo trabajaba; esperé a que el archivo dejara de cambiar, 23:06, antes de tocarlo): cambiadas «Peaje» → «Gasolinera» (confusión con la marca del sitio), «Bluetooth» → «Emoticono» (marca registrada), «Frisbi» → «Bolos» (marca genericizada), «Crédito académico» → «Carné de estudiante» (poco jugable) y mejoradas las pistas flojas de «Gimnasio» y «Espárrago». Cantidades intactas (12 × 30). Sin alcohol ni temas vetados; ninguna pista contiene su palabra (lo comprueba mi test).
- Archivos clave: `lib/games/el-impostor/{meta,content,logic,game-state}.ts`, `lib/games/el-impostor/logic.test.ts`, `lib/games/el-impostor/data/palabras.ts` (6 entradas), `app/(es)/juegos/el-impostor/{page.tsx,impostor-game.tsx,impostor.module.css}`, `app/(es)/juegos/el-impostor/palabras/page.tsx`.
- Decisiones:
  - Todos (también el impostor) ven la categoría; el modo fácil añade la pista.
  - Votación física (señalar a la vez) + recuento en el móvil: más rápida y robusta que pasar el móvil otra vez para votar en secreto; por eso la puntuación es por bando, no por voto individual.
  - Con dos impostores basta con pillar a uno para que gane el grupo (salvo que adivine la palabra).
  - `reset` («Borrar marcador») conserva las palabras usadas de la sesión para no repetirlas.
- Comprobaciones (comando → resultado):
  - `npx tsc --noEmit` → 0 errores.
  - `node --import tsx --test "lib/games/el-impostor/*.test.ts" tests/catalog.test.ts tests/recommender.test.ts tests/games-content.test.ts` → 35 tests, 35 pass (14 propios).
  - `npx eslint "lib/games/el-impostor" "app/(es)/juegos/el-impostor"` → 0 errores, 0 avisos.
  - Navegador: no pude arrancar mi propio `next dev` (Next 16 solo admite un servidor de desarrollo por carpeta y ya había uno de otro agente en `:3000`); usé ese servidor solo para leer, con Chromium sin interfaz y perfil temporal propio (CDP, 390 px). Resultados: partida completa de 4 (reparto → pistas → voto → veredicto → marcador → otra ronda con palabra distinta y turno rotado), 7 jugadores con 2 impostores + modo fácil + 20 s (pista visible solo al impostor, temporizador que se reinicia al pasar turno), empate → desempate entre los dos → segundo empate → impostores escapan con +2, tope de votos, ocultación al pasar a segundo plano, recarga a mitad del reparto (vuelve tapado con aviso), `/juegos/el-impostor/palabras/` con 360 palabras, sin desbordamiento horizontal, JSON-LD con `WebApplication`, 0 errores de consola. Sin `npm run build`.
- Pendiente / peticiones para la fase 3:
  - Documentar en `/cookies/` y `/privacidad/` la nueva clave de `sessionStorage` `peaje.impostor.v1` (estado de la partida en curso; se borra al cerrar la pestaña).
  - En móvil la cabecera fija (con la fila EN/IT/DE/FR/PT visible en páginas en español) ocupa ~145 px y tapa el contenido al saltar a anclas; lo compenso con `scroll-margin-top` en mi módulo, pero convendría reducirla o fijar `scroll-padding-top` global.
  - `globals.css` no tiene estilo `:disabled` para `.primary-button`/`.secondary-button`; lo añado solo dentro del juego (`impostor.module.css`). Sería mejor global.
  - `PageHero` pone siempre «EP-52 / GUÍA DE RUTA» y el sello «♠»; en páginas de contenido de juegos quizá convenga un texto propio.
  - Comprobar en el build completo (`check:site`, `verify-export`) la nueva ruta `/juegos/el-impostor/palabras/` y la descripción única.

### [Coordinación] 2026-11-17 — cierre de 2B y 2C
- Los agentes de 2B (juegos de frases) y 2C (temporizador) no dejaron entrada de cierre y ya no estaban en ejecución. Estado verificado por el coordinador: los 7 juegos tienen `status: "playable"`, componente de cliente, lógica con tests y página de contenido (`/juegos/<slug>/<lista>/`).
- Comprobaciones: `npx tsc --noEmit` → 0 errores; `npx eslint lib/games "app/(es)/juegos" app/games-shared` → 0 problemas; `npm test` → 130/130 tras actualizar un test desfasado (`tests/seo-security.test.ts` esperaba `Game` para El impostor; jugable es `["Game", "WebApplication"]`, como fija el plan). Carga a 390 px de las 7 fichas en Chromium sin interfaz → sin errores de consola.

### [Fase 3 · Integración y SEO] 2026-11-17 — terminado (salvo lo marcado como pendiente)
- Hecho:
  - Páginas por situación desde `lib/situations.ts` (selección escrita a mano con motivo por juego, consejos y FAQ con FAQPage + ItemList): `/juegos-para-2-personas/`, `/juegos-para-grupos-grandes/`, `/juegos-para-romper-el-hielo/`, `/juegos-rapidos-para-previas/`, `/juegos-de-preguntas-para-amigos/`. Plantilla `app/situation-page.tsx`; cada carpeta tiene un `page.tsx` de 5 líneas (una ruta dinámica en la raíz chocaría con `[lang]`). Registro en `lib/site-routes.ts` (padre `/juegos`), grupo «Según el plan» en el pie, bloque en la portada y en `/juegos/`, y en cada ficha de juego la línea «X aparece en: …». Test `tests/situations.test.ts` (registro, unicidad, longitudes, tema vetado y que cada juego elegido admite el tamaño de grupo).
  - 404 global en español: `app/global-not-found.tsx` + `experimental.globalNotFound` (con dos layouts raíz, `(es)/not-found.tsx` no generaba `404.html`). noindex, cabecera y pie.
  - `/cookies/`: añadidas `peaje.mayor-o-menor.record.v1` (localStorage), `peaje.impostor.v1` y `peaje.cartas-vistas.v1` (sessionStorage). `/privacidad/` lo menciona y enlaza a cookies.
  - `globals.css`: estilo `:disabled` global para `.primary-button` y `.secondary-button`.
  - Textos desfasados: portada y leyenda de `/juegos/` ya no hablan de juegos «solo guía».
  - `scripts/verify-export.ts`: FAQPage obligatoria solo en fichas `/juegos/<slug>` (las listas no tienen FAQ visible).
- Comprobaciones (comando → resultado): `npx tsc --noEmit` → 0 errores; `npm run lint` → 0 errores (7 avisos preexistentes en `tiktok/`); `npm test` → 133/133; `npm run build` → «SEO/security: 67 routes … verified»; `npm run audit:site` → PASS 896, WARN 1 (titularidad de `ads.txt`), FAIL 0; capturas a 390 px de situación, 404 y fichas → maquetación correcta, sin errores de consola.
- Pendiente / dudas:
  - Del titular: nombre y datos reales para aviso legal y «quién hace esto»; confirmar `help@elpejae.com` y el publisher ID de `ads.txt`.
  - `docs/adsense-*.md`, `docs/seo-*.md` siguen citando `/juegos-de-beber/`: son notas internas no publicadas; no se han reescrito.
  - `scroll-padding-top` global (76 px) frente a la cabecera móvil más alta; revisar en un móvil real.
  - QA de partidas completas en navegador real de los juegos de 2B/2C (solo se ha comprobado que cargan sin errores).
  - Fase 4 (revisión AdSense independiente) sin empezar.

### [Coordinación] 2026-11-17 — fase 4 y rescritura de contenido en paralelo
- Se lanzan cuatro agentes a la vez sobre este directorio:
  - **Fase 4 · Revisión AdSense** (agente independiente): audita todo lo publicado y corrige. **No toca `lib/games/*/data/`** (lo están reescribiendo otros a la vez); si ve algo ahí, lo anota en su entrada. Es el único que puede ejecutar `npm run build`, `check:site` y `audit:site`, y solo al final.
  - **Contenido · C1** → `lib/games/yo-nunca/data/frases.ts` y `lib/games/quien-es-mas-probable/data/preguntas.ts`.
  - **Contenido · C2** → `lib/games/que-prefieres/data/dilemas.ts`, `lib/games/verdad-o-reto/data/verdades.ts` y `retos.ts`.
  - **Contenido · C3** → `lib/games/la-bomba/data/categorias.ts` y `lib/games/el-impostor/data/palabras.ts`.
- Objetivo del contenido: sustituir lo insípido o genérico por situaciones concretas, de nicho, con el lenguaje actual de redes (TikTok) sin perder las reglas del plan (cero alcohol, apto para anuncios, sin palabrotas, ≤ 110 caracteres, cantidades exactas, originalidad). Los agentes de contenido validan con `node --import tsx --test tests/games-content.test.ts`, los tests de su juego y `npx eslint`; **no ejecutan build**. El coordinador hace el build final cuando terminen todos.

### [Fase 4 · Revisión AdSense] 2026-11-17 03:35 — terminado
- Hecho (auditoría de todo el texto publicado: `app/**`, `lib/site-content.ts`, `lib/games/*/{meta,content}.ts`, `lib/situations.ts`, `lib/translations/*`, `public/**`, JSON-LD y metadatos):
  - **Contenido restringido**: barrido léxico de alcohol (es/en/it/de/fr/pt), sexual, drogas, apuestas, violencia y menores → cero menciones de alcohol fuera de `public/_redirects` (URLs antiguas) y de las expresiones de control de tests/scripts. Únicos «copas» = palo de la baraja en portugués. Sustituidos tres títulos con vocabulario de apuestas: `lib/games/el-impostor/content.ts` («prepara tu apuesta» → «prepara tu respuesta»), `lib/games/mayor-o-menor/content.ts` («Apuesta de racha» → «Anuncia tu racha»), `lib/games/quien-es-mas-probable/content.ts` («Apuesta de puntos» → «Pronóstico con puntos»). El tono «atrevido» en todas las páginas se describe y se cumple como ligoteo/vergüenza ligera, nunca explícito.
  - **Textos legales**: `app/(es)/aviso-legal/page.tsx` describía el sitio como «un juego de cartas»; ahora describe el sitio de juegos para previas con un solo móvil, declara que los juegos son para grupos de personas adultas, que las penalizaciones/retos los decide cada grupo y son voluntarios y seguros, y amplía «Enlaces externos» (GitHub, Cloudflare, Google). Fechas de «Última actualización» de aviso legal, privacidad y cookies puestas a 17 de noviembre de 2026 (su contenido cambió en la migración: nuevas claves de almacenamiento, nuevo objeto del sitio).
  - **Metadatos honestos**: `lib/site-routes.ts` → la descripción de `/cookies/` prometía «acepta o rechaza … las preferencias de publicidad», que la página no gestiona (no hay CMP); ahora describe solo la analítica opcional. `lib/seo.ts` → `alt` de la imagen OG actualizado al sitio («juegos para previas y quedadas con un solo móvil…»). `app/share-image.png/route.tsx` → la imagen OG decía «JUEGO DE CARTAS ONLINE · 1–8 jugadores»; ahora «JUEGOS PARA PREVIAS · Nueve juegos de grupo · Un solo móvil · Gratis · Sin registro · Sin descargas».
  - **Publicidad**: comprobado que ningún slot renderiza nada (`app/ad-slot.tsx` devuelve `null`), que no se carga `adsbygoogle` en ningún HTML del export, que `/jugar/` y las rutas de juego no tienen publicidad, y que `public/ads.txt` tiene un único registro con formato válido. Privacidad y cookies describen el estado real (sin anuncios) y lo que habrá que configurar antes de activarlos.
  - **Navegación y páginas**: 67 rutas con título, descripción, canonical y H1 únicos; breadcrumbs y FAQPage coherentes con lo visible; 404 global en español y `noindex`; sin páginas vacías ni «próximamente»; enlaces internos sin roturas (audit:site). Datos estructurados sin reseñas, autores ni cifras inventadas.
  - **Limpieza**: eliminados los SVG de plantilla de Next sin uso que se publicaban en la raíz (`public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
- Hallazgos en `lib/games/*/data/` (no corregidos, para los agentes de contenido): el contenido «atrevido» revisado es moderado y apto. Solo tres retos piden exponer datos privados del móvil, lo que puede incomodar a terceros ajenos al juego (prioridad baja):
  - `lib/games/verdad-o-reto/data/retos.ts` → «Lee en voz alta el último mensaje que has enviado, sin decir a quién.» → expone contenido de conversaciones privadas con terceros.
  - `lib/games/verdad-o-reto/data/retos.ts` → «Enseña el último emoji que has usado y explica a quién se lo mandaste.» → ídem, nombra a terceros.
  - `lib/games/verdad-o-reto/data/retos.ts` → «Enseña al grupo la última foto de tu galería o explica por qué no puedes.» → fotos privadas; «explica por qué no puedes» presiona a justificar el pase.
- Comprobaciones (comando → resultado real):
  - `npx tsc --noEmit` → 0 errores.
  - `npm test` → 133 tests, 133 pass.
  - `npx eslint` sobre los archivos editados → 0 problemas.
  - `npm run build` → 67 rutas, «Security: protected 70 static HTML files. SEO/security: 67 routes … verified», código 0.
  - `npm run check:site` → OK (67 rutas), código 0.
  - `npm run audit:site` → PASS 896, WARN 1 (titularidad de `ads.txt`), FAIL 0.
  - `grep` del tema vetado sobre `out/**/*.html` → sin coincidencias; `adsbygoogle` en el export → 0.
- Lista final para el titular (lo que solo puede hacer él antes de volver a solicitar AdSense):
  1. **Identificación LSSI**: nombre o razón social, NIF y domicilio del titular en `/aviso-legal/` (y, si quiere, en «Quién mantiene el proyecto» de `/sobre-el-juego/`). Los agentes no pueden inventarlos; AdSense valora que el responsable sea identificable.
  2. Confirmar que `help@elpejae.com` recibe correo (está en contacto, privacidad, cookies y aviso legal).
  3. Confirmar que `pub-1831631135188737` en `public/ads.txt` es el publisher ID de su cuenta.
  4. **Derechos del meme de los cinco fallos**: `public/images/cinco-fallos.webp` (gato gritando con la mano que señala) y `public/audio/cinco-fallos.mp3` son material de terceros de origen no documentado; la política de AdSense exige no usar contenido protegido sin autorización. Sustituirlos por un recurso propio o con licencia, o retirarlos de `app/game.tsx`, antes de solicitar la revisión.
  5. Desplegar este export, repetir `npm run audit:site -- --base https://elpejae.com` contra producción y comprobar en Search Console que las URLs retiradas (`/juegos-de-beber/` y traducciones, `/variantes/`, `/desarrollo/`) devuelven 301 y que el sitemap nuevo está enviado.
  6. Esperar a que Google reindexe (las URLs antiguas sobre bebidas aún pueden figurar en el índice) y entonces solicitar la revisión de AdSense. Al activar anuncios: no ponerlos en `/jugar/` ni dentro de los juegos, configurar la CMP «Privacidad y mensajes» (ya descrita en privacidad/cookies) y usar solo los slots editoriales previstos.
- Pendiente / dudas:
  - El build se ejecutó a las 03:35 con los `lib/games/*/data/` que había en ese momento; si los agentes de contenido siguen escribiendo, el coordinador debe repetir `npm run build && npm run check:site && npm run audit:site` al cerrar.
  - Las páginas traducidas (en/it/de/fr/pt) siguen siendo más breves que las españolas y solo cubren El Peaje; cumplen, pero si AdSense vuelve a citar «poco valor» convendría valorar ampliarlas o dejarlas fuera del sitemap.
  - `docs/adsense-*.md` y `docs/seo-*.md` (no publicados) siguen citando `/juegos-de-beber/`.

### [Contenido · C3] 2026-11-17 03:36 — terminado
- Hecho:
  - `lib/games/la-bomba/data/categorias.ts`: las 90 categorías reescritas de cero (30 por tono), todas concretas y con muchas respuestas posibles. `tranquilo` = móvil, casa, familia, gustos («Cosas que hay siempre en el cajón de los cables», «Frases de tu padre cuando va conduciendo», «Vídeos que te enseña el algoritmo cuando cree que estás triste»); `risas` = torpezas y vergüenzas pequeñas («Cosas que has contestado al camarero cuando te dice "que aproveche"», «Formas de llamar a alguien cuyo nombre has olvidado», «Letras de canciones que cantaste mal durante años»); `atrevido` = ligoteo y citas, sugerente sin ser explícito («Cosas que te dan el ick en una primera cita», «Señales de que estás en un situationship», «Momentos en los que has hecho un soft launch sin querer»). Se conserva «Cosas que haces cuando alguien te gusta y disimulas fatal».
  - `lib/games/el-impostor/data/palabras.ts`: sustituidas las 4 categorías más sosas manteniendo 12 × 30 = 360 palabras: `lugares` → `grupo-de-whatsapp` («Grupo de WhatsApp»: Audio de siete minutos, En visto, Mucho texto, «Ya llego»…); `cine-y-series` → `videos-de-tiktok` («Vídeos de TikTok»: POV, Storytime, Get ready with me, Tier list…); `viajes` → `piso-compartido` («Piso compartido»: Turno de limpieza, Yogur desaparecido, Nota pasivo-agresiva, Ducha fría…); `planes-de-finde` → `primera-cita` («Primera cita»: Red flag, Ick, Ghosting, Situationship, Soft launch…). Los ids `comida`, `animales` y `deportes` que usa `lib/games/el-impostor/logic.test.ts` se conservan en el mismo orden relativo. Retocadas 15 pistas flojas en las categorías conservadas (Pizza, Ensalada, Helado, Programador, Examen, Apuntes, Horario, Modo avión, Wifi, Contraseña, Captura de pantalla, Cable, Auriculares, Gimnasia, Ritmo).
  - Sin personas reales, marcas de producto ni alcohol; plataformas solo como nombre común (WhatsApp, TikTok, Bizum).
- Comprobaciones (comando → resultado):
  - `node --import tsx --test tests/games-content.test.ts "lib/games/la-bomba/*.test.ts" "lib/games/el-impostor/*.test.ts"` → 28 tests, 28 pass, 0 fail.
  - `npx eslint lib/games/la-bomba/data lib/games/el-impostor/data` → sin errores.
- Pendiente / dudas:
  - `lib/games/el-impostor/content.ts` y la página `/juegos/el-impostor/palabras/` listan las categorías desde `IMPOSTOR_PACKS`, pero si algún texto editorial cita por nombre «Lugares», «Cine y series», «Viajes» o «Planes de finde», el agente de integración debe actualizarlo (no era mi archivo).
  - Los nombres de los packs nuevos contienen «WhatsApp» y «TikTok» como nombre común de plataforma, según el encargo; si la revisión AdSense lo prefiere, se pueden renombrar a «El grupo» y «Vídeos cortos» sin tocar los ids.

### [Coordinación] 2026-11-17 — decisión del titular sobre el meme de los cinco fallos
- El titular indica que `public/images/cinco-fallos.webp` y su audio están generados con IA y los mantiene. Se retira de la lista de pendientes de la fase 4. (Nota del coordinador: la imagen recrea un meme conocido; si AdSense o un tercero lo cuestiona, sustituirla es un cambio de un archivo.)

### [Contenido · C1] 2026-11-17 14:05 — terminado
- Hecho:
  - `lib/games/yo-nunca/data/frases.ts` reescrito por completo: 240 frases nuevas (80 `tranquilo`, 80 `risas`, 80 `atrevido`). No se ha conservado ninguna de las anteriores: casi todas eran genéricas y las pocas aprovechables (stalkear fotos antiguas, cita a ciegas, volver con un ex) se han reescrito con más detalle.
  - `lib/games/quien-es-mas-probable/data/preguntas.ts` reescrito por completo: 180 preguntas nuevas (60 por tono).
  - Las frases son situaciones concretas del móvil, las redes y el día a día, con vocabulario de TikTok (delulu, ick, situationship, soft/hard launch, villain era, Roman Empire, NPC, aura, rent free, canon event…) en menos de un tercio de ellas. Sin alcohol, sin personas reales ni marcas de producto (solo TikTok, WhatsApp, Spotify y Bizum como nombres comunes). `atrevido` se queda en ligoteo, ex y mensajes, sin nada explícito.
- Ejemplos:
  - Yo nunca · tranquilo: «Yo nunca he leído un mensaje desde la notificación para no dejar el doble check azul.» / «Yo nunca he tenido una playlist que se llama literalmente «aaa».» / «Yo nunca he puesto un temporizador de veinte minutos para una siesta de dos horas.»
  - Yo nunca · risas: «Yo nunca he hecho un trend en el salón y mi madre ha entrado justo en el paso difícil.» / «Yo nunca he salido a pasear al perro y he vuelto a por el perro.» / «Yo nunca he caminado como main character con mi canción y me he comido una farola.»
  - Yo nunca · atrevido: «Yo nunca he mandado un «hola» a las 2:17 y lo he borrado a las 2:18.» / «Yo nunca he hecho soft launch de alguien con una foto de dos cafés.» / «Yo nunca he preparado la respuesta a un «¿qué somos?» que nunca han llegado a preguntar.»
  - ¿Quién es más probable? · tranquilo: «…que tenga una «era del pan casero» que dure exactamente dos semanas?» / «…que se sepa los nombres de los perros del barrio y no los de sus dueños?» / «…que vaya por el camino largo a casa solo por acabar una canción?»
  - ¿Quién es más probable? · risas: «…que diga «F» en voz alta en el funeral de un pez?» / «…que suba un vídeo a TikTok y que solo lo vea su madre?» / «…que aplauda cuando el avión aterriza aunque el vuelo durara una hora?»
  - ¿Quién es más probable? · atrevido: «…que entre en su villain era después de un «jaja, ok»?» / «…que haga soft launch con una foto de dos sombras?» / «…que ligue con un «¿tienes la misma funda de móvil que yo?»?»
- Comprobaciones (comando → resultado):
  - `node --import tsx --test tests/games-content.test.ts "lib/games/yo-nunca/*.test.ts"` → 17 tests, 17 pass, 0 fail.
  - `npx eslint lib/games/yo-nunca/data lib/games/quien-es-mas-probable/data` → 0 problemas.
- Pendiente / dudas:
  - La intro de `app/(es)/juegos/quien-es-mas-probable/preguntas/page.tsx` y los textos de la lista siguen valiendo (usan `.length`, que no cambia), pero quien revise el SEO puede querer citar el nuevo tono «de redes» en la intro.
  - Algunas situaciones se parecen entre los dos juegos (soft launch, story para una sola persona, «qué casualidad»). Son listas de juegos distintos y el test no las compara entre sí; si se quiere variedad total al saltar de un juego a otro, se pueden cambiar.
  - No he ejecutado `npm run build`, como se pidió.

### [Contenido · C2] 2026-11-17 — terminado
- Hecho: reescritos desde cero `lib/games/que-prefieres/data/dilemas.ts` (150 dilemas nuevos: 50 tranquilo, 50 risas, 50 atrevido), `lib/games/verdad-o-reto/data/verdades.ts` (150 nuevas: 50 por tono) y `lib/games/verdad-o-reto/data/retos.ts` (150 nuevos: 50 por tono). No se ha conservado ninguna entrada genérica anterior. Contenido concreto y de nicho (móvil, stories, chats, citas, ex), con vocabulario de redes (ick, situationship, rizz, aura, lore, soft/hard launch, NPC, POV, villain era…) usado con moderación.
- Regla añadida por el coordinador, aplicada: ninguna verdad ni reto pide enseñar o leer mensajes, fotos, historial o contactos reales del móvil; los retos piden describir, imitar o inventar. También se han evitado brindis, discotecas, imitar acentos regionales y cualquier referencia a beber.
- Ejemplos de dilemas: tranquilo «Que tu fyp se reinicie de cero cada lunes» / «Que tu fyp sea el de tu madre durante un mes»; «Ser la persona que siempre lleva cargador» / «…que siempre pide cargador»; «Mil seguidores que te adoran» / «Un millón de seguidores que pasan de ti». Risas: «Que te pillen devolviendo un saludo que no era para ti» / «…ensayando una conversación en el espejo»; «Tropezar en público una vez por semana» / «Que se te escape un gallo al hablar una vez al día»; «Que tu madre comente todas tus publicaciones» / «Que tu jefe te siga en TikTok». Atrevido: «Tener rizz pero cero aura» / «Tener aura pero cero rizz»; «Un situationship de seis meses» / «Un ghosting a los dos días»; «Que el ick te llegue en la primera cita» / «…a los tres meses».
- Ejemplos de verdades: tranquilo «¿Qué app abres sin querer cada vez que desbloqueas el móvil?», «¿Qué canon event de tu infancia te explica como persona?», «¿Qué sitio de tu barrio te gustaría gatekeep para que no se llene?». Risas: «¿Cuál es tu momento NPC: hacer algo en automático y darte cuenta tarde?», «¿Qué excusa inventada usas tanto que ya tiene lore propio?», «¿Qué hiciste en una videollamada creyendo que tenías la cámara apagada?». Atrevido: «¿Qué delulu te has creído de un crush por un simple «jaja»?», «¿Qué piropo te dijeron que sigue viviendo rent free en tu cabeza?», «¿Cuál es tu mayor doble check azul sin respuesta y cuánto duró?».
- Ejemplos de retos: tranquilo «Haz un unboxing imaginario del objeto más aburrido que veas en el salón.», «Explica un trend de TikTok a la mesa como si fueras su abuelo.», «Haz de azafata explicando las salidas de emergencia del salón.». Risas: «Haz de NPC de videojuego y repite la misma frase cada vez que alguien te hable, una ronda.», «Imita una videollamada que se congela a mitad de frase.», «Haz de influencer anunciando que deja las redes, con lágrimas incluidas.». Atrevido: «Inventa la bio de una app de citas para la persona de tu derecha.», «Haz el discurso de ruptura más dramático posible dirigido a una planta.», «Haz de Cupido y empareja a dos objetos del salón explicando por qué funcionarían.».
- Comprobaciones (comando → resultado):
  - `node --import tsx --test tests/games-content.test.ts "lib/games/que-prefieres/*.test.ts" "lib/games/verdad-o-reto/*.test.ts"` → 14 tests, 14 pass, 0 fail.
  - `npx eslint lib/games/que-prefieres/data lib/games/verdad-o-reto/data` → sin errores ni avisos.
  - `grep` de «enseña|lee en voz|galería|contactos|historial» en verdades y retos → solo 3 coincidencias inocuas (leer un objeto del salón, «sin enseñar su cara», una pregunta sobre haber enseñado un chat que no pide enseñarlo ahora).
- Pendiente / dudas: algunos retos atrevidos dicen «a la persona de tu derecha/enfrente» o «la persona que elija el grupo» (serenata, consejos, piropo de abuela), sin contacto. Si se quiere un tono aún más suave para gente que no se conoce, se pueden mover a «risas». Hay dos dilemas de «Red flag:»/«Beige flag:» con formato de etiqueta; son intencionados. No he tocado ningún otro archivo.

### [Coordinación] 2026-11-17 — fase 5: cinco juegos nuevos
- Investigación (listas de apps de fiesta 2026 y tendencias de TikTok): se adaptan cinco mecánicas con nombre, textos y contenido propios. `tres-en-cinco` (trend «name 3 in 5 seconds»), `en-la-frente` (adivinar con el móvil en la frente), `en-la-onda` (escala entre dos extremos con objetivo secreto), `paranoia` (pregunta secreta + moneda), `dimelo-sin-decirmelo` (mímica con restricción al azar). Descartado «pasar el móvil a quien…» por solaparse con ¿Quién es más probable?.
- El coordinador ya ha creado `lib/games/<slug>/{meta,content}.ts` provisionales (`status: "guide"`), `app/(es)/juegos/<slug>/page.tsx`, el alta en `lib/games/index.ts`, `tests/catalog.test.ts` y las situaciones. Los agentes de la fase 5 trabajan **solo** en `lib/games/<slug>/**` y `app/(es)/juegos/<slug>/**` de sus juegos, con las mismas reglas que la fase 2 (ver «Guía para los agentes de la fase 2»), y escriben ellos mismos el contenido en `lib/games/<slug>/data/`.
- Agentes: J1 → `tres-en-cinco` + `dimelo-sin-decirmelo`; J2 → `en-la-frente`; J3 → `en-la-onda` + `paranoia`.

### [Fase 5 · J2] 2026-11-17 14:20 — terminado
- Hecho:
  - `en-la-frente` pasa a `status: "playable"`. Flujo: ajustes (jugadores con `usePlayerList`, mínimo 3; packs con «Marcar todos»; turno de 45/60/90 s; inclinación, sonido y vibración activables) → «Le toca adivinar a X» → «Empezar turno» (pide permiso de movimiento en iOS, pantalla completa + bloqueo horizontal donde se pueda, Wake Lock) → cuenta atrás de 3 s «Ponte el móvil en la frente» → palabra enorme a pantalla completa → **abajo = acierto, arriba = paso** con destello verde/naranja de pantalla completa, sonido y vibración opcionales → resumen con acertadas y pasadas (se pueden corregir tocándolas antes de sumar) → «Sumar y pasar el móvil a Y» con marcador acumulado por jugador y ronda.
  - Alternativa sin sensor siempre visible: dos zonas que ocupan media pantalla cada una («↑ Paso» / «↓ Acierto»), teclado (↓ acierto, ↑ paso, Esc termina el turno), aviso «Sin sensor / sin permiso de movimiento: tocad Acierto o Paso» si no llegan lecturas. Permiso denegado en iOS → se juega con botones y se explica cómo reactivarlo (recargar).
  - Detector puro (`tilt.ts`): ángulo de la pantalla respecto al horizonte calculado como `asin(cos β · cos γ)`, igual en vertical y en los dos horizontales (sin saltos de ±90° de gamma). Calibración por jugador con la mediana de las lecturas de la cuenta atrás (descartada si |mediana| > 30°), suavizado exponencial, umbral 40°, zona muerta hasta volver a ≤ 20° del centro (rearme obligatorio), enfriamiento de 700 ms, arranca desarmado (el móvil plano en la mano no dispara). Si el navegador no gira la página (giro bloqueado, iPhone sin API de bloqueo), la palabra se rota ±90° según qué borde del móvil apunta arriba, con histéresis; sin datos se muestra recta y grande.
  - Máquina de estados pura (`logic.ts`): `setup → ready → countdown → playing ⇄ feedback → summary → ready`; acciones fuera de fase son no-op (sin dobles disparos, además de un guardián por ref en el cliente); la palabra en pantalla al acabar el tiempo no cuenta; mazo sin repetición hasta agotar los packs elegidos (`createDrawPile`/`draw` con semilla); 1 punto por acierto, pasar no resta; clasificación con empates.
  - Contenido propio: `data/packs.ts`, 10 packs × 40 = 400 palabras. `content.ts` reescrito (intro, 5 pasos de preparación, 7 reglas, 5 consejos, 3 variantes, 6 FAQ, incluidas el permiso en iPhone y la privacidad del sensor). `meta.ts`: `playable`, resumen y descripción SEO nuevos, `contentPages` → `/juegos/en-la-frente/palabras/` (todas las palabras por pack con índice de anclas, cómo jugar con papelitos, qué pack elegir, cómo inventar un pack, enlaces a juegos parecidos). La ficha añade (vía `extra`) un bloque «¿Jugáis con papelitos?» que enlaza a la lista.
- Archivos clave: `lib/games/en-la-frente/{meta,content,logic,tilt}.ts`, `lib/games/en-la-frente/data/packs.ts`, `lib/games/en-la-frente/{logic,tilt,content}.test.ts`, `app/(es)/juegos/en-la-frente/{page.tsx,en-la-frente-game.tsx,en-la-frente.module.css,device.ts,sound.ts}`, `app/(es)/juegos/en-la-frente/palabras/{page.tsx,palabras.module.css}`.
- Decisiones:
  - Mínimo 3 jugadores (coherente con `meta.players.min` y el recomendador; con 2 también funcionaría, pero no cambio el catálogo).
  - El «escenario» del turno es un `position: fixed` a pantalla completa que tapa la cabecera aunque no haya Fullscreen API (iPhone). Fullscreen se pide sobre el contenedor del juego y solo tras el toque de «Empezar turno»; en iOS no se pide (primero va el aviso de permiso, que necesita el gesto). Al salir del turno se libera Wake Lock, bloqueo de orientación y pantalla completa.
  - Si la página pasa a segundo plano durante el turno, el reloj se pausa y se reanuda al volver (y se vuelve a pedir el Wake Lock).
  - Sin almacenamiento nuevo: solo `peaje.players.v1` (ya documentada). La partida vive en memoria.
  - **Privacidad del sensor (para el texto de `/privacidad/`)**: el juego escucha `deviceorientation` solo mientras hay un turno en pantalla y solo si el jugador tiene activada la inclinación (y, en iOS, ha concedido el permiso). Las lecturas (ángulos beta/gamma) se procesan en memoria en el propio dispositivo para decidir acierto/paso y girar la palabra, y se descartan al instante: no se guardan en `localStorage`/`sessionStorage`, no se envían a ningún servidor ni a la analítica. El permiso de iOS lo gestiona el navegador y dura hasta recargar la página.
  - Contenido: sin personas reales, marcas de producto ni personajes; «TikTok» y «WhatsApp» solo en nombres de pack (nombre común de plataforma). Cambié «Planta medio muerta» por «Planta mustia» para no rozar el filtro de violencia.
- Ejemplos de palabras por pack:
  - Comida: Tortilla de patatas, Pimientos de Padrón, Bocadillo de calamares, Fresas con nata.
  - Animales: Pingüino, Perezoso, Pavo real, Murciélago.
  - Profesiones: Profesor de autoescuela, Presentador del tiempo, Socorrista, Mimo.
  - Objetos de casa: Mando de la tele, Olla exprés, Pinza de la ropa, Zapatillas de estar por casa.
  - Deportes: Salto con pértiga, Petanca, Carrera de sacos, Puenting.
  - Lenguaje de TikTok: Delulu, Ick, Aura, NPC, Rent free, Canon event, Situationship, Soft launch, Villain era, Get ready with me.
  - Cosas del grupo de WhatsApp: Audio de siete minutos, Doble check azul, Buenos días con flores, Mensaje al chat equivocado, Audio a velocidad doble.
  - Piso compartido: Yogur desaparecido, Nota en la nevera, Bolsa de basura que nadie baja, Taladro un domingo, Compañero fantasma.
  - Primera cita: Red flag, Green flag, Llamada de rescate, Despedida en el portal, Love bombing, Friendzone.
  - Momentos cringe: Empujar una puerta de tirar, Decir igualmente al camarero, Despedirse e ir en la misma dirección, Aplaudir al aterrizar el avión.
- Comprobaciones (comando → resultado):
  - `npx tsc --noEmit` → 0 errores (código 0).
  - `node --import tsx --test "lib/games/en-la-frente/*.test.ts" tests/catalog.test.ts tests/situations.test.ts tests/recommender.test.ts tests/seo-security.test.ts` → 46 tests, 46 pass, 0 fail (24 propios: detector, máquina de estados, contenido).
  - `npx eslint lib/games/en-la-frente "app/(es)/juegos/en-la-frente"` → 0 problemas.
  - Sin `npm run build` ni `next dev`, como se pidió; no he probado en navegador ni en un móvil real.
- Pendiente / peticiones para el coordinador:
  - **QA en móvil real** (Android Chrome e iPhone Safari): sensibilidad del gesto (umbral 40°, rearme 20°, enfriamiento 700 ms, en `DEFAULT_TILT` de `tilt.ts`), aviso de permiso de iOS, rotación de la palabra con el giro bloqueado, pantalla completa/bloqueo horizontal en Android y Wake Lock.
  - `Permissions-Policy` (`scripts/security.mjs`) no restringe `accelerometer`, `gyroscope`, `magnetometer`, `fullscreen` ni `screen-wake-lock`, así que por defecto quedan permitidos para el propio origen: **no hace falta cambiarla**. Si se endurece en el futuro, mantener `accelerometer=(self), gyroscope=(self), magnetometer=(self), fullscreen=(self), screen-wake-lock=(self)`. La CSP no afecta (no hay peticiones de red ni recursos nuevos).
  - `/privacidad/`: añadir el párrafo del sensor de movimiento (ver «Privacidad del sensor» arriba). `/cookies/` no cambia.
  - Build completo, `check:site` y `audit:site` para la nueva ruta `/juegos/en-la-frente/palabras/` (descripción de 155 caracteres, título de 49 con sufijo).

### [Fase 5 · J3] 2026-11-17 14:22 — terminado
- Hecho:
  - **En la onda** (`en-la-onda`) pasa a `status: "playable"`. Desde 2 jugadores. Modo **cooperativo** (5, 8 o 10 rondas, suma del grupo y récord de la sesión por número de rondas) y modo **por equipos** (desde 4, equipos A/B alternos según el orden de la lista; se juega a 10, 15 o 20 puntos; opción «el rival adivina izquierda/derecha» = +1). Turno: `PassDevice` a quien da la pista → semicírculo SVG con la diana (franjas 4/3/2) y botón «otra escala» → «Tapar y dar el móvil al grupo» → el grupo coloca la aguja con `input[type=range]` nativo estilizado (flechas, Inicio/Fin) y botones ‹‹ ‹ › ›› de 48 px → (rival) → revelado animado de la diana con puntos y veredicto en `role="status"`. Historial de escalas y puntos al final; «Otra partida» / «Cambiar ajustes».
  - **Paranoia** (`paranoia`) pasa a `status: "playable"`. Desde 3. Tonos risas/atrevido y 0, 1 o 2 comodines por persona. Turno: `PassDevice` a quien lee (con «Otra pregunta» y «Paso este turno») → «Tapar y decir el nombre» → se marca a quién ha nombrado (no a sí mismo) → moneda animada 3D (1,4 s; resultado decidido antes con RNG con semilla) → cara: se revela; cruz: queda en secreto y, si la persona nombrada tiene comodín, puede gastarlo para revelarla. Marcador plegable (turnos, reveladas/secretas, veces nombrado, comodines restantes) y final con «más nombrado» y solo las preguntas reveladas.
  - Privacidad del secreto en Paranoia: la pregunta solo se pinta dentro de `PassDevice` (desmontado al tapar) y otra vez si se revela; en las fases «nombre», «moneda» y «cruz» no está en el DOM. El estado de partida (`ParanoiaMatch`) guarda solo contadores, nunca textos (lo comprueba un test), y la pregunta se descarta al pasar turno. No usa URL ni almacenamiento.
  - Contenido escrito desde cero: `data/escalas.ts` (150 escalas, 50 por tono, extremos ≤ 40 caracteres) y `data/preguntas.ts` (150 preguntas, 75 risas + 75 atrevido, ≤ 110 caracteres). `content.ts` reescritos (intro, 4 pasos de preparación, 7 y 6 reglas, 5 y 4 consejos, 3 variantes, 5 FAQ). `meta.ts`: SEO nuevo, `contentPages`, En la onda con los tres tonos y 10–30 min; Paranoia con `durations: ["rapido", "normal"]` y 10–30 min.
  - Páginas de contenido prerenderizadas con FAQ visible + FAQPage JSON-LD: `/juegos/en-la-onda/escalas/` (cómo dar una buena pista, 3 ejemplos, 150 escalas por tono) y `/juegos/paranoia/preguntas/` (cómo usar la lista, cómo jugar sin móvil, 150 preguntas por tono).
- Archivos clave: `lib/games/en-la-onda/{meta,content,logic}.ts`, `lib/games/en-la-onda/{logic,content}.test.ts`, `lib/games/en-la-onda/data/escalas.ts`; `lib/games/paranoia/{meta,content,logic}.ts`, `lib/games/paranoia/{logic,content}.test.ts`, `lib/games/paranoia/data/preguntas.ts`; `app/(es)/juegos/en-la-onda/{page.tsx,en-la-onda-game.tsx,dial.tsx,en-la-onda.module.css}`, `app/(es)/juegos/en-la-onda/escalas/{page.tsx,escalas.module.css}`; `app/(es)/juegos/paranoia/{page.tsx,paranoia-game.tsx,paranoia.module.css}`, `app/(es)/juegos/paranoia/preguntas/{page.tsx,preguntas.module.css}`.
- Decisiones:
  - Dial de 0 a 100; objetivo al azar entre 6 y 94; puntos por distancia: ≤ 3 → 4, ≤ 9 → 3, ≤ 15 → 2. El rival gana 1 punto si acierta el lado (nunca si la aguja cae justo en el objetivo). Por equipos, la victoria solo se comprueba con los mismos turnos jugados por ambos equipos; un empate en la meta sigue jugando.
  - El récord cooperativo vive solo en memoria mientras la página está abierta: no añade claves de almacenamiento (no hace falta tocar `/cookies/`).
  - Moneda justa (`rng() < 0.5` → cara). Con `prefers-reduced-motion` no hay giro ni transición de aguja/diana y el resultado sale al instante.
  - El test de prefijo de Paranoia admite «¿Quién de aquí…» y sus variantes con preposición («¿A quién de aquí…», «¿Con quién de aquí…»), como el ejemplo del encargo («¿A quién de aquí le darías la contraseña…?»). 7 de las 150 usan esa forma.
  - Las páginas de contenido no reutilizan `yo-nunca/phrase-list-page.tsx` para no depender de la carpeta de otro juego; replican su estructura con estilos propios.
  - Filtro de términos vetados de mis tests (límites de palabra): el del encargo de contenido más `brindis`, `sorbo`, `tabaco`, `sexual`, `desnud`, `armas`, `pistola`, `matar`, `muert`, `suicid`, `politic`, `religio`, palabrotas y, en Paranoia, `dinero`, `sueldo`, `enferm` y peticiones de enseñar o leer contenido del móvil. Con caso de regresión para «Armario», «Adivino» y «Copiar».
- Comprobaciones (comando → resultado real):
  - `npx tsc --noEmit` → 0 errores.
  - `node --import tsx --test "lib/games/en-la-onda/*.test.ts" "lib/games/paranoia/*.test.ts" tests/catalog.test.ts tests/situations.test.ts` → 32 tests, 32 pass, 0 fail.
  - `node --import tsx --test "tests/*.test.ts" "lib/**/*.test.ts"` → 206 tests, 206 pass, 0 fail.
  - `npx eslint lib/games/en-la-onda lib/games/paranoia "app/(es)/juegos/en-la-onda" "app/(es)/juegos/paranoia"` → 0 problemas.
  - Navegador: no comprobado. No hay servidor de Next en marcha (el `:3000` responde 404 a todo y no es Next) y el encargo prohíbe `next dev`/build.
- Ejemplos de contenido:
  - En la onda · tranquilo: «Infravalorado ↔ Sobrevalorado», «Crimen culinario ↔ Receta de la abuela», «Fácil de explicar a tu abuela ↔ Imposible de explicar a tu abuela».
  - En la onda · risas: «Cringe ↔ Aura», «Main character ↔ NPC», «Mentira piadosa ↔ Mentira con lore propio».
  - En la onda · atrevido: «Beige flag ↔ Red flag», «Like en foto vieja: accidente ↔ Like en foto vieja: declaración», «Situationship ↔ Relación oficial».
  - Paranoia · risas: «¿Quién de aquí tendría la villain era más corta de la historia?», «¿Quién de aquí mandaría un audio de siete minutos para decir «vale»?», «¿Quién de aquí le da las gracias al GPS cuando llega?».
  - Paranoia · atrevido: «¿A quién de aquí le darías la contraseña del móvil sin pensarlo?», «¿Quién de aquí reaccionaría a una story de su ex a las tres de la mañana?», «¿Quién de aquí ignoraría una red flag si la persona tiene buena playlist?».
- Pendiente / peticiones para el coordinador:
  - **QA en navegador** (390 px y teclado) de las dos partidas completas: cooperativo con 2, equipos con 4 y rival, revelado con la diana pegada a un borde; Paranoia con cara, cruz + comodín y «Paso este turno». Comprobar que el giro 3D de la moneda se ve bien en Safari de iOS (usa `backface-visibility` con prefijo `-webkit-`).
  - Build completo, `check:site` y `audit:site` para las dos rutas nuevas `/juegos/en-la-onda/escalas/` y `/juegos/paranoia/preguntas/` (títulos de 34 y 42 caracteres sin sufijo; descripciones de 159 y 156).
  - `lib/situations.ts` presenta Paranoia y En la onda con los mismos textos de antes, que siguen siendo ciertos. Si se quiere, citar el modo por equipos de En la onda en `/juegos-para-grupos-grandes/`.
  - Opcional: guardar el récord cooperativo de En la onda en `localStorage` (sería una clave nueva que habría que declarar en `/cookies/` y `/privacidad/`).
  - Los dos `content.test.ts` se pueden unificar con `tests/games-content.test.ts` si el coordinador prefiere tener un solo filtro de contenido.

### [Fase 5 · J1] 2026-11-17 14:25 — terminado
- Hecho:
  - **3 en 5** (`tres-en-cinco`) pasa a `status: "playable"`. Lista de jugadores compartida (`usePlayerList`, mín. 2), tonos combinables, tiempo 5 s (clásico) / 7 s / 10 s (para gente nueva), al fallar «Rebota a la siguiente persona» o «Sale otra categoría», final a 5/10/15 puntos o sin límite, sonido y vibración opcionales. Flujo: «Le toca a X» → «Ver categoría y empezar» (la categoría aparece a la vez que el reloj, nadie piensa con ventaja) → cuenta atrás gigante con barra y pitido por segundo → «Vale» / «No vale» (se puede juzgar antes del cero). Rebote: la misma categoría se enseña a la siguiente persona con el aviso de no repetir; da como mucho una vuelta a la mesa y luego sale otra. Al cerrar una categoría se muestran sus seis respuestas de ejemplo («Valían, por ejemplo…»); durante el rebote no, para no regalar respuestas. Marcador, clasificación con empates, revancha.
  - **Dímelo sin decírmelo** (`dimelo-sin-decirmelo`) pasa a `status: "playable"`. Mín. 4 jugadores; dos equipos formados alternando la lista (vista previa en pantalla y botón «Mezclar equipos al azar», que reordena la lista guardada); quien actúa rota dentro de cada equipo. Ajustes: tonos, 45/60/90 s (60 por defecto), 2–6 rondas, pases 1/2/3/sin límite, restricción «nueva con cada palabra» o «la misma todo el turno». Turno: `PassDevice` a quien actúa (en modo «turno» ve ya su restricción) → «Empezar turno» → tarjeta con la restricción («dila en voz alta») y la palabra («no la digas») → «Acertada (+1)» / «Pasar (n)», pausa (oculta la palabra) y «Acabar turno ya» → resumen del turno con el registro de palabras y restricciones → siguiente. Final tras las rondas elegidas; empate declarado con botón «Ronda de desempate» (o «Una ronda más»), revancha sin repetir palabras.
  - Lógica pura con tests: `lib/games/tres-en-cinco/logic.ts` (pool por tono, `resolveAttempt` con rebote/pase y meta de puntos, `stopMatch`, `standings`, `timeFraction`) y `lib/games/dimelo-sin-decirmelo/logic.ts` (`splitTeams`, `shuffleForTeams`, rotación de actores, `answer` con límite de pases, `finishTurn` por rondas, `addRound`, `stopMatch`).
  - Contenido escrito por mí: `lib/games/tres-en-cinco/data/categorias.ts` (150 categorías, 50 por tono, todas «Di 3…», cada una con 6 ejemplos obvios) y `lib/games/dimelo-sin-decirmelo/data/palabras.ts` (240 palabras/expresiones, 80 por tono) + `data/restricciones.ts` (12 restricciones: solo gestos, solo sonidos, palabras de una sílaba, sin manos, de espaldas, cantando, como un anuncio, solo preguntas, palabras sueltas, a cámara lenta, solo con la cara, documental de animales; todas sin contacto ni riesgo, campo `voz` para saber si se habla).
  - `content.ts` reescritos (intro, 5 pasos de preparación, 7 reglas, 5 consejos, 4 variantes, 6 FAQ cada uno) y `meta.ts` ajustados: tonos tranquilo/risas/atrevido en ambos; 3 en 5 con `minutes: [5, 20]` y `durations: ["rapido", "normal"]`; descripciones SEO con cifras reales; slug, nombres, jugadores mínimos y `related` sin cambios.
  - Páginas de contenido: `/juegos/tres-en-cinco/categorias/` (150 categorías por tono con sus ejemplos, cómo usarla sin web, índice por tono) y `/juegos/dimelo-sin-decirmelo/palabras/` (12 restricciones, cómo jugar con papelitos, 240 palabras por tono), con entradas en `contentPages`.
- Archivos clave: `lib/games/tres-en-cinco/{meta,content,logic,logic.test,content.test}.ts`, `lib/games/tres-en-cinco/data/categorias.ts`, `lib/games/dimelo-sin-decirmelo/{meta,content,logic,logic.test,content.test}.ts`, `lib/games/dimelo-sin-decirmelo/data/{palabras,restricciones}.ts`, `app/(es)/juegos/tres-en-cinco/{page.tsx,tres-en-cinco-game.tsx,tres-en-cinco.module.css,sound.ts}`, `app/(es)/juegos/tres-en-cinco/categorias/{page.tsx,categorias.module.css}`, `app/(es)/juegos/dimelo-sin-decirmelo/{page.tsx,dimelo-game.tsx,dimelo.module.css,sound.ts}`, `app/(es)/juegos/dimelo-sin-decirmelo/palabras/{page.tsx,palabras.module.css}`.
- Decisiones:
  - 3 en 5: el turno avanza siempre; acierto = +1 a quien tenía el turno, fallo nunca resta. Gana el primero en llegar a la meta (sin esperar a cerrar la vuelta), para que las partidas cortas sean cortas. «Pasar» = el grupo pulsa «No vale», sin penalización.
  - Dímelo: palabras organizadas por tono (80 por tono, no por packs) para reutilizar el filtro de tonos del sitio. La restricción se lee en voz alta (el rival la necesita para vigilar); la palabra nunca. Saltarse la restricción, decir/deletrear la palabra o señalar la respuesta → «Pasar». Empate permitido con ronda de desempate opcional (más simple que forzar rondas extra).
  - Sonido: copia propia mínima de los helpers Web Audio en cada carpeta (mismo patrón que Palabras prohibidas) para no importar de carpetas de otros juegos.
  - Tests de contenido propios: cantidades, prefijo «Di 3», ≤ 110 caracteres, duplicados normalizados (minúsculas, sin tildes ni signos), ≥ 6 ejemplos distintos y ≤ 60 caracteres, términos vetados con límites de palabra Unicode (alcohol, bebidas, copas, vino, resaca, brindis, drogas, tabaco, apuestas, sexo, armas, muerte, política, religión, palabrotas…) con casos de regresión («adivino», «armario», «copia», «atragantarse»), y jerga de redes ≤ 1/3 (real: 28/150 categorías y 29/240 palabras).
- Comprobaciones (comando → resultado real):
  - `npx tsc --noEmit` → 0 errores.
  - `node --import tsx --test "lib/games/tres-en-cinco/*.test.ts" "lib/games/dimelo-sin-decirmelo/*.test.ts" tests/catalog.test.ts tests/situations.test.ts tests/recommender.test.ts` → 39 tests, 39 pass, 0 fail.
  - `npx eslint lib/games/tres-en-cinco lib/games/dimelo-sin-decirmelo "app/(es)/juegos/tres-en-cinco" "app/(es)/juegos/dimelo-sin-decirmelo"` → 0 problemas.
  - `npm test` (todo el repo, con el trabajo de J2/J3 en curso) → 206 tests, 206 pass.
  - Longitudes SEO: ficha 3 en 5 título 50 / descripción 145; ficha Dímelo 57 / 153; listas 45 / 152 y 49 / 156.
  - Navegador: **no comprobado**. No hay `next dev` en marcha (el proceso de `:3000` no es Next) y el encargo prohíbe arrancarlo.
- Ejemplos de contenido:
  - 3 en 5 · tranquilo: «Di 3 cosas del cajón de la cocina que nadie sabe para qué guarda» / «Di 3 cosas que te enseña el algoritmo en época de exámenes» / «Di 3 palabras que empiecen por «tele»».
  - 3 en 5 · risas: «Di 3 cosas que hay en el fyp a las 3 de la mañana» / «Di 3 cosas que le dirías a un pato que te mira fijamente» / «Di 3 frases típicas de un audio de WhatsApp de siete minutos».
  - 3 en 5 · atrevido: «Di 3 ick en una primera cita» / «Di 3 cosas que puede significar «en visto a las 3:47»» / «Di 3 frases de tu boda con un crush que aún no sabe que existes».
  - Dímelo · tranquilo: «Paraguas que se da la vuelta» / «Pizzero lanzando la masa» / «Abrir un paquete con mucho celo».
  - Dímelo · risas: «Gaviota que te roba el bocadillo» / «Buscar cobertura con el brazo en alto» / «Empujar una puerta que era de tirar».
  - Dímelo · atrevido: «Duda entre dos besos o la mano» / «Mirar el perfil de tu crush hasta 2019» / «Despedirse en el portal sin saber qué hacer».
- Pendiente / peticiones para el coordinador:
  - QA en navegador de ambos juegos (partida completa a 390 px, teclado, lector de pantalla) y build + `check:site` con las dos rutas nuevas `/juegos/tres-en-cinco/categorias/` y `/juegos/dimelo-sin-decirmelo/palabras/`.
  - Hay ya tres copias casi iguales de `sound.ts` (Palabras prohibidas y mis dos juegos): convendría moverlas a `app/games-shared/sound.ts`.
  - `CountdownDisplay` solo anuncia cada 10 s y los últimos 5; para 3 en 5 uso un reloj propio que anuncia cada segundo. Si se quiere unificar, `CountdownDisplay` podría aceptar `announceEvery`.
  - «Mezclar equipos» reordena la lista de jugadores guardada (`peaje.players.v1`); no añade claves nuevas de almacenamiento. Ninguno de los dos juegos usa `sessionStorage`.
  - `lib/situations.ts` ya cita ambos juegos; los textos siguen siendo ciertos (3 en 5 sigue siendo de turnos de cinco segundos; Dímelo, por equipos y con restricciones).

### [Coordinación · Interfaz «Neón de previa»] 2026-11-17 — aplicada
- Origen: lienzo de diseño revisado por el titular (paleta v2). La skill «stageshow» que pidió el titular no se instaló (el sistema de permisos bloqueó copiarla a `~/.claude/skills/`; además sirve para maquetas de marketing, no para restilar un sitio real); se aplicó sin ella.
- Hecho:
  - Tokens en `:root` (`app/globals.css`): fondo, superficies, crema de carta, un solo color fuerte (`--red`) para la acción principal y tonos apagados (`--tone-tranquilo|risas|atrevido`) solo para detalles.
  - Fuentes con `next/font/google` en `app/fonts.ts` (Bricolage Grotesque, Inter, JetBrains Mono), autoalojadas en el build: 0 referencias a Google en `out/`. Las caras de las cartas de El Peaje conservan su letra clásica y los cuatro temas de baraja no se han tocado.
  - Migración automática de colores en 23 CSS (677 líneas + 112 hex con alfa) por familia de tono conservando luminosidad, con copia previa de los CSS en el directorio temporal del coordinador.
  - `app/neon.css` (cargada la última en los tres layouts raíz): cabecera compacta con menú `<details>` en móvil, botones planos, fichas de juego con cabecera en carta crema, primer resultado del recomendador como carta crema (el rojo solo en su «Jugar»), tarjetas de catálogo con símbolo en el color de su tono, `PassDevice` a pantalla tranquila con el nombre enorme.
  - Selector de idioma de las páginas en español movido al pie (la cabecera móvil baja de ~145 px a 64 px). Las traducciones mantienen el suyo.
  - Arreglos: `fieldset { min-width: 0 }` y campo de nombre con `width: 0` + `flex` (el botón «Añadir» se salía 4 px a 390 px en las rejillas de jugadores).
  - `scripts/verify-export.ts`: el conteo de preguntas visibles excluye el `<summary>` del menú (`.site-menu-toggle`).
- Comprobaciones: `npx tsc --noEmit` → 0; `npm run lint` → 0 errores (7 avisos de `tiktok/`); `npm test` → 206/206; `npm run build` → 77 rutas verificadas; `npm run audit:site` → PASS 1041, WARN 1 (ads.txt), FAIL 0; desbordamiento horizontal medido a 390 px (emulación de dispositivo en Chromium) en las 13 fichas de juego y 13 páginas más → 0; partida de Paranoia con 3 jugadores hasta «Pasa el móvil» → correcta.
- Pendiente: revisar en móvil real; las páginas de las guías antiguas de El Peaje (`/jugar/`, landing traducidas) heredan tokens y fuentes pero no se han rediseñado pantalla a pantalla; los módulos CSS de cada juego mantienen su estructura con la paleta migrada.

### [Coordinación · Interfaz] 2026-11-17 — guías de El Peaje y portada
- Petición del titular: rediseñar las guías de El Peaje; en la portada, quitar el botón principal de El Peaje y que las tres recomendaciones tengan el mismo color.
- Hecho:
  - Portada: las tres recomendaciones son idénticas (tarjeta oscura, un solo botón «Jugar» en crema). Se quitan el botón extra «Reglas» que solo tenía El Peaje en el recomendador y el «Jugar ya» de su tarjeta de catálogo (`app/games-shared/game-card.tsx`); El Peaje queda como los demás juegos.
  - Guías (`/jugar/`, `/como-jugar/`, `/modos-de-juego/`, `/probabilidades/`, `/estrategia/`, `/preguntas-frecuentes/`, `/previa/`): `PageHero` pone cabecera de carta crema a toda página cuyo padre en el registro es `/juegos/el-peaje` (clase `.hero-card`, compartida con las fichas de juego). Pasos numerados, avisos, placa «EP-52», enlaces de texto, tabla de probabilidades y opciones de `/jugar/` con el estilo nuevo.
  - Fallo corregido: en `/probabilidades/` la tabla ensanchaba la rejilla del artículo a 544 px y `overflow-x: clip` cortaba el texto de todos los párrafos por la derecha en móvil. Ahora los hijos de las rejillas editoriales pueden encoger y la tabla se desplaza en su caja.
- Comprobaciones: `tsc` → 0; lint → 0 errores; `npm test` → 206/206; build → 77 rutas verificadas; `audit:site` → PASS 1041, WARN 1, FAIL 0; desbordamiento horizontal medido a 390 px en las 77 rutas del sitemap (excluyendo cajas con desplazamiento propio) → 0.

### [CR-01 · gpt-pwa] 2026-12-02 16:04 — implementación lista para revisión
- Hecho: manifiesto único para español y las traducciones, iconos instalables, registro del service worker en las páginas válidas y declaración de Cache Storage y del registro en cookies y privacidad.
- Archivos clave: `app/manifest.ts`, `app/service-worker-registration.tsx`, `public/peaje-*.png`, `scripts/pwa.mjs`, `scripts/sw.js`, `scripts/security.mjs`, `scripts/verify-export.ts` y `tests/pwa.test.ts`.
- Decisiones: se precargan la portada, el catálogo, las fichas y sus listas en español, además de `/jugar/`. Se guardan los archivos de navegación de Next, fuentes, estilos y recursos de juego. Cada versión se identifica por el contenido precargado y elimina la caché anterior al activarse, cuando se cierran las ventanas que usaban esa versión.
- Comprobaciones: `npm test` → 227/227. ESLint de los archivos de CR-01 y `git diff --check` → sin incidencias. `npx tsc --noEmit` → 46 diagnósticos en `tiktok/` y 6 de rutas de guías nuevas pendientes de registro en ese momento, ninguno en CR-01. Inventario de solo lectura sobre el export previo → 29 documentos, 68 recursos Next referenciados cubiertos y 297 entradas. Chromium sin interfaz sobre el servidor compartido `localhost:3210` → `ERR_CONNECTION_REFUSED` dos veces.
- Pendiente en el export final: comprobar en Chrome DevTools el manifiesto y la activación del worker bajo CSP, probar en modo sin conexión la portada, la navegación por el catálogo hasta un juego no visitado, una partida y una URL sin precarga. Comprobar la limpieza de la caché entre dos exports y la instalación en Android y en Safari para iPhone. Lighthouse ya no incluye la categoría PWA.

### [NAV-03 · gpt-navidad] 2026-12-02 — listo para revisión
- El impostor ofrece Navidad como categoría combinable. La bomba, 3 en 5, Yo nunca y ¿Qué prefieres? ofrecen Habitual, Añadir Navidad y Solo Navidad con los mismos filtros de tono.
- Los enlaces de Navidad, Nochevieja y cena de empresa preseleccionan el contenido navideño con `?pack=navidad`. Los ajustes leen el parámetro en el navegador y las canónicas conservan la ruta del juego. En El impostor, abrir el enlace navideño deja disponible la partida habitual en la ruta sin parámetros.
- Archivos clave: los cinco componentes de juego, `app/(es)/juegos/yo-nunca/pack-selector.tsx`, `lib/games/yo-nunca/packs.test.ts`, `lib/situations.ts` y `app/situation-page.tsx`.
- Comprobaciones: `npm test` → 233/233. `npx tsc --noEmit` y ESLint de los archivos tocados → sin incidencias. Chromium a 390 px en `localhost:3210` → una ronda completa y un elemento del pack original en cada juego, 12 recomendaciones con enlaces navideños en las tres guías, canónicas sin parámetros y partida habitual de El impostor recuperada tras abrir el enlace festivo.
- Pendiente para la publicación: comprobar los enlaces en el export de producción.

### [SEO-05 · opus-og] 2026-12-02 — listo para revisión
- Cada juego del catálogo (los 15 de `GAMES`, incluido Amigo invisible) tiene su imagen para compartir de 1200×630 en `/og/<slug>.png`. Diseño «Neón de previa»: mesa oscura, carta crema centrada con el símbolo del juego en rojo, el nombre, una pastilla con los jugadores y «Se juega con un solo móvil». Detrás asoman dos cartas oscuras con el borde neutro. La marca El Peaje va arriba a la izquierda, con su «P» sin rojo para que el único acento rojo sea el símbolo, y el dominio va abajo a la derecha. Se ha revisado con la skill `interfaz-sin-slop`: sin degradados, brillos, sombras de color ni emojis. Todo lo importante queda en los 640 px centrales, de modo que el recorte cuadrado de WhatsApp lo conserva.
- La ficha `/juegos/<slug>/` y sus listas `/juegos/<slug>/<lista>/` enlazan esa imagen en `og:image` y `twitter:image`, con un `alt` propio. El resto de páginas siguen con `/share-image.png`. Además, el nodo JSON-LD de cada juego incluye `image`.
- Archivos clave: `app/og/[image]/route.tsx` (route handler estático con `generateStaticParams`), `lib/og/share-card.tsx` (plantilla), `lib/og/symbols.ts` (símbolos como trazados SVG) y `lib/og/fonts/` (TTF estáticos de Bricolage 800, Inter 600/700 y JetBrains Mono 700, sacados de los woff2 de `next/font`; ver su README). También `lib/seo.ts` (`shareImage`, `gameShareImagePath`, `gameForPath`), `scripts/verify-export.ts` y `tests/share-images.test.ts`.
- Decisiones: no se usan `opengraph-image` por carpeta para no tocar las carpetas de los juegos, y para que el export escriba archivos `.png` con extensión. Sin peticiones externas en el build: las fuentes son locales y los símbolos (♠♥♦♣★✕✹◠⇄↑✋🎁) son SVG. Si un texto usa un carácter que no está en las fuentes, la generación falla en vez de pedírselo a Google Fonts. Los colores son planos para que cada PNG ocupe poco (56–69 KB).
- Comprobaciones: `npm test` → 236/236, con las 15 imágenes renderizadas con `next/og`: PNG de 1200×630 y menos de 80 KB cada una. `npx tsc --noEmit` → 0 fuera de `tiktok/`. ESLint de los archivos tocados → limpio. Servidor de desarrollo: las 15 imágenes responden `image/png` y las metas de ficha, lista, `/juegos/` y `/jugar/` son las correctas.
- Pendiente para el build final: comprobar que existen `out/og/<slug>.png` y que las metas apuntan bien (`check:site` ya lo verifica: archivo, PNG de 1200×630, menos de 80 KB y `og:image`/`twitter:image` de cada página). Después del despliegue, enviarse por WhatsApp el enlace a una ficha y a una lista.

### [SEO-10 · gpt-preseleccion] 2026-12-02 — listo para revisión
- «Jugar con esta lista» abre Atrevido en Verdad o reto y Risas, Parejas o Difíciles en ¿Qué prefieres? Los dos botones de cada página usan el mismo destino. Los cinco juegos de frases admiten `?tono=` y permiten cambiar la selección en la preparación. El parámetro se lee al montar el componente cliente, como en NAV-03. Las canónicas conservan la ruta del juego.
- Archivos clave: `app/(es)/juegos/yo-nunca/tone-selection.tsx`, `lib/games/yo-nunca/engine/selection.ts` y `lib/games/que-prefieres/lists.ts`. Parejas y Difíciles incluyen los dilemas añadidos por CT-01 y comparten los datos con las páginas de lista. Cada uno guarda por separado sus tarjetas vistas y saltadas.
- Comprobaciones: `npx tsc --noEmit` limpio, `npm test` con 243 pruebas aprobadas y el comprobador de redacción con 0 avisos en 13 archivos. Chromium en `localhost:3210` comprobó los ocho botones, las canónicas, los 150 dilemas publicados de Risas, Parejas y Difíciles, los tonos de los otros tres juegos, el cambio de lista y la convivencia con el pack de Navidad. Capturas a 390 y 1280 px en Kanvas.
- Pendiente para la publicación: verificar el export de producción.

### [LZ-01 · gpt-qa] 2026-12-02 — QA del export de producción
- Chromium a 390 y 1280 px. Partidas con cierre en El Peaje (Turnos rápidos con ambos jugadores), El impostor, Yo nunca y ¿Quién es más probable? (con marcador), Palabras prohibidas, La bomba, Mayor o menor exprés, 3 en 5, En la onda, Paranoia, Dímelo sin decírmelo y Amigo invisible. En ¿Qué prefieres?, Verdad o reto y En la frente se jugó una vuelta de cuatro turnos hasta su reparto, marcador o resumen. UI-06 recoge los cierres que faltan en los juegos sin fin. LZ-04 propone añadir el bloque común a la pantalla final de Amigo invisible.
- Las 93 rutas del sitemap devuelven 200 y tienen un H1 en ambos anchos. Comprobados 122 enlaces internos, las 18 redirecciones 301, las imágenes OG de la ficha y lista de Yo nunca, los cinco packs de Navidad y las cuatro listas con «Jugar con esta lista». En Amigo invisible también se comprobó el aviso de sorteo imposible, la pulsación larga emulada y la ocultación de resultados.
- PWA: manifiesto sin errores de instalación en Chromium, worker activo bajo la CSP, navegación sin red desde el catálogo a 3 en 5 sin haber visitado antes la ficha y aviso propio en Privacidad. La actualización simulada de un segundo worker eliminó la caché antigua. El portapapeles y el enlace a un juego recomendado funcionan desde el cierre de Paranoia.
- Correcciones: `app/neon.css` distingue con subrayados los enlaces de la portada y /jugar/. `en-la-frente-game.tsx` mantiene Tab y Mayús+Tab dentro del turno a pantalla completa. Su módulo CSS sitúa el aviso de sensor debajo de «Terminar turno» para evitar que tape el botón. Capturas y comprobaciones de foco, contraste y desbordamiento en Kanvas.
- Resultado: build de producción y `check:site` correctos (93 rutas y 96 HTML protegidos en el build), `audit:site` con 1315 PASS, 0 FAIL y el aviso de titularidad de ads.txt, 243 tests aprobados, TypeScript sin errores y ESLint con los 7 avisos conocidos de tiktok/. El comprobador de redacción solo marca «En resumen» en 3 en 5, donde es un ejemplo de frase del audio ficticio de la tarjeta.
- Pendiente en móvil real: instalación en Android y Safari iOS, apertura desde el icono en modo avión, giro y orientación de En la frente, animación de la moneda de Paranoia en Safari, pulsación larga de Amigo invisible y hoja nativa de compartir.
- Lighthouse móvil sobre el export final: rendimiento 91 en portada, 92 en catálogo, 90 en El impostor, 92 en /jugar/ y 91 en La bomba. Accesibilidad, prácticas recomendadas y SEO obtuvieron 100 en las cinco rutas.

### [Medición · MED-01] 2026-12-03 (en curso)

- Cloudflare Web Analytics tiene su propio interruptor. El panel de preferencias pide permiso para las finalidades habilitadas. La CSP solo añade la URL del script y la ruta de recogida de métricas cuando se activa el beacon.
- Actualizadas las políticas de cookies y privacidad. Se mantiene el consentimiento porque el beacon lee métricas del navegador y la documentación consultada no acredita todas las condiciones de la exención de la AEPD.
- Comprobaciones con 247 pruebas, ESLint de los archivos modificados, TypeScript y el comprobador de redacción. Capturas de cookies, privacidad y el panel de preferencias a 390 y 1280 px en Kanvas.
- Pendiente el token público de Cloudflare y la comprobación de visitas en el panel tras desplegar. La línea de activación está en [la guía de Cloudflare](cloudflare-analitica-anuncios.md#4-cloudflare-web-analytics-para-el-mvp).

### [CC-01 · gpt-temporadas] 2026-12-03 — implementación lista para revisión

- Despedidas de soltera y soltero tiene una página propia con enlaces desde la portada, fiestas en casa y cumpleaños de adultos. Reutiliza el registro de rutas, el sitemap y la imagen social de las situaciones. Carnaval, San Valentín y cumpleaños de 18 tienen ahora H2, anclas y enlaces a los juegos con el texto de Neon.
- Archivos clave: `lib/situations.ts`, `app/situation-page.tsx`, la ruta de despedidas, `config/seo-refreshes.json` y `tests/situations.test.ts`.
- Verificación: 249 pruebas aprobadas, TypeScript sin errores y redacción sin avisos. ESLint pasó para el sitio. El comando global dio seis errores y siete avisos en `tiktok/`. Chromium verificó la ruta, las anclas, los metadatos y los enlaces a 390 y 1280 px. Capturas en Kanvas.
- Pendiente de publicación: comprobar el sitemap desplegado y avisar por IndexNow.

### [CC-02 · gpt-conversaciones] 2026-12-03 · implementación con contenido provisional

- Conversaciones a dos tiene ficha jugable y lista de preguntas. Usa el mazo compartido de Yo nunca y el cierre de UI-06. De dos a seis personas responden a la misma carta. Pasar cede el turno y saltar cambia la carta. Quien empieza cambia en cada carta.
- Archivos clave en `app/(es)/juegos/conversaciones-a-dos/` y `lib/games/conversaciones-a-dos/`. El catálogo incorpora las rutas al sitemap, al recomendador y a las sugerencias del cierre. La ficha y la lista comparten la imagen OG. Hay enlaces desde el apartado de San Valentín y la guía de preguntas para conocer a tus amigos.
- Verificación: 252 pruebas, ESLint, TypeScript y comprobador de redacción sin avisos. Chromium verificó el flujo de juego, la lista sin JavaScript, los enlaces y la imagen OG. Capturas a 390 y 1280 px en Kanvas.
- Pendiente: sustituir los textos y las 15 preguntas marcadas como provisionales antes de publicar.
### [MED-01 · gpt-metricas] 2026-12-03 · listo para revisión

- Las visitas y las acciones de juego llegan al Worker propio. El Durable Object con SQLite conserva los recuentos hasta 90 días. La estimación de únicos deduplica dentro del día UTC con una huella temporal que rota a medianoche. La medición funciona sin cookies y respeta GPC y DNT.
- Consulta local con `npm run metricas -- --dias 7`. El informe compara con los siete días anteriores y marca el día actual como incompleto. Opción `--json` para guardar una copia local excluida de Git. Se retiró el beacon de Cloudflare Web Analytics y se actualizaron Cookies y Privacidad.
- Verificado con 257 pruebas, ESLint, TypeScript, revisión de textos y Chromium a 390 y 1280 px. Wrangler local confirmó la recogida, la consulta protegida, las 18 redirecciones y la página 404. Se usó el export disponible.
- Tras publicar, comprobar el informe con una visita de prueba y una partida de El Peaje, además de la CSP del export nuevo y el estado del dominio.

### [DIF-02 · gpt-pinterest] 2026-12-07 · implementación con plantilla provisional

- El Worker sirve `/pinterest.xml` con 46 pines de juegos, listas y situaciones en español. Incorpora dos por día UTC desde `PINTEREST_START_DATE`, con Navidad y Nochevieja primero si aún están a tiempo. Los pines publicados mantienen su fecha e identificador.
- El catálogo vive en `lib/pins.ts`, la plantilla en `lib/og/pinterest-card.tsx` y la guía de conexión en `docs/pinterest.md`.
- Verificación local con 270 pruebas, ESLint, TypeScript y revisión de redacción. Wrangler sirvió XML y PNG y confirmó una visita de prueba, una redirección y la 404. Se renderizaron los 46 PNG y se adjuntaron capturas a Kanvas.
- Pendientes el diseño de Opus, el despliegue, la cuenta de empresa, la verificación DNS y la conexión del feed al tablero público.

### [CR-07 · gpt-6.2-sol] 2026-12-21

- Las guías, listas, situaciones y el cierre de partida llevan a listas y planes relacionados. Los índices permiten saltar por tonos, categorías y letras. En Verdad o reto también separan verdades y retos dentro de cada tono.
- El informe semanal muestra páginas por visitante y páginas editoriales por visitante en texto y JSON. Ambas cifras usan la suma de visitantes únicos diarios.
- Chromium comprobó 33 páginas y el cierre de Yo nunca a 390 y 1280 px. Las capturas están en Kanvas. Queda pendiente el export de producción.
