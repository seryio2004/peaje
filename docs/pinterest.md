# Publicar en Pinterest desde El Peaje

1. Desde un ordenador, abre Pinterest y elige **Registrarse → Crear una cuenta para empresa**. Usa un correo que aún no esté asociado a Pinterest y completa el perfil de El Peaje. [Ayuda para crear la cuenta](https://help.pinterest.com/es/business/article/get-a-business-account)
2. Abre **Configuración → Conectar a Pinterest → Sitios web → Conectar → Agregar registro TXT**. Copia el **valor TXT completo** que aparece y pásanoslo. Es público y lo pondremos en **Cloudflare → DNS → Registros**, en un registro TXT en la raíz de `elpejae.com` (nombre `@`). Cuando esté visible, vuelve a Pinterest, introduce `https://elpejae.com` y pulsa **Verificar**. [Ayuda para verificar el dominio](https://help.pinterest.com/es/business/article/claim-your-website)
3. Crea dos tableros públicos, uno por idioma. Abre **Configuración → Crear Pines en lote → Publicar automáticamente → Conectar feed RSS**. Pega la dirección del feed en español, elige el tablero correspondiente en **Guardar Pines en** y pulsa **Guardar**. Repite el proceso con el feed y el tablero en inglés. Pinterest puede tardar hasta 24 horas en crear los pines. [Ayuda para conectar el RSS](https://help.pinterest.com/es/business/article/auto-publish-pins-from-your-rss-feed)

| Tablero | Feed RSS | Pines en la cola |
| --- | --- | --- |
| Español (general) | `https://elpejae.com/pinterest.xml` | 86 |
| Inglés | `https://elpejae.com/pinterest-en.xml` | 64 |
| Juegos para parejas | `https://elpejae.com/pinterest/parejas.xml` | 11 (desde el 22 dic) |
| Juegos para fiestas en casa | `https://elpejae.com/pinterest/fiestas.xml` | 41 (desde el 21 dic) |
| Preguntas y dilemas para amigos | `https://elpejae.com/pinterest/preguntas.xml` | 10 (desde el 7 ene) |

A 26 de diciembre de 2026 solo están conectados los dos feeds generales. Los tres tableros por tema están pendientes de crear y conectar en Pinterest; mientras tanto, sus feeds sirven pines pero no se publican en ningún tablero.

## Calendario de publicación

Los feeds arrancan el 9 de diciembre de 2026 (`PINTEREST_START_DATE` en `wrangler.jsonc`). Hasta el 21 de diciembre salieron dos pines por día UTC en cada idioma; desde el **22 de diciembre de 2026** el ritmo baja a **un pin por día UTC** por idioma para no saturar una cuenta nueva. Los anteriores siguen disponibles con su fecha original. Sin fecha, los feeds quedan vacíos.

El 13 de diciembre ya están disponibles los nueve pines en inglés. Al conectar ese tablero, conserva la fecha de arranque.

### Segunda tanda y tableros por tema (20 de diciembre de 2026)

Se añaden 32 pines nuevos (25 de la segunda tanda y 7 de temporada para febrero). Las fechas de los 24 pines en español ya publicados no cambian.

- **Español, de temporada (con 6–8 semanas de adelanto):**
  - **21 de diciembre:** segundo pin de Nochevieja (hasta el 30 dic) y amigo invisible para Reyes (hasta el 3 ene).
  - **22 y 23 de diciembre:** tres pines de San Valentín (juegos para parejas en casa, ¿Qué prefieres? para parejas y preguntas de Conversaciones a dos), que enlazan a `#san-valentin` cuando existe sección propia, más la ficha de parejas en casa adelantada. Se admiten hasta el 12 de febrero.
  - **24 de diciembre:** dos pines de Carnaval (fiesta de Carnaval en casa con enlace a `#carnaval` y palabras de En la frente para disfraces). Se admiten hasta el 8 de febrero.
- **Español, segundos pines:** 13 páginas con buenas búsquedas tienen un segundo pin con otra imagen y otro título. Salen del 7 al 13 de enero, al final de la cola actual.
- **Inglés:** la cola se había agotado el 13 de diciembre. Vuelve a arrancar el 21 de diciembre (`PIN_QUEUE_RESTARTS` en `lib/pinterest-order.ts`) con las cinco fichas de juego, cinco segundos pines de listas y dos pines de San Valentín el 26 de diciembre.
- **Tableros por tema (nuevos):** los feeds `/pinterest/parejas.xml`, `/pinterest/fiestas.xml` y `/pinterest/preguntas.xml` reparten los 48 pines en español aún no publicados el 20 de diciembre, manteniendo su fecha original y sin repetir ninguno de los 24 ya subidos al tablero general. Conviene crear esos tres tableros en Pinterest con nombres claros y conectar cada RSS a su tablero.

### Tercera tanda en inglés (26 de diciembre de 2026)

La cola en inglés se acababa el 9 de enero. Se añaden 34 pines al final, uno al día del **10 de enero al 12 de febrero de 2027**, el mismo día en que termina la cola en español. Los 30 anteriores conservan fecha, orden y GUID, y como no hay hueco no hace falta fecha de reinicio.

- **Primeros pines** de la portada en inglés (`/en/`) y del índice de juegos (`/en/games/`), que no tenían.
- **San Valentín:** tres pines entre el 10 y el 14 de enero, con las preguntas para parejas y las categorías de 5 segundos. No tienen fecha límite en `SEASONAL_DEADLINES` porque con el arranque actual salen un mes antes. Si se cambia `PINTEREST_START_DATE`, hay que añadirla.
- **Más pines** (del segundo al quinto) para las siete fichas, sus listas y las cuatro páginas por ocasión, cada uno con otra carta u otra regla del juego.

### Cuarta tanda: packs de Carnaval (26 de diciembre de 2026)

Los cinco juegos con pack de Carnaval estrenan pin propio en español: El impostor, La bomba, 3 en 5, Yo nunca y ¿Qué prefieres?. Van justo después de los dos pines de Carnaval ya publicados (26 y 27 de diciembre), así que salen del **28 de diciembre de 2026 al 1 de enero de 2027**, antes de que se acabe la fiesta, y su enlace abre el juego con `?pack=carnaval`. Se admiten hasta el 8 de febrero y se asignan al tablero de fiestas.

El 27 de diciembre se suman la ficha de Concurso de disfraces (2 de enero) y En la frente con el pack Disfraces (3 de enero).

La cola en español pasa de 79 a 86 pines y los posters publicados hasta el 27 de diciembre conservan fecha, orden y GUID. El último pin en español se mueve del 12 al **19 de febrero de 2027**; la cola en inglés no cambia y sigue terminando el 12 de febrero.

### Pines de vídeo (reutilización de TikTok)

El calendario de subida manual con los vídeos ya montados en `tiktok/` (títulos, descripciones sin hashtags de TikTok y enlaces con `utm_medium=video`) está en [docs/pinterest-videos.md](pinterest-videos.md).

Un segundo pin o uno de temporada se escribe como `"/ruta#variante"` en la cola. Su título y descripción van en `VARIANT_COPY` (`lib/pins.ts`) y su imagen en `VARIANT_ART` (`lib/og/pin-content.ts`). Su enlace lleva `utm_campaign=<slug>--<variante>`, así que el informe distingue qué imagen trae más visitas.

Añade las rutas nuevas al final de la cola de su idioma en `lib/pinterest-order.ts` (y asígnales tema en `PIN_TOPICS` si son en español). Usa `PIN_ORDER` para español y `PIN_ORDER_EN` para inglés. Si la cola ya se ha agotado, añade una fecha de reinicio en `PIN_QUEUE_RESTARTS` para que los pines nuevos no salgan todos a la vez.
