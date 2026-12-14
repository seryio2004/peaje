# Search Console del 9 de diciembre de 2026

Desde el 3 de diciembre, fecha de la verificación en producción, el sitio suma **2 clics y 12 impresiones en cinco días**. Las tablas de páginas y consultas cubren 80 días. Para saber qué URLs muestra Google tras el cambio a juegos para previas hace falta exportarlas con un filtro de fechas posterior al despliegue.

## Qué cambió respecto al 10 de noviembre

| Periodo del gráfico (búsqueda web) | Días | Clics | Impresiones | CTR |
| --- | ---: | ---: | ---: | ---: |
| 12 oct a 8 nov, exportación anterior | 28 | 24 | 225 | 10,67 % |
| 10 nov a 7 dic, últimos 28 días de la nueva exportación | 28 | 14 | 99 | 14,14 % |
| 19 sep a 7 dic, nueva exportación completa | 80 | 87 | 609 | 14,29 % |
| 3 a 7 dic, desde la verificación en producción | 5 | 2 | 12 | 16,67 % |

El tramo del 12 de octubre al 8 de noviembre reproduce los 24 clics y 225 impresiones en ambas exportaciones. Los 28 días más recientes tienen menos impresiones y clics, pero 22 de esos días son anteriores al 2 de diciembre, primer día de despliegue registrado. El CTR de diciembre sale de dos clics. Es pronto para evaluar la migración.

## Qué URLs aparecen

- La tabla aún recoge `/juegos-de-beber/` (161 impresiones, 14 clics), la variante sin barra (48, 7) y `/en/drinking-games/` (5, 0). En noviembre figuraban 60 impresiones y 4 clics para la primera y 4 impresiones sin clics para la inglesa. Las ventanas tienen distinta duración e incluyen semanas de la web anterior. La [auditoría del 3 de diciembre](verificacion-produccion-2026-12-03.md) comprobó las redirecciones 301. Para saber si Google todavía muestra esas URLs, hay que mirar el corte posterior al despliegue.
- Entre las 28 filas del CSV no aparecen el catálogo `/juegos/`, la ficha `/juegos/el-peaje/`, El impostor ni las nuevas páginas por situación. La portada `/` sí figura (351 impresiones), pero el CSV mezcla las dos versiones de esa URL. La ausencia de una fila tampoco indica si la página está indexada. El recomendador tiene página propia desde el 8 de diciembre, fuera del corte.

## Páginas en posiciones 5 a 15

Las filas con más impresiones en ese tramo están abajo. Son URLs exactas, con las variantes tal como las exporta Google.

| URL | Posición media | Impresiones | Clics | CTR |
| --- | ---: | ---: | ---: | ---: |
| `/juegos-de-beber` (retirada) | 14,29 | 48 | 7 | 14,58 % |
| `/sobre-el-juego/` | 7,50 | 48 | 0 | 0 % |
| `/modos-de-juego` | 5,89 | 28 | 2 | 7,14 % |
| `/sobre-el-juego` | 6,75 | 20 | 1 | 5 % |
| `/modos-de-juego/` | 6,79 | 14 | 0 | 0 % |
| `/preguntas-frecuentes/` | 5,62 | 13 | 1 | 7,69 % |
| `/en/play/` | 5,43 | 7 | 0 | 0 % |
| `/previa/` | 5,00 | 6 | 0 | 0 % |

Las demás tienen hasta cuatro impresiones cada una: `/fr/jouer/`, `/contacto/`, `/fr/questions-frequentes/`, `/it/`, `/aviso-legal/`, `/cookies/` y `/cookies`.

`/sobre-el-juego/` es la primera que conviene volver a mirar en CC-03. Ya tenía cero clics con 26 impresiones en noviembre. Ahora el título del registro es «Sobre El Peaje y sus juegos para quedadas», pero hay que confirmar qué título mostró Google y para qué consultas antes de editarlo. En modos conviene revisar juntas las dos variantes, porque la fila con barra tiene cero clics y la otra tiene dos. Ninguna página llega al umbral del script de 500 impresiones y CTR inferior al 1 %.

## Consultas y próxima revisión

El CSV muestra 12 consultas frente a 6 en noviembre. «El peaje» pasa de 9 impresiones y 0 clics a 15 y 1 en una ventana más larga. «Cartas para previas» vuelve a tener una impresión y encaja en `/previa/`, que ya existe. Las búsquedas sin página propia con más impresiones, «juegos para beber online» (22) y «juegos de beber online» (19), quedan fuera del enfoque editorial. Ninguna consulta afín justifica abrir una página con estos datos. Los CSV de consultas y páginas son independientes y no indican qué URL salió para cada búsqueda.

Cuando esté disponible el corte completo del 3 al 23 de diciembre, exportar la búsqueda web por página y sacar el cruce consulta–página para las URLs prioritarias. Revisar la portada, el catálogo, la ficha de El Peaje, El impostor y las antiguas rutas española e inglesa. Usar Inspección de URLs si una página nueva sigue sin aparecer. Pasar a CC-03 solo los títulos que sigan acumulando impresiones sin clics con consultas que encajen en la página.

Fuentes locales: [informe de noviembre](seo-search-console.md), [JSON de noviembre](search-console-2026-11-10.json) y los CSV de la exportación del 9 de diciembre. Los totales salen de `Gráfico.csv` y la selección por posición se reproduce así:

```bash
npm run --silent seo:report -- elpejae.com-Performance-on-Search-2026-12-09 --as-of 2026-12-09
```
