# Fuentes de las imágenes para compartir

Subconjuntos estáticos (TTF) de las mismas fuentes del sitio, para que `next/og`
genere las imágenes de `app/og/[image]/route.tsx` en el build sin pedir nada a
Google Fonts. Satori no lee `woff2` ni fuentes variables, por eso no se usan los
archivos que descarga `next/font`.

| Archivo | Fuente | Peso |
| --- | --- | --- |
| `bricolage-800.ttf` | Bricolage Grotesque | 800 |
| `inter-600.ttf`, `inter-700.ttf` | Inter | 600, 700 |
| `jetbrains-mono-700.ttf` | JetBrains Mono | 700 |

Las tres tienen licencia SIL Open Font License 1.1 (la misma con la que el sitio
ya las sirve).

Contienen solo los caracteres de `OG_FONT_CHARSET` (`lib/og/share-card.tsx`):
ASCII imprimible y `ÁÉÍÓÚÜÑáéíóúüñ¿¡«»·–—’…×`. Si un nombre de juego necesita
otro carácter, la generación falla con un error claro (y el test
`tests/share-images.test.ts` lo avisa antes).

## Regenerarlas

Desde los `woff2` latinos que descarga `next/font` (`.next/dev/static/media/`
tras `next dev`), con fontTools fuera del proyecto:

```bash
uv run --with fonttools --with brotli python - <<'PY'
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
text = "".join(chr(c) for c in range(0x20, 0x7f)) + "ÁÉÍÓÚÜÑáéíóúüñ¿¡«»·–—’…×"
for src, out, wght in [("<bricolage>.woff2", "bricolage-800.ttf", 800), ("<inter>.woff2", "inter-600.ttf", 600),
                       ("<inter>.woff2", "inter-700.ttf", 700), ("<jetbrains-mono>.woff2", "jetbrains-mono-700.ttf", 700)]:
    font = instancer.instantiateVariableFont(TTFont(src), {"wght": wght})
    font.flavor = None
    options = subset.Options(); options.layout_features = ["kern", "liga", "calt"]; options.name_IDs = ["*"]
    subsetter = subset.Subsetter(options); subsetter.populate(text=text); subsetter.subset(font)
    font.save(out)
PY
```

Los símbolos de los juegos no usan fuentes: son trazados SVG en `lib/og/symbols.ts`.
