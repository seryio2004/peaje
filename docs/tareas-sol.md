# Tareas para Sol 6.1 — contenido original de los juegos

Encargo autocontenido dentro de la migración de `elpejae.com` a un sitio de **juegos para previas que se juegan con un solo móvil**. Trabajas en el repositorio `/home/sk/codes/peaje`. No puedes preguntar al coordinador; si algo no está claro, elige la opción más conservadora y anótala.

## Contexto mínimo

- Plan general y reglas: `docs/migracion-juegos-previas.md` (léelo entero; sus reglas son vinculantes).
- A la vez que tú hay otros agentes modificando código en este mismo directorio. **Tú solo creas archivos nuevos dentro de `lib/games/<slug>/data/` y el archivo `tests/games-content.test.ts`.** No edites ni borres ningún otro archivo, no ejecutes `npm run build`, no hagas commits ni push.
- Tu trabajo es **escribir el contenido** (palabras, frases, preguntas, retos) que después usarán los agentes que programan cada juego.

## Reglas de contenido (obligatorias)

1. **Original**: escrito por ti para este sitio. No copies listas de otras webs, aplicaciones ni juegos comerciales.
2. **Español de España**, coloquial, de colegas de 18 a 30 años. Sin palabrotas en este contenido.
3. **Cero alcohol**: ninguna mención a alcohol, beber, bebidas, tragos, chupitos, cerveza, copas, bares de copas, resaca, borrachera ni fiesta entendida como beber. El tema no existe. Única excepción desde el 20 de diciembre de 2026: la página `/juegos-de-beber/` (ver `docs/juegos-de-beber.md`).
4. **Apto para publicidad**: nada sexual explícito, ni drogas, tabaco, apuestas con dinero, violencia, armas, autolesiones, política, religión, ni burlas por físico, origen, orientación, discapacidad o dinero. Nada que humille o ponga a alguien en riesgo.
5. Tres tonos:
   - `tranquilo`: para gente que se conoce poco; anécdotas, gustos, manías.
   - `risas`: vergüenzas pequeñas, torpezas, situaciones absurdas.
   - `atrevido`: ligoteo, citas, ex, mensajes que no debiste mandar. Sugerente como mucho; nunca explícito.
6. Los **retos** se pueden hacer en un salón, en menos de un minuto, sin material especial, sin salir de casa, sin contacto físico obligatorio, sin llamar o escribir a terceros que no estén jugando y sin riesgo.
7. Frases cortas (máximo 110 caracteres), sin duplicados ni variantes casi iguales, sin nombres de personas reales ni marcas.

## Formato técnico

- Un archivo TypeScript por lista, **sin imports**, con `export const ... = [...] as const;`.
- Los tonos son exactamente las cadenas `"tranquilo"`, `"risas"`, `"atrevido"`.
- Comillas dobles, punto y coma, 2 espacios; texto en UTF-8 con tildes y ¿¡ correctos.

## Entregables

### 1. El impostor — `lib/games/el-impostor/data/palabras.ts`
```ts
export const IMPOSTOR_PACKS = [
  { id: "comida", nombre: "Comida", palabras: [
    { palabra: "Tortilla de patatas", pista: "Se discute si lleva cebolla" },
  ] },
] as const;
```
- 12 categorías (por ejemplo: comida, lugares, profesiones, cine y series, deportes, animales, objetos de casa, viajes, música, vida universitaria, tecnología, planes de finde), con `id` en kebab-case.
- 30 palabras por categoría (360 en total). La `pista` es una frase corta que orienta sin decir la palabra (se le muestra al impostor en el modo fácil).
- Palabras conocidas por cualquiera en España y fáciles de describir hablando.

### 2. Yo nunca — `lib/games/yo-nunca/data/frases.ts`
```ts
export const YO_NUNCA = [
  { tono: "tranquilo", texto: "Yo nunca he fingido que no veía a alguien por la calle." },
] as const;
```
- 80 frases por tono (240). Todas empiezan por «Yo nunca».

### 3. ¿Quién es más probable? — `lib/games/quien-es-mas-probable/data/preguntas.ts`
```ts
export const QUIEN_ES_MAS_PROBABLE = [
  { tono: "risas", texto: "¿Quién es más probable que se pierda con el GPS puesto?" },
] as const;
```
- 60 preguntas por tono (180). Todas empiezan por «¿Quién es más probable que…».

### 4. ¿Qué prefieres? — `lib/games/que-prefieres/data/dilemas.ts`
```ts
export const QUE_PREFIERES = [
  { tono: "tranquilo", a: "Vivir siempre en verano", b: "Vivir siempre en invierno" },
] as const;
```
- 50 dilemas por tono (150). Las dos opciones deben estar equilibradas para que el grupo se divida.

### 5. Verdad o reto — `lib/games/verdad-o-reto/data/verdades.ts` y `retos.ts`
```ts
export const VERDADES = [{ tono: "tranquilo", texto: "¿Cuál es la excusa más mala que has puesto para no ir a un plan?" }] as const;
export const RETOS = [{ tono: "risas", texto: "Imita a alguien del grupo hasta que adivinen quién es." }] as const;
```
- 50 verdades y 50 retos por tono (300 en total). Los retos cumplen la regla 6.

### 6. Palabras prohibidas — `lib/games/palabras-prohibidas/data/tarjetas.ts`
```ts
export const TARJETAS = [
  { palabra: "Playa", prohibidas: ["arena", "mar", "verano", "toalla", "sombrilla"] },
] as const;
```
- 150 tarjetas, cada una con exactamente 5 palabras prohibidas (las más obvias para describirla), en minúsculas. Sin palabras repetidas entre tarjetas.

### 7. La bomba — `lib/games/la-bomba/data/categorias.ts`
```ts
export const CATEGORIAS_BOMBA = [
  { tono: "tranquilo", texto: "Cosas que hay en una cocina" },
] as const;
```
- 90 categorías (30 por tono) con muchas respuestas posibles, para decir una por turno contrarreloj.

### 8. Test de validación — `tests/games-content.test.ts`
Con `node:test` y `node:assert/strict` (mira cualquier archivo de `tests/` como referencia de estilo). Debe comprobar para cada lista:
- las cantidades exactas indicadas arriba (totales y por tono);
- que no hay duplicados (comparando en minúsculas y sin tildes ni signos);
- longitud máxima de 110 caracteres por texto;
- prefijos obligatorios («Yo nunca», «¿Quién es más probable que»);
- exactamente 5 prohibidas por tarjeta, y que ninguna es la propia palabra;
- que ningún texto contiene términos vetados: `alcohol`, `beber`, `bebid`, `trago`, `chupito`, `cerveza`, `copa`, `borrach`, `resaca`, `vino`, `cubata`, `droga`, `porro`, `fumar`, `apost`, `sexo` (revisa falsos positivos como «adivino» y ajusta la expresión con límites de palabra en vez de quitar el término).

## Comprobación antes de terminar

```bash
node --import tsx --test tests/games-content.test.ts
npx eslint lib/games/*/data tests/games-content.test.ts
```
Los dos deben terminar sin errores. No ejecutes `npm run build`.

## Al terminar

Añade **al final** de `docs/migracion-juegos-previas.md` (solo añadir, sin tocar el resto) una entrada:

```
### [Contenido · Sol 6.1] AAAA-MM-DD HH:MM — terminado
- Hecho: (archivos y cantidades reales)
- Comprobaciones (comando → resultado):
- Pendiente / dudas:
```

Si no puedes completar alguna lista, entrega las que tengas completas, deja el test ajustado a lo entregado y anota con claridad qué falta.
