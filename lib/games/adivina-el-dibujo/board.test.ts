import assert from "node:assert/strict";
import test from "node:test";
import { addStroke, appendPoint, canUndo, clearBoard, EMPTY_BOARD, ERASER_WIDTH, HISTORY_LIMIT, PENS, strokeWidth, toPoint, undo, type Stroke } from "./board";

const line: Stroke = { tool: "negro", points: [[0.1, 0.1], [0.5, 0.5]] };
const dot: Stroke = { tool: "rojo", points: [[0.2, 0.8]] };

test("five pens with unique ids", () => {
  assert.equal(PENS.length, 5);
  assert.equal(new Set(PENS.map(pen => pen.id)).size, 5);
});

test("pointer positions are normalised and kept inside the board", () => {
  const rect = { left: 10, top: 20, width: 200, height: 100 };
  assert.deepEqual(toPoint(110, 70, rect), [0.5, 0.5]);
  assert.deepEqual(toPoint(-50, 500, rect), [0, 1]);
  assert.deepEqual(toPoint(Number.NaN, 20, rect), [0, 0]);
});

test("points too close to the previous one are skipped", () => {
  const start = appendPoint([], [0.5, 0.5]);
  assert.equal(appendPoint(start, [0.501, 0.5]), start);
  assert.equal(appendPoint(start, [0.6, 0.5]).length, 2);
});

test("undo removes strokes one by one and also brings back a cleared board", () => {
  let board = addStroke(addStroke(EMPTY_BOARD, line), dot);
  assert.equal(addStroke(board, { tool: "azul", points: [] }), board);
  assert.equal(board.strokes.length, 2);
  board = clearBoard(board);
  assert.equal(board.strokes.length, 0);
  assert.equal(clearBoard(board), board);
  board = undo(board);
  assert.deepEqual(board.strokes, [line, dot]);
  board = undo(undo(board));
  assert.deepEqual(board.strokes, []);
  assert.equal(canUndo(board), false);
  assert.equal(undo(board), board);
});

test("the history is capped and widths scale with the board", () => {
  let board = EMPTY_BOARD;
  for (let index = 0; index < HISTORY_LIMIT + 20; index++) board = addStroke(board, dot);
  assert.equal(board.past.length, HISTORY_LIMIT);
  assert.equal(strokeWidth("goma", 1000), ERASER_WIDTH * 1000);
  assert.ok(strokeWidth("negro", 1000) < strokeWidth("goma", 1000));
  assert.equal(strokeWidth("negro", 10), 2);
});
