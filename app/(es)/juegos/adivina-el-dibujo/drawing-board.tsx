"use client";
import { useCallback, useEffect, useRef } from "react";
import { appendPoint, strokeWidth, toPoint, type Board, type Point, type Stroke, type Tool } from "@/lib/games/adivina-el-dibujo/board";
import styles from "./adivina-el-dibujo.module.css";

type Size = { width: number; height: number; ratio: number };

/** Ink colours come from CSS custom properties on the canvas (`--pen-negro`…), so no colour lives in this file. */
function inkOf(canvas: HTMLCanvasElement, tool: Tool): string {
  // The eraser cuts with «destination-out»: only its alpha matters, so it borrows the black ink.
  return getComputedStyle(canvas).getPropertyValue(`--pen-${tool === "goma" ? "negro" : tool}`).trim() || "currentColor";
}

function strokeStyle(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, tool: Tool, size: Size) {
  const ink = inkOf(canvas, tool);
  context.globalCompositeOperation = tool === "goma" ? "destination-out" : "source-over";
  context.strokeStyle = ink;
  context.fillStyle = ink;
  context.lineWidth = strokeWidth(tool, size.width) * size.ratio;
  context.lineCap = "round";
  context.lineJoin = "round";
}

/** Paints the segment from `from` to the end of `points` (all of it when from = 0). */
function paintStroke(context: CanvasRenderingContext2D, canvas: HTMLCanvasElement, tool: Tool, points: readonly Point[], size: Size, from = 0) {
  if (!points.length) return;
  strokeStyle(context, canvas, tool, size);
  const x = (point: Point) => point[0] * size.width * size.ratio;
  const y = (point: Point) => point[1] * size.height * size.ratio;
  if (points.length === 1) {
    context.beginPath();
    context.arc(x(points[0]), y(points[0]), context.lineWidth / 2, 0, Math.PI * 2);
    context.fill();
    return;
  }
  const start = Math.max(0, from - 1);
  context.beginPath();
  context.moveTo(x(points[start]), y(points[start]));
  for (let index = start + 1; index < points.length; index++) context.lineTo(x(points[index]), y(points[index]));
  context.stroke();
}

/**
 * Touch and mouse drawing board on a <canvas>. Pointer Events with pointer
 * capture and coalesced events keep the line fluid; `touch-action: none` (CSS)
 * stops the page from scrolling or zooming while drawing. Only one finger
 * draws at a time, so a palm or a second finger does not scribble.
 *
 * The live stroke is painted straight onto the canvas; when it ends it is
 * handed to `onStroke` and the whole board is repainted from data, which is
 * also what happens on undo, clear and resize.
 */
export default function DrawingBoard({ board, tool, onStroke, disabled = false, label, className }: {
  board: Board;
  tool: Tool;
  onStroke?: (stroke: Stroke) => void;
  /** Read-only (turn summary) or paused. */
  disabled?: boolean;
  label: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef<Size>({ width: 0, height: 0, ratio: 1 });
  const strokesRef = useRef(board.strokes);
  const live = useRef<{ id: number; tool: Tool; points: Point[] } | null>(null);

  const repaint = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const size = sizeRef.current;
    context.globalCompositeOperation = "source-over";
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const stroke of strokesRef.current) paintStroke(context, canvas, stroke.tool, stroke.points, size);
    const current = live.current;
    if (current) paintStroke(context, canvas, current.tool, current.points, size);
  }, []);

  useEffect(() => {
    strokesRef.current = board.strokes;
    repaint();
  }, [board.strokes, repaint]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      sizeRef.current = { width: rect.width, height: rect.height, ratio };
      canvas.width = Math.max(1, Math.round(rect.width * ratio));
      canvas.height = Math.max(1, Math.round(rect.height * ratio));
      repaint();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [repaint]);

  // A stroke in progress is dropped if the board is locked mid-gesture (pause, end of time).
  useEffect(() => {
    if (!disabled || !live.current) return;
    live.current = null;
    repaint();
  }, [disabled, repaint]);

  const pointFrom = (event: { clientX: number; clientY: number }) => toPoint(event.clientX, event.clientY, canvasRef.current!.getBoundingClientRect());

  const onPointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (disabled || !onStroke || live.current || (event.pointerType === "mouse" && event.button !== 0)) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    live.current = { id: event.pointerId, tool, points: [pointFrom(event)] };
    const context = event.currentTarget.getContext("2d");
    if (context) paintStroke(context, event.currentTarget, tool, live.current.points, sizeRef.current);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const current = live.current;
    if (!current || current.id !== event.pointerId) return;
    event.preventDefault();
    const native = event.nativeEvent;
    const samples = typeof native.getCoalescedEvents === "function" ? native.getCoalescedEvents() : [];
    const before = current.points.length;
    for (const sample of samples.length ? samples : [native]) current.points = appendPoint(current.points, pointFrom(sample));
    if (current.points.length === before) return;
    const context = event.currentTarget.getContext("2d");
    if (context) paintStroke(context, event.currentTarget, current.tool, current.points, sizeRef.current, before);
  };

  const finish = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const current = live.current;
    if (!current || current.id !== event.pointerId) return;
    live.current = null;
    onStroke?.({ tool: current.tool, points: current.points });
  };

  return <canvas
    ref={canvasRef}
    className={`${styles.board} ${className ?? ""}`}
    role="img"
    aria-label={label}
    data-tool={tool}
    data-disabled={disabled}
    onPointerDown={onPointerDown}
    onPointerMove={onPointerMove}
    onPointerUp={finish}
    onPointerCancel={finish}
    onContextMenu={event => event.preventDefault()}
  />;
}
