# Cloudflare, analítica y anuncios de El Peaje

> **Despliegue actual (Workers):** `wrangler.jsonc` sirve `out/` como Workers Static Assets y asocia el Worker a `elpejae.com`. Las instrucciones de Cloudflare Pages y GitHub Actions más abajo describen una configuración anterior y no deben usarse para publicar esta versión. Para el dominio y el SEO sigue [SEO y seguridad](seo-y-seguridad.md).

> **Medición actual (MED-01):** el Worker recibe las métricas propias en `/api/v` y guarda recuentos en SQLite. Tras el despliegue, `npm run metricas -- --dias 7` consulta el informe con la clave de `.env.local`. Las instrucciones de Web Analytics y sus variables de entorno que siguen son históricas.

> **Web Analytics (22 de diciembre de 2026):** Cloudflare inserta su script en el HTML (instalación automática) y la CSP de `scripts/security.mjs` lo permite. Se carga sin pedir consentimiento, como en el resto de sitios del titular, y las políticas lo explican. Los datos llegan al panel de métricas filtrados por el dominio `elpejae.com`. Para apagarlo: Cloudflare → Web Analytics → Manage site → Disable.

Actualizado: 5 de octubre de 2026.

## Estado de la implementación

La aplicación sigue siendo una exportación estática de Next.js (`out/`). No necesita un servidor Next ni un dominio comprado para publicarse en Cloudflare Pages.

Implementado: registro central de eventos, IDs estables, almacenamiento aislado, preferencias por finalidad, carga condicional de Cloudflare Web Analytics, puntos de integración editorial sin anuncios ni placeholders, perfiles de entorno y workflow de despliegue. Todas las métricas y espacios publicitarios están desactivados por defecto.

Pendiente en servicios externos: crear el proyecto Pages, conectar credenciales, publicar y obtener el token de Web Analytics. No se ha publicado automáticamente ni se ha conectado una cuenta. CMP certificada, GA4/Zaraz y AdSense son fases posteriores; no hay scripts de Google ni anuncios reales en esta versión.

## 1. Preparar el entorno

Usa Node.js 22 (incluido en `.nvmrc`; Wrangler lo requiere):

```bash
nvm install
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

En Windows sin nvm, instala Node.js 22 y copia los archivos desde el explorador. Los ejemplos no contienen credenciales reales. No subas los archivos `.local`.

| Comando | Perfil | Resultado |
| --- | --- | --- |
| npm run dev | development | Servidor local |
| npm run build:staging | staging | Exportación con noindex |
| npm run build:production / npm run build | production | Exportación indexable |
| npm run preview / npm start | Sin recompilar | Sirve out con Wrangler |

Los valores base están en `config/environments/`. Prioridad ascendente: perfil, `.env`, `.env.local`, `.env.<perfil>.local`, variables del proceso/CI. `NEXT_PUBLIC_APP_ENV` lo fija el comando. Staging compila con `NODE_ENV=production`, nunca con un valor inventado de NODE_ENV.

Las variables NEXT_PUBLIC se incorporan al JavaScript durante el build: cambiar valores en Cloudflare después de subir `out/` no modifica ese build. Hay que recompilar y desplegar. Nunca contienen secretos.

| Variable | Finalidad |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | URL canónica sin barra final; afecta enlaces compartidos, metadata y sitemap |
| NEXT_PUBLIC_ANALYTICS_ENABLED | Habilita la medición local de partidas con consentimiento |
| NEXT_PUBLIC_ANALYTICS_DEBUG | Consola local; forzado a false en build de production |
| NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_ENABLED | Habilita el beacon con token válido y consentimiento |
| NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN | Token público del fragmento Web Analytics; 32 caracteres hexadecimales |
| NEXT_PUBLIC_ADS_ENABLED | Reservada; no muestra anuncios ni placeholders |
| PAGES_BASE_PATH | Vacío en Cloudflare; /peaje para el alojamiento actual de GitHub |

Para Cloudflare, copia `.env.production.example` a `.env.production.local` y `.env.staging.example` a `.env.staging.local`. Sustituye los nombres de proyecto de ejemplo por los reales. No conserves localhost como URL de producción. Staging usa un sitemap vacío y noindex en HTML y cabecera `X-Robots-Tag`; esto no restringe el acceso. Si necesitas staging privado, añade control de acceso.

## 2. Primera publicación sin dominio

Este repositorio prepara **Direct Upload mediante Wrangler/GitHub Actions**. No necesitas configurar otra integración de builds en el panel.

1. Crea tu cuenta Cloudflare.
2. Autentica Wrangler en tu equipo:
   `npx wrangler login`.
3. Crea el proyecto (nombre de ejemplo, puede estar ocupado):
   `npx wrangler pages project create el-peaje --production-branch main`.
4. Cambia también `name` en `wrangler.jsonc` si eliges otro nombre.
5. Configura `NEXT_PUBLIC_SITE_URL=https://TU-PROYECTO.pages.dev` en `.env.production.local`, con métricas y anuncios en false.
6. Ejecuta:

