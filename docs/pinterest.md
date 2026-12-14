# Publicar en Pinterest desde El Peaje

1. Desde un ordenador, abre Pinterest y elige **Registrarse → Crear una cuenta para empresa**. Usa un correo que aún no esté asociado a Pinterest y completa el perfil de El Peaje. [Ayuda para crear la cuenta](https://help.pinterest.com/es/business/article/get-a-business-account)
2. Abre **Configuración → Conectar a Pinterest → Sitios web → Conectar → Agregar registro TXT**. Copia el **valor TXT completo** que aparece y pásanoslo. Es público y lo pondremos en **Cloudflare → DNS → Registros**, en un registro TXT en la raíz de `elpejae.com` (nombre `@`). Cuando esté visible, vuelve a Pinterest, introduce `https://elpejae.com` y pulsa **Verificar**. [Ayuda para verificar el dominio](https://help.pinterest.com/es/business/article/claim-your-website)
3. Crea dos tableros públicos, uno por idioma. Abre **Configuración → Crear Pines en lote → Publicar automáticamente → Conectar feed RSS**. Pega la dirección del feed en español, elige el tablero correspondiente en **Guardar Pines en** y pulsa **Guardar**. Repite el proceso con el feed y el tablero en inglés. Pinterest puede tardar hasta 24 horas en crear los pines. [Ayuda para conectar el RSS](https://help.pinterest.com/es/business/article/auto-publish-pins-from-your-rss-feed)

| Tablero | Feed RSS | Pines en la cola |
| --- | --- | --- |
| Español | `https://elpejae.com/pinterest.xml` | 52 |
| Inglés | `https://elpejae.com/pinterest-en.xml` | 9 |

## Calendario de publicación

Los dos feeds arrancan el 9 de diciembre de 2026 (`PINTEREST_START_DATE` en `wrangler.jsonc`). Cada uno añade hasta dos pines a medianoche UTC hasta agotar su cola. Los anteriores siguen disponibles con su fecha original. Sin fecha, ambos feeds quedan vacíos.

El 13 de diciembre ya están disponibles los nueve pines en inglés. Al conectar ese tablero, conserva la fecha de arranque. Los 46 primeros pines en español mantienen sus fechas y los seis siguientes se publican del 1 al 3 de enero de 2027.

Para la campaña de 2026, las nuevas entradas de Navidad y Amigo invisible se admiten hasta el 23 de diciembre, y la de Nochevieja hasta el 30. Así Pinterest tiene un día para importarlas. Si una entrada caduca antes de llegar a su turno, su hueco pasa al siguiente pin.

Añade las rutas nuevas al final de la cola de su idioma en `lib/pinterest-order.ts`. Usa `PIN_ORDER` para español y `PIN_ORDER_EN` para inglés.
