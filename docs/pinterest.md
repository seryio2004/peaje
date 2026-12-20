# Publicar en Pinterest desde El Peaje

1. Desde un ordenador, abre Pinterest y elige **Registrarse → Crear una cuenta para empresa**. Usa un correo que aún no esté asociado a Pinterest y completa el perfil de El Peaje. [Ayuda para crear la cuenta](https://help.pinterest.com/es/business/article/get-a-business-account)
2. Abre **Configuración → Conectar a Pinterest → Sitios web → Conectar → Agregar registro TXT**. Copia el **valor TXT completo** que aparece y pásanoslo. Es público y lo pondremos en **Cloudflare → DNS → Registros**, en un registro TXT en la raíz de `elpejae.com` (nombre `@`). Cuando esté visible, vuelve a Pinterest, introduce `https://elpejae.com` y pulsa **Verificar**. [Ayuda para verificar el dominio](https://help.pinterest.com/es/business/article/claim-your-website)
3. Crea dos tableros públicos, uno por idioma. Abre **Configuración → Crear Pines en lote → Publicar automáticamente → Conectar feed RSS**. Pega la dirección del feed en español, elige el tablero correspondiente en **Guardar Pines en** y pulsa **Guardar**. Repite el proceso con el feed y el tablero en inglés. Pinterest puede tardar hasta 24 horas en crear los pines. [Ayuda para conectar el RSS](https://help.pinterest.com/es/business/article/auto-publish-pins-from-your-rss-feed)

| Tablero | Feed RSS | Pines en la cola |
| --- | --- | --- |
| Español | `https://elpejae.com/pinterest.xml` | 67 |
| Inglés | `https://elpejae.com/pinterest-en.xml` | 19 |

## Calendario de publicación

Los dos feeds arrancan el 9 de diciembre de 2026 (`PINTEREST_START_DATE` en `wrangler.jsonc`). Cada uno añade hasta dos pines a medianoche UTC hasta agotar su cola. Los anteriores siguen disponibles con su fecha original. Sin fecha, ambos feeds quedan vacíos.

El 13 de diciembre ya están disponibles los nueve pines en inglés. Al conectar ese tablero, conserva la fecha de arranque.

### Segunda tanda (20 de diciembre de 2026)

Se añaden 25 pines. Las fechas de los 24 pines en español ya publicados no cambian.

- **Español, de temporada:** un segundo pin de Nochevieja (antes y después de las uvas) y otro del amigo invisible para Reyes salen el 21 de diciembre. Se admiten hasta el 30 de diciembre y el 3 de enero, respectivamente.
- **Español, segundos pines:** 13 páginas con buenas búsquedas tienen un segundo pin con otra imagen y otro título. Salen del 5 al 11 de enero, cuando termina la cola actual.
- **Inglés:** la cola se había agotado el 13 de diciembre. Vuelve a arrancar el 21 de diciembre (`PIN_QUEUE_RESTARTS` en `lib/pinterest-order.ts`) con las cinco fichas de juego y un segundo pin de cada lista, hasta el 25 de diciembre.

Un segundo pin se escribe como `"/ruta#2"` en la cola. Su título y descripción van en `VARIANT_COPY` (`lib/pins.ts`) y su imagen en `VARIANT_ART` (`lib/og/pin-content.ts`). Su enlace lleva `utm_campaign=<slug>--2`, así que el informe distingue qué imagen trae más visitas.

Añade las rutas nuevas al final de la cola de su idioma en `lib/pinterest-order.ts`. Usa `PIN_ORDER` para español y `PIN_ORDER_EN` para inglés. Si la cola ya se ha agotado, añade una fecha de reinicio en `PIN_QUEUE_RESTARTS` para que los pines nuevos no salgan todos a la vez.