```bash
npm run lint
npm test
npm run build:production
npx wrangler pages deploy out --project-name TU-PROYECTO --branch main
```

Cloudflare devolverá la URL real. Comprueba inicio, /jugar/, recarga directa de /cookies/, imágenes y audio. Cloudflare debe servir la raíz sin /peaje. Si el nombre asignado cambia, corrige SITE_URL y vuelve a compilar.

Para una preview estable, configura la URL de staging según el alias que devuelva Cloudflare y ejecuta:

```bash
npm run build:staging
npx wrangler pages deploy out --project-name TU-PROYECTO --branch staging
```

No publiques un build de staging en main ni el de producción en staging: el perfil queda dentro del artefacto.

Referencia: [Next.js estático en Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) y [Direct Upload con CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/).

## 3. Activar GitHub Actions

El workflow `.github/workflows/deploy-cloudflare.yml` está preparado pero permanece desactivado hasta establecer la variable de repositorio `CLOUDFLARE_DEPLOY_ENABLED=true`.

Crea los entornos de GitHub `production` y `staging`. En cada uno configura:

| Tipo | Nombre | Valor |
| --- | --- | --- |
| Secret | CLOUDFLARE_API_TOKEN | Token restringido a la cuenta, permiso Account / Cloudflare Pages / Edit |
| Secret | CLOUDFLARE_ACCOUNT_ID | ID de la cuenta |
| Variable | CLOUDFLARE_PROJECT_NAME | Nombre del proyecto creado |
| Variable | SITE_URL | URL de producción o alias de staging |
| Variable | ANALYTICS_ENABLED | false al principio |
| Variable | CLOUDFLARE_ANALYTICS_ENABLED | false al principio |
| Variable | CLOUDFLARE_ANALYTICS_TOKEN | Token público del beacon, después |
| Variable | ADS_ENABLED | false al principio |

No pegues el API token en código, NEXT_PUBLIC ni mensajes. El token de API y el del beacon son distintos.

Los pushes a main usan production; los de staging usan staging. También puedes lanzarlo manualmente desde esas ramas. El workflow comprueba configuración, instala con npm ci, ejecuta lint/tests, compila y publica. El workflow existente de GitHub Pages se conserva: desactívalo en Actions cuando hayas comprobado Cloudflare y quieras cerrar esa publicación paralela. Hasta entonces pueden publicarse ambas.

## 4. Cloudflare Web Analytics para el MVP

1. Añade `elpejae.com` en Cloudflare Web Analytics en modo manual y copia el token público del fragmento JavaScript.
2. En `config/environments/production.json`, sustituye la línea del beacon por esta con el token real. Recompila y despliega.

   ```json
   "NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_ENABLED": "true", "NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN": "TOKEN_PUBLICO",
   ```

3. Desactiva la inyección automática en Cloudflare. El sitio inserta el beacon después de que aceptes la analítica.
4. En incógnito, verifica que el navegador solo solicita `static.cloudflareinsights.com/beacon.min.js` tras aceptar la analítica. Comprueba en el panel que Cloudflare recibe visitas y tiempos de carga.

El beacon funciona sin cookies y lee métricas del navegador para enviarlas a Cloudflare. Mantenemos el consentimiento previo porque la ausencia de cookies por sí sola no acredita la exención de medición de audiencia. [Artículo 22.2 LSSI](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a22) y [guía de la AEPD](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf).

**Web Analytics no es el receptor de los eventos personalizados de partida.** En este MVP estos pasan por la capa local y pueden verse en consola de development/staging con debug habilitado; no se almacenan en un backend ni aparecerán como game_start en el panel de Cloudflare.

Referencias: [Instalación de Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/) y [seguimiento de navegación SPA](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/).

## 5. Contrato de eventos y almacenamiento

`lib/game-catalog.ts` asigna IDs explícitos a tipos de pregunta, categorías, variantes, número de jugadores y dificultad. No dependen del texto traducido ni de posiciones de arrays. Conserva los IDs existentes al cambiar etiquetas; un concepto distinto necesita un ID nuevo. El peaje es un paso, no una pregunta que se pueda saltar.

| Evento | Momento |
| --- | --- |
| game_start | Se crea una partida, incluida la repetición |
| game_end | Se alcanza el final por recorrido, mazo o límite de fallos; una vez |
| game_abandon | Nueva configuración, salida de la ruta o pagehide sin bfcache; una vez si seguía abierta |
| game_repeat | Se pulsa Jugar otra vez después de terminar; también emite el nuevo game_start |
| game_share | Compartir nativo termina correctamente o copiar enlace se completa (El Peaje; en el resto de juegos, «Compártelo con el grupo» del final de partida, con game_slug) |
| game_next_click | Se abre uno de los dos juegos recomendados al final de una partida; lleva game_slug (juego terminado) y target_slug (juego abierto) |

