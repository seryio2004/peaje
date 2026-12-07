# Publicar en Pinterest desde El Peaje

1. Desde un ordenador, abre Pinterest y elige **Registrarse → Crear una cuenta para empresa**. Usa un correo que aún no esté asociado a Pinterest y completa el perfil de El Peaje. [Ayuda para crear la cuenta](https://help.pinterest.com/es/business/article/get-a-business-account)
2. Abre **Configuración → Conectar a Pinterest → Sitios web → Conectar → Agregar registro TXT**. Copia el **valor TXT completo** que aparece y pásanoslo. Es público y lo pondremos en **Cloudflare → DNS → Registros**, en un registro TXT en la raíz de `elpejae.com` (nombre `@`). Cuando esté visible, vuelve a Pinterest, introduce `https://elpejae.com` y pulsa **Verificar**. [Ayuda para verificar el dominio](https://help.pinterest.com/es/business/article/claim-your-website)
3. Acordad con quien despliegue la web la fecha de arranque. Cuando el RSS tenga sus primeros dos elementos, abre **Configuración → Crear Pines en lote → Publicar automáticamente → Conectar feed RSS**. Pega `https://elpejae.com/pinterest.xml`, elige un tablero público en **Guardar Pines en** y pulsa **Guardar**. Pinterest puede tardar hasta 24 horas en crear los pines. [Ayuda para conectar el RSS](https://help.pinterest.com/es/business/article/auto-publish-pins-from-your-rss-feed)

## Fecha de arranque del RSS

Configura `PINTEREST_START_DATE` en `vars` de `wrangler.jsonc` con el formato `AAAA-MM-DD`. Elige el día en que vais a conectar el RSS para que el primer lote tenga dos pines. Sin fecha, el feed queda vacío. Cada medianoche UTC se incorporan otros dos elementos hasta agotar la cola. Los anteriores siguen disponibles con su fecha original.

Para la campaña de 2026, las nuevas entradas de Navidad y Amigo invisible se admiten hasta el 23 de diciembre, y la de Nochevieja hasta el 30. Así Pinterest tiene un día para importarlas. Si una entrada caduca antes de llegar a su turno, su hueco pasa al siguiente pin.

Una vez activo, conserva la fecha de arranque y el orden de `lib/pinterest-order.ts`. Añade al final las nuevas rutas para mantener las fechas y los identificadores de los pines existentes.
