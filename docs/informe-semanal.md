# Informe semanal de El Peaje

Cada lunes ejecuta `npm run informe` desde el proyecto. El informe compara los últimos siete días cerrados con los siete anteriores, en UTC. Añade `-- --json` para guardar una copia en `docs/metricas/`, que Git ignora.

El apartado de tráfico usa las vistas del sitio y separa las **vistas editoriales** (portada, catálogo, guías, situaciones y listas, elegibles para anuncios) de las **pantallas de juego** (`/jugar/`, `/en/play/` y fichas jugables `/juegos/<slug>/` y `/en/games/<slug>/`, siempre sin anuncios) y las páginas legales. Al final compara las vistas editoriales semanales frente al umbral de 1.000 vistas editoriales/mes para solicitar AdSense (`TIT-03`).

Las **páginas por visitante** dividen las vistas totales por la suma de visitantes únicos diarios. Las **páginas editoriales por visitante** usan solo las vistas editoriales con el mismo denominador. Una persona que vuelva otro día cuenta una vez en cada día. En JSON, los campos `pagesPerVisitor` y `editorialPagesPerVisitor` valen `null` si la suma de visitantes es cero.

El Worker guarda el dominio de procedencia y la etiqueta UTM por separado. Una misma vista puede aparecer en las dos listas, y las pruebas etiquetadas como `verificacion` siguen dentro del total. Los objetivos usan las vistas como aproximación y descuentan las pruebas identificadas. Si la semana suma menos de 100, el informe muestra la comparación semanal y omite el equivalente mensual.

> Nota sobre el primer informe (`2026-11-30` a `2026-12-06`): mostró `0` partidas empezadas porque la medición agregada de partidas en el catálogo (`MED-03`, commit `c2f825fc`) se publicó el 6 de diciembre a las 18:32 UTC, después de las visitas de esa semana. Todos los juegos están conectados mediante `useMatchMetrics` y `recordGameMetric`.

## Search Console por CSV (unos 2 minutos cada lunes)

1. Abre Rendimiento en la propiedad de El Peaje con Search Console en español. Selecciona el tipo de búsqueda **Web** y elige siete días cerrados con datos definitivos. Google suele tardar dos o tres días en cerrar las cifras. [Disponibilidad de los datos](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data).
2. Exporta como CSV, descomprime el ZIP y coloca `Gráfico.csv` y `Consultas.csv` en `docs/metricas/search-console/`. Sustituye ambos archivos juntos. El informe muestra el periodo que figura en el gráfico.
3. Ejecuta `npm run informe`.

## Search Console por API (unos 10 minutos una vez)

1. Con una cuenta de servicio existente, comprueba que la API de Search Console esté habilitada en su proyecto de Google Cloud. En Search Console, entra en **Ajustes → Usuarios y permisos** y añade el correo de la cuenta con permiso de lectura.
2. Guarda el JSON de credenciales existente fuera del repositorio. En `.env.local` añade `SEARCH_CONSOLE_CREDENTIALS=/ruta/al/archivo.json`. Si usas una propiedad de prefijo de URL, añade también `SEARCH_CONSOLE_PROPERTY=https://elpejae.com/` con el prefijo exacto. El valor por defecto es `sc-domain:elpejae.com`.
3. Ejecuta `npm run informe`. La API busca el último día definitivo con datos en los 14 días anteriores y consulta los siete días que terminan en esa fecha. Search Console usa la hora del Pacífico. Si la API falla, el script intenta leer el CSV. [Consulta de Search Analytics](https://developers.google.com/webmaster-tools/v1/searchanalytics/query).

Empieza con el CSV si aún no tienes una cuenta de servicio. Si ya existe, recomiendo la API para evitar la exportación semanal. Las cifras de tráfico y partidas salen aunque falten las búsquedas.