No hay función de saltar preguntas ni métrica de salto, por decisión del proyecto.

Los eventos incluyen schema_version, environment, session_id, game_id, IDs del catálogo y valores numéricos relevantes. No envían texto libre, contenido de cartas, nombres, emails ni URLs. Compartir con éxito no prueba que otra persona haya leído el enlace. El abandono al cerrar es orientativo: un cierre forzado del móvil puede no emitir pagehide. Ir a segundo plano no se considera abandono; bfcache conserva la partida.

`lib/analytics.ts` es el punto de entrada. `registerAnalyticsAdapter` permite conectar un receptor futuro; devuelve una función para retirarlo. El adaptador debe respetar también la CMP del proveedor. Los fallos del receptor no rompen el juego. No hay cola ni reenvío retroactivo: una partida iniciada sin permiso no genera un final huérfano si se acepta a mitad.

Todo acceso localStorage/sessionStorage vive en `lib/storage.ts`, con fallback si está bloqueado:

| Clave | Almacén | Finalidad / duración |
| --- | --- | --- |
| peaje.consent.v2 | localStorage | Preferencias, 180 días; al caducar se solicita otra elección |
| peaje.analytics-session.v1 | sessionStorage, solo con permiso y métricas habilitadas | ID y contador por pestaña; nueva sesión tras 30 minutos sin eventos |

No se guarda la partida ni un identificador permanente de visitante. La revocación borra la sesión analítica desde el runtime y olvida el seguimiento de la partida; no borra datos que un proveedor ya hubiera recibido.

## 6. CMP + GA4 o Zaraz (siguiente fase)

El panel actual es una base de preferencias, **no una CMP certificada**. No reutilices la aceptación actual como autorización automática para proveedores futuros: actualiza textos, incrementa la versión de consentimiento y recaba la elección aplicable.

Antes de integrar:
1. Completa responsable, contacto, proveedores, finalidades, plazos y política de privacidad/cookies.
2. Elige la CMP y define cómo sincronizar sus decisiones con la capa central.
3. Configura GA4 y su consentimiento, sin cargar herramientas opcionales antes de la decisión correspondiente. Añade el adaptador con los nombres/propiedades del contrato y verifica denegación, aceptación y revocación.
4. Registra solo las dimensiones necesarias. Evita usar game_id/session_id como dimensiones de informes de alta cardinalidad.
5. Si eliges Zaraz, recuerda que en Pages requiere **dominio personalizado**. No bloquea publicar ahora el MVP en pages.dev.
6. Evita enviar el mismo evento mediante GA4 directo y Zaraz simultáneamente.

