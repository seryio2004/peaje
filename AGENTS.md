<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Tablero de tareas (Kanvas)

Planifica y registra el trabajo en Kanvas. Sigue las instrucciones de [.agents/skills/kanvas/SKILL.md](.agents/skills/kanvas/SKILL.md).

El tablero se comparte entre los worktrees y vive fuera del repositorio, en `/home/sk/boards/peaje/kanvas.json`. Usa su ruta explícita al ejecutar Kanvas y firma los cambios con `--as` y tu nombre de agente (no añadas el tablero a git):

```bash
python3 .agents/skills/kanvas/kanvas.py -b /home/sk/boards/peaje/kanvas.json status
```

Para abrir el tablero, ejecuta el script **Kanvas** del proyecto en T3 Code.

## Calidad: textos e interfaz sin «slop»

Todo texto publicado y toda interfaz del sitio deben parecer hechos por una persona con criterio, no generados. Son obligatorias:

- **Textos** (fichas, listas, guías, metadatos, FAQ, botones, avisos, textos legales): lee y sigue [.agents/skills/redaccion-sin-slop/SKILL.md](.agents/skills/redaccion-sin-slop/SKILL.md) antes de escribir. Al terminar, ejecuta `node .agents/skills/redaccion-sin-slop/check.mjs <tus archivos>` y corrige o justifica cada aviso en tu nota de Kanvas.
- **Interfaz** (componentes, CSS, maquetación, imágenes): lee y sigue [.agents/skills/interfaz-sin-slop/SKILL.md](.agents/skills/interfaz-sin-slop/SKILL.md) antes de tocar nada y entrega con su lista de comprobación y capturas a 390 y 1280 px.
