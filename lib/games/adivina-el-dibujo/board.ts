/**
 * Adivina el dibujo: the drawing as data. Points are normalised to the board
 * (0–1 on each axis) so the same drawing can be repainted at any size: after
 * a rotation, on the turn summary or on a bigger screen.
 *
 * Undo works on whole strokes, and «Borrar todo» can be undone too: the board
 * keeps the previous stroke lists in `past`.
 */
export type PenId = "negro" | "rojo" | "azul" | "verde" | "amarillo";
export type Tool = PenId | "goma";
export type Point = readonly [number, number];
export type Stroke = { readonly tool: Tool; readonly points: readonly Point[] };
export type Board = { readonly strokes: readonly Stroke[]; readonly past: readonly (readonly Stroke[])[] };

/** Five inks. The colours themselves live in CSS (`--pen-<id>`), drawn from the site tokens. */
export const PENS: readonly { id: PenId; label: string }[] = [
  { id: "negro", label: "Negro" },
  { id: "rojo", label: "Rojo" },
  { id: "azul", label: "Azul" },
  { id: "verde", label: "Verde" },
  { id: "amarillo", label: "Amarillo" },
];

/** Line widths as a fraction of the board width, so a drawing keeps its look at any size. */
export const PEN_WIDTH = 0.012;
export const ERASER_WIDTH = 0.07;
/** Points closer than this (in board units) add nothing visible and are skipped. */
export const MIN_STEP = 0.0025;
/** Undo history kept per turn. */
export const HISTORY_LIMIT = 200;

export const EMPTY_BOARD: Board = { strokes: [], past: [] };

const clamp = (value: number) => Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));

/** Pointer position inside the board, as a normalised point. */
export function toPoint(clientX: number, clientY: number, rect: { left: number; top: number; width: number; height: number }): Point {
  return [clamp((clientX - rect.left) / (rect.width || 1)), clamp((clientY - rect.top) / (rect.height || 1))];
}

/** Adds a point to a stroke in progress unless it is too close to the last one. */
export function appendPoint(points: readonly Point[], point: Point): Point[] {
  const last = points.at(-1);
  if (last && Math.hypot(point[0] - last[0], point[1] - last[1]) < MIN_STEP) return points as Point[];
  return [...points, point];
}

function remember(board: Board): Board["past"] {
  return [...board.past, board.strokes].slice(-HISTORY_LIMIT);
}

export function addStroke(board: Board, stroke: Stroke): Board {
  if (stroke.points.length === 0) return board;
  return { strokes: [...board.strokes, stroke], past: remember(board) };
}

/** «Borrar todo». An empty board stays as it is, so undo does not fill up with no-ops. */
export function clearBoard(board: Board): Board {
  if (board.strokes.length === 0) return board;
  return { strokes: [], past: remember(board) };
}

export function undo(board: Board): Board {
  const previous = board.past.at(-1);
  if (!previous) return board;
  return { strokes: previous, past: board.past.slice(0, -1) };
}

export function canUndo(board: Board): boolean {
  return board.past.length > 0;
}

export function strokeWidth(tool: Tool, boardWidth: number): number {
  return Math.max(2, (tool === "goma" ? ERASER_WIDTH : PEN_WIDTH) * boardWidth);
}