Referencia: [Zaraz en Pages](https://developers.cloudflare.com/pages/how-to/enable-zaraz/).

## 7. Comprar y conectar el dominio, después

Puedes comprarlo en Cloudflare u otro registrador. Añádelo primero desde Pages > Custom domains y sigue la configuración DNS indicada; no crees únicamente un CNAME por tu cuenta. Actualiza SITE_URL, la propiedad de analítica y los enlaces públicos, y vuelve a desplegar. Define un único dominio canónico y redirecciones para las otras variantes.

Referencia: [Dominios personalizados de Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## 8. AdSense y medición de impacto (fase final)

`AdSlot` conserva puntos de integración editorial: `after-rules`, `after-modes`, `after-faq`, `after-previa`, `about-rail`, `after-situation-picks`, `after-situation-faq`, `after-catalog-list`, `after-list-editorial`, `after-list-faq` y `after-editorial-article`. No renderiza nada ni placeholders, aunque `NEXT_PUBLIC_ADS_ENABLED=true`. Se han retirado los anuncios pospartida y se excluyen contacto, compartir, páginas legales y todas las rutas de juego (`/jugar/`, `/en/play/`, `/juegos/<slug>/`, `/en/games/<slug>/`). Consulta [el informe de preparación](adsense-readiness.md) antes de integrar un proveedor.

### Preparación técnica de CSP y Google CMP (ING-07)

- **CSP diferenciada (`scripts/security.mjs` y `scripts/verify-export.ts`):** cuando `NEXT_PUBLIC_ADS_ENABLED=true`, solo las páginas editoriales elegibles (`isAdEligibleExportPath`) abren `script-src`, `frame-src`, `connect-src` e `img-src` a los orígenes oficiales de AdSense y Google CMP (`pagead2.googlesyndication.com`, `fundingchoicesmessages.google.com`, `googleads.g.doubleclick.net`, `tpc.googlesyndication.com`, `ep1/ep2.adtrafficquality.google`), manteniendo `script-src` sin `unsafe-inline` ni `unsafe-eval`. Todas las pantallas de juego y páginas legales conservan `frame-src 'none'` y cero orígenes publicitarios. En `production.json`, `NEXT_PUBLIC_ADS_ENABLED` sigue en `false` hasta aprobar `TIT-03` e `ING-01`.
- **Convivencia con Google CMP TCF v2.2 (`lib/consent.ts` y `app/privacy-runtime.tsx`):** `hasGoogleCmp()` detecta `__tcfapi`/`googlefc` para que el diálogo local de preferencias no se abra encima del aviso certificado de Google (sin doble banner). `openGoogleCmp()` permite reabrir el panel de revocación de Google desde `/cookies/` cuando `ING-02` active el script de Funding Choices.
- **Borrador de cambios legales al activar `ING-02` (tras `ING-01` y `TIT-03`):**
  1. En `app/(es)/aviso-legal/page.tsx`: publicar NIF y dirección de notificaciones (LSSI art. 10) y sustituir «actualmente no realiza actividad económica, no muestra publicidad ni recibe ingresos» por la mención a la financiación mediante publicidad en páginas editoriales.
  2. En `app/(es)/cookies/page.tsx`: añadir el bloque de cookies publicitarias de Google AdSense (finalidad, conservación, enlace a las políticas de Google) y el botón que llama a `openGoogleCmp()` para cambiar o retirar el consentimiento publicitario.
  3. En `app/(es)/privacidad/page.tsx`: indicar a Google Ireland Limited como destinatario de datos de publicidad (solo si la persona otorga consentimiento en la CMP certificada, base jurídica art. 6.1.a RGPD) y señalar que las pantallas de juego siguen sin anuncios.

Pasos pendientes para `ING-02`:
1. Tener contenido y páginas legales completas y solicitar revisión de AdSense. La aprobación y los ingresos no están garantizados.
2. Para servir anuncios a usuarios del EEE, Reino Unido y Suiza, implementar una CMP certificada por Google compatible con TCF según sus requisitos vigentes.
3. Obtener publisher ID y unidades reales, publicar ads.txt con el valor indicado por AdSense y verificar dominio.
4. Crear un adaptador publicitario que solo cargue el SDK con las señales adecuadas de la CMP. Incorporar estados de carga, sin inventario, error y retirada de consentimiento.
5. Mantener tamaños reservados para evitar saltos de diseño y probar vertical/horizontal. Empezar por artículos con contenido suficiente, fuera de navegación y controles. Mantener todas las rutas del juego sin anuncios.
6. Medir impresiones reales reportadas por el proveedor, nunca contar la mera presencia del placeholder como impresión.

Referencia: [Requisitos de CMP certificada de Google](https://support.google.com/adsense/answer/13554116?hl=en-GB).

## 9. Qué medir antes de aumentar anuncios

Con un receptor de eventos ya conectado:
- Partidas por sesión: game_start / sesiones con al menos un game_start. game_repeat no se suma otra vez.
- Finalización: partidas con game_end / partidas iniciadas, agrupando por game_id.
- Repetición: partidas terminadas seguidas de game_repeat / partidas terminadas.
- Abandono por modo, dificultad y paso; considerar los cierres que no llegan a notificarse.
- Rendimiento: LCP, INP y CLS junto con ingresos por sesión y partidas por sesión.

Actualmente ad_variant es off porque no se renderizan anuncios ni placeholders; no existe un experimento de anuncios reales ni asignación aleatoria. Antes de comparar ingresos, añade variantes reales, exposición confirmada y asignación estable por sesión. Separa dispositivos y fuentes de tráfico, y evita sacar conclusiones de diferencias entre fechas con públicos distintos.

La retención D1/D7 necesita reconocer retornos entre sesiones con un mecanismo y consentimiento apropiados. Esta base deliberadamente no lo implementa: no puede calcularla a partir de su sessionStorage ni solo de Cloudflare Web Analytics. Define esa fase con el proveedor elegido y documenta el sesgo de usuarios que rechazan medición.

## Comprobación antes de activar producción

`npm run lint`, `npm test`, build de staging y producción. En navegador: rechazo sin solicitudes opcionales, aceptación por finalidad, revocación, navegación sin doble beacon, partidas completas/repetición/abandono, compartir cancelado y correcto, almacenamiento bloqueado y móvil vertical/horizontal. Verifica en el servicio remoto la recepción real cuando conectes un adaptador: que trackEvent acepte un evento localmente no implica entrega.

Para la migracion al dominio y el mantenimiento de textos, menus y seguridad, sigue la [guia de SEO y seguridad](seo-y-seguridad.md).
