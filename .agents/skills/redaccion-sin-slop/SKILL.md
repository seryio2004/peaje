---
name: redaccion-sin-slop
description: Reglas de redacción de elpejae.com para escribir textos que suenen a persona y no a IA. Úsala SIEMPRE antes de escribir o revisar cualquier texto publicado del proyecto (fichas de juego, listas, situaciones, guías, metadatos, FAQ, JSON-LD, botones, avisos, textos legales) y al terminar, pasando el comprobador.
---

# Redacción sin slop

El lector de elpejae.com es alguien de 18 a 35 años con el móvil en la mano, en un salón con amigos, que quiere empezar a jugar ya. Cada frase tiene que ayudarle a elegir juego, entender las reglas o pasarlo mejor. Si una frase podría estar en cualquier web de cualquier tema, sobra.

Estas reglas se suman a las de `docs/migracion-juegos-previas.md` («Reglas para todos los agentes»: cero alcohol, apto para AdSense, nada inventado), que siguen mandando.

## Antes de escribir

1. Lee el código o los datos de lo que describes: la mecánica real del juego, cuántas cartas tiene la lista, qué guarda y qué no. Un texto exacto y concreto no suena a IA; uno vago, sí.
2. Ten a mano 2 o 3 ejemplos reales del propio contenido (una palabra de El impostor, una frase de Yo nunca, un dilema concreto) y úsalos en el texto.
3. Decide qué necesita saber el lector en esa página y en qué orden. Lo primero, lo más útil.

## Prohibido (marca de texto generado)

Muletillas de apertura y cierre:
- «En el mundo de…», «En la era de…», «Hoy en día…», «¿Alguna vez te has preguntado…?», «¿Buscas…? ¡Has llegado al lugar indicado!», «No busques más».
- «En resumen», «En definitiva», «En conclusión», «Sin duda», «Cabe destacar», «Es importante destacar», «Vale la pena mencionar».

Promesas huecas y adjetivos de folleto:
- «Diversión garantizada», «risas aseguradas», «experiencia única/inolvidable», «llevar tu fiesta al siguiente nivel», «el plan perfecto», «ideal para cualquier ocasión», «para todos los gustos», «sumérgete», «descubre», «desata», «da rienda suelta», «mágico», «épico».
- Tríos de adjetivos («fácil, rápido y divertido») y la estructura «no solo X, sino también Y».
- «Ya sea… o…» y «Desde X hasta Y» para rellenar enumeraciones.

Forma:
- Emojis en el texto, exclamaciones en serie, MAYÚSCULAS para enfatizar y negritas repartidas por todo el párrafo (como mucho una negrita útil por sección).
- Títulos con Mayúsculas en Cada Palabra: en español solo va en mayúscula la primera palabra y los nombres propios.
- Rayas (—) como muletilla para encadenar ideas. Usa coma, punto o paréntesis.
- Listas con viñetas para cosas que se leen mejor como una frase. Y listas en las que todos los puntos tienen la misma forma «**Palabra:** explicación genérica».
- Calcos del inglés: «hacer sentido», «jugar un rol», «aplicar» por «solicitar», «a nivel de», «en orden a», «es por eso que», «disfrutar de» sin complemento.

Contenido:
- Cifras, estudios, porcentajes, testimonios o «miles de grupos ya lo usan» que no estén comprobados.
- FAQ que nadie haría o que repiten el texto («¿Es divertido? Sí, es muy divertido»). Cada pregunta tiene que resolver una duda real: cuántos jugadores, qué pasa si…, se puede sin…, se guarda algo…
- Frases que valdrían para cualquier juego («Perfecto para pasar un buen rato con amigos»).
- Primeros párrafos que repiten el título con otras palabras.

## Cómo se escribe aquí

- **Concreto antes que bonito.** «Cada uno ve la palabra menos uno, que tiene que disimular» en vez de «una experiencia llena de intriga».
- **Ejemplos reales del juego** en las explicaciones: una palabra, una pregunta o un reto que exista de verdad en los datos.
- **Verbos y situaciones.** «Cuando alguien tarda en contestar, el resto ya sospecha» en lugar de sustantivos abstractos («la dinámica de sospecha»).
- **Segunda persona coherente**: tú para una persona y vosotros para el grupo (español de España, nunca «ustedes» ni «tú/usted» mezclados).
- **Frases cortas** y una idea por párrafo. Párrafos de 2 a 4 frases.
- **Tono de colega que explica las reglas en el sofá**: directo, con humor seco cuando toca, sin vender. Nada de «¡Hola, jugador!».
- **Títulos y H1 que dicen lo que hay** e incluyen la búsqueda de forma natural («Preguntas de Yo nunca para amigos», no «Desata la diversión con Yo nunca»).
- **Metadescripciones**: qué hay en la página y qué la diferencia (gratis, sin registro, un solo móvil, cuántas preguntas o palabras), en 110–165 caracteres y sin exclamaciones.
- **Botones**: verbo + objeto, sin adornos: «Empezar partida», «Pasar el móvil», «Ver mi palabra».

## Comprobar antes de entregar

1. Ejecuta el comprobador sobre los archivos que has tocado:
   ```bash
   node .agents/skills/redaccion-sin-slop/check.mjs <archivos o carpetas>
   ```
   Sin argumentos revisa `app/` y `lib/`. Corrige cada aviso o justifica en tu nota de Kanvas por qué se queda (por ejemplo, una cita literal).
2. Prueba de la primera frase: tápala. Si el texto se entiende igual, bórrala.
3. Prueba del cambio de nombre: cambia el nombre del juego por el de otro. Si el párrafo sigue siendo cierto, es genérico: reescríbelo con detalles de este juego.
4. Léelo en voz alta. Si no lo dirías así a un amigo, cámbialo.
