# Verificación de producción del 3 de diciembre de 2026

LZ-03 · [elpejae.com](https://elpejae.com/) · **Resultado: FAIL** por el control de `noindex` en la respuesta 404.

| Estado | Comprobación | Resultado |
| --- | --- | --- |
| FAIL | `npm run audit:site -- --base https://elpejae.com` | 1314 PASS, 1 WARN y 1 FAIL. El proceso salió con código 1. |
| FAIL | Respuesta de error | La [URL de prueba](https://elpejae.com/audit-route-that-does-not-exist/) devuelve HTTP 404 con cuerpo vacío y sin cabecera `X-Robots-Tag`. La auditoría exige `noindex` en el HTML o en esa cabecera. Dos rutas inexistentes adicionales devolvieron la misma respuesta. La [página 404 directa](https://elpejae.com/404) devuelve HTTP 200 y contiene `noindex`, igual que el HTML del export local. |
| WARN | Titularidad de AdSense | El [archivo ads.txt](https://elpejae.com/ads.txt) devuelve HTTP 200 y su registro tiene el formato esperado. La titularidad del identificador queda pendiente de confirmar en la cuenta. |
| PASS | Redirecciones | Las 18 reglas de `public/_redirects` dan HTTP 301 en la primera respuesta y apuntan al destino exacto. Se probaron las variantes con y sin barra final. |
| PASS | Sitemap y robots | El [sitemap publicado](https://elpejae.com/sitemap.xml) coincide byte a byte con `out/sitemap.xml`. Contiene 93 URLs únicas y todas devuelven HTTP 200. [robots.txt](https://elpejae.com/robots.txt) enlaza el sitemap. |
| PASS | Términos vetados | Cero coincidencias con la expresión de `scripts/verify-export.ts` en el HTML de las 93 URLs del sitemap y la página 404 directa. El barrido incluyó el HTML íntegro, con metadatos y datos estructurados. |
| PASS | Amigo invisible | [El sorteo](https://elpejae.com/juegos/amigo-invisible/) devuelve HTTP 200. Su enlace está ausente del [catálogo](https://elpejae.com/juegos/) y aparece en [Navidad](https://elpejae.com/juegos-para-navidad/), [Nochevieja](https://elpejae.com/juegos-para-nochevieja/) y [cena de empresa](https://elpejae.com/juegos-para-cena-de-empresa/). |
| PASS | Manifiesto | El [manifiesto publicado](https://elpejae.com/manifest.webmanifest) devuelve HTTP 200 y declara `theme_color` igual a `#0b2a30`. |

Las peticiones de esta verificación respondieron desde el equipo sin agotar el tiempo de espera. Se usó el export local existente.

Kanvas registra la migración del 2 de diciembre (`a520d2a4`, TIT-01) y la publicación de Navidad del 3 de diciembre (`e8fbc06b`, NAV-07). En `config/seo-refreshes.json` se registró la fecha del último cambio publicado por ruta para las páginas principales de la migración y el especial de Navidad. Se conservó la fecha histórica de la URL retirada.
