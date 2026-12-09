# Fuentes de las imágenes para compartir

Subconjuntos estáticos (TTF) de las mismas fuentes del sitio, para que `next/og`
genere las imágenes de `app/og/[image]/route.tsx`, los pines y `share-image.png`
en el build sin pedir nada a Google Fonts. Satori no lee `woff2` ni fuentes
variables, por eso no se usan los archivos de `app/font-files/`.

| Archivo | Fuente | Peso |
| --- | --- | --- |
| `sansita-800.ttf` | Sansita | 800 |
| `overpass-600.ttf`, `overpass-700.ttf` | Overpass | 600, 700 |

Las dos tienen licencia SIL Open Font License 1.1
(`app/font-files/sansita-OFL.txt` y `app/font-files/overpass-OFL.txt`).

Contienen solo los caracteres de `OG_FONT_CHARSET` (`lib/og/share-card.tsx`):
ASCII imprimible y `ÁÉÍÓÚÜÑáéíóúüñ¿¡«»·–—’…×`. Si un nombre de juego necesita
otro carácter, la generación falla con un error claro (y el test
`tests/share-images.test.ts` lo avisa antes).

## Regenerarlas

Este guion crea también los `woff2` de `app/font-files/`. Los originales están en
`github.com/google/fonts`: `ofl/sansita/Sansita-ExtraBold.ttf` y
`ofl/overpass/Overpass[wght].ttf`. Cambia el ascendente y el descendente de las
dos para que el texto quede centrado en los botones: de origen, Overpass sube una
décima de em y Sansita baja otra. Si los cambias, actualiza
`app/font-files/fallbacks.css`. También corrige un fallo de Overpass, que marca «·»
como acento y lo deja sin ancho.

```bash
uv run --with fonttools --with brotli python - <<'PY'
import io
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
LATIN = [*range(0x100), 0x131, 0x152, 0x153, 0x178, 0x2bb, 0x2bc, 0x2c6, 0x2da, 0x2dc, 0x304, 0x308, 0x329, 0x1e9e,
         *range(0x2000, 0x2070), 0x20ac, 0x2122, *range(0x2190, 0x2194), 0x2212, 0x2215, 0xfeff, 0xfffd]
OG = [ord(c) for c in "".join(map(chr, range(0x20, 0x7f))) + "ÁÉÍÓÚÜÑáéíóúüñ¿¡«»·–—’…×"]
WEB = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "case", "tnum", "pnum"]
def cut(src, out, codes, features, ascent, descent, wght=None, flavor=None):
    options = subset.Options(); options.layout_features = features; options.name_IDs = ["*"]; options.hinting = False
    font = TTFont(src); subsetter = subset.Subsetter(options); subsetter.populate(unicodes=codes); subsetter.subset(font)
    if wght:
        buffer = io.BytesIO(); font.save(buffer); buffer.seek(0)
        font = instancer.instantiateVariableFont(TTFont(buffer), {"wght": wght})
    glyph_classes = font["GDEF"].table.GlyphClassDef.classDefs if "GDEF" in font else {}
    if glyph_classes.get("periodcentered") == 3: glyph_classes["periodcentered"] = 1
    em = font["head"].unitsPerEm
    for table, names in (("hhea", ("ascent", "descent", "lineGap")), ("OS/2", ("sTypoAscender", "sTypoDescender", "sTypoLineGap"))):
        for name, value in zip(names, (ascent, -descent, 0)): setattr(font[table], name, round(value * em))
    font.flavor = flavor; font.save(out)
sansita, overpass = "Sansita-ExtraBold.ttf", "Overpass[wght].ttf"
cut(sansita, "sansita-800-latin.woff2", LATIN, WEB, .94, .26, flavor="woff2")
cut(overpass, "overpass-latin.woff2", LATIN, WEB, .965, .285, (400, 400, 800), "woff2")
cut(sansita, "sansita-800.ttf", OG, ["kern", "liga"], .94, .26)
for weight in (600, 700): cut(overpass, f"overpass-{weight}.ttf", OG, ["kern", "liga"], .965, .285, weight)
PY
```

Los símbolos de los juegos no usan fuentes: son trazados SVG en `lib/og/symbols.ts`.
