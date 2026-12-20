# Página /juegos-de-beber/ (excepción a «cero alcohol»)

El 20 de diciembre de 2026 el titular decidió recuperar `/juegos-de-beber/`. En la exportación de Search Console del 20 de diciembre, «peaje juego de beber» es la consulta que trae más clics (10 de 43 impresiones, posición 3,9), y desde la migración llegaba a una redirección a la portada.

Límites de la excepción:

- Es la única página que habla de beber. Los juegos, sus listas, las situaciones, los pines y el resto de páginas siguen sin mencionarlo (lo comprueban las pruebas y `scripts/verify-export.ts`).
- Otras páginas pueden enlazarla, pero sin el tema en el texto del enlace. Ahora la enlaza la ficha de El Peaje.
- No lleva anuncios. Cuando se active AdSense (ING-02), hay que dejar esta ruta fuera.
- Mantiene el aviso para mayores de edad, los sorbos en vez de vasos, el agua y que nadie que conduzca juegue con bebida.
- `/en/drinking-games/` y las traducciones siguen redirigidas.
