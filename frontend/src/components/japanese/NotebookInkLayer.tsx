"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Eraser, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InkStroke {
  color: string;
  width: number;
  points: { x: number; y: number }[];
}

function loadSavedStrokes(storageKey: string): InkStroke[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as InkStroke[]) : [];
  } catch {
    return [];
  }
}

function saveStrokes(storageKey: string, strokes: InkStroke[]) {
  if (typeof window === "undefined") return;
  try {
    if (strokes.length === 0) {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, JSON.stringify(strokes));
    }
  } catch {
    // ignore storage quota errors
  }
}

function drawStrokeList(
  ctx: CanvasRenderingContext2D,
  strokes: InkStroke[],
  width: number,
  height: number,
) {
  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const s of strokes) {
    if (s.points.length === 0) continue;
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.beginPath();
    const first = s.points[0];
    ctx.moveTo(first.x * width, first.y * height);
    if (s.points.length === 1) {
      ctx.lineTo(first.x * width + 0.1, first.y * height + 0.1);
    } else {
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x * width, s.points[i].y * height);
      }
    }
    ctx.stroke();
  }
}

/**
 * Transparent dual-page handwriting ink canvas overlay stored per lesson page.
 * Renders strokes passively when reading/typing, and accepts direct drawing when ink mode is active.
 */
export function NotebookInkOverlay({
  storageKey,
  active,
  penColor,
  penWidth = 2.6,
  clearSignal = 0,
  undoSignal = 0,
}: {
  storageKey: string;
  active: boolean;
  penColor: string;
  penWidth?: number;
  clearSignal?: number;
  undoSignal?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<InkStroke[]>([]);
  const drawingRef = useRef<InkStroke | null>(null);
  const prevClearRef = useRef(clearSignal);
  const prevUndoRef = useRef(undoSignal);

  const repaint = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const list = drawingRef.current
      ? [...strokesRef.current, drawingRef.current]
      : strokesRef.current;
    drawStrokeList(ctx, list, w, h);
  }, []);

  useEffect(() => {
    strokesRef.current = loadSavedStrokes(storageKey);
    drawingRef.current = null;
    repaint();
  }, [storageKey, repaint]);

  useEffect(() => {
    if (clearSignal !== prevClearRef.current) {
      prevClearRef.current = clearSignal;
      strokesRef.current = [];
      drawingRef.current = null;
      saveStrokes(storageKey, []);
      repaint();
    }
  }, [clearSignal, storageKey, repaint]);

  useEffect(() => {
    if (undoSignal !== prevUndoRef.current) {
      prevUndoRef.current = undoSignal;
      if (strokesRef.current.length > 0) {
        strokesRef.current = strokesRef.current.slice(0, -1);
        saveStrokes(storageKey, strokesRef.current);
        repaint();
      }
    }
  }, [undoSignal, storageKey, repaint]);

  useEffect(() => {
    const onResize = () => repaint();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [repaint]);

  const getNormPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = {
      color: penColor,
      width: penWidth,
      points: [getNormPoint(e)],
    };
    repaint();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active || !drawingRef.current) return;
    drawingRef.current.points.push(getNormPoint(e));
    repaint();
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    strokesRef.current = [...strokesRef.current, drawingRef.current];
    drawingRef.current = null;
    saveStrokes(storageKey, strokesRef.current);
    repaint();
  };

  return (
    <canvas
      ref={canvasRef}
      aria-label="Lớp bút mực viết tay lên trang vở"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={cn(
        "absolute inset-0 z-28 h-full w-full touch-none",
        active ? "pointer-events-auto cursor-crosshair" : "pointer-events-none",
      )}
    />
  );
}

/**
 * Genko yoshi 4-quadrant Japanese character practice square with selectable black/red ink.
 */
export function GenkoYoshiPad({
  character,
  storageKey,
}: {
  character: string;
  storageKey: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<InkStroke[]>([]);
  const activeStrokeRef = useRef<InkStroke | null>(null);
  const [inkColor, setInkColor] = useState<"#1a0f08" | "#b33022">("#1a0f08");

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = canvas.clientWidth || 220;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const all = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current]
      : strokesRef.current;
    drawStrokeList(ctx, all, size, size);
  }, []);

  useEffect(() => {
    strokesRef.current = loadSavedStrokes(storageKey);
    activeStrokeRef.current = null;
    renderCanvas();
  }, [storageKey, character, renderCanvas]);

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  const handleClear = () => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    saveStrokes(storageKey, []);
    renderCanvas();
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    saveStrokes(storageKey, strokesRef.current);
    renderCanvas();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative aspect-square w-full max-w-[185px] overflow-hidden rounded-xl border-2 border-[#7b6752] bg-[#fffef9] shadow-[inset_0_2px_10px_rgba(43,29,20,0.06)]">
        {/* 4-Quadrant Genko yoshi dashed crosshair guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-[#c4b196]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-[#c4b196]"
        />
        {/* Faint watermark guide character */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-jp text-[110px] leading-none font-normal text-[#1a0f08]/[0.11] select-none"
        >
          {character}
        </div>
        <canvas
          ref={canvasRef}
          aria-label={`Ô tập viết chữ ${character}`}
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            activeStrokeRef.current = {
              color: inkColor,
              width: 7.5,
              points: [getPt(e)],
            };
            renderCanvas();
          }}
          onPointerMove={(e) => {
            if (!activeStrokeRef.current) return;
            activeStrokeRef.current.points.push(getPt(e));
            renderCanvas();
          }}
          onPointerUp={() => {
            if (!activeStrokeRef.current) return;
            strokesRef.current = [...strokesRef.current, activeStrokeRef.current];
            activeStrokeRef.current = null;
            saveStrokes(storageKey, strokesRef.current);
            renderCanvas();
          }}
          className="relative z-10 h-full w-full touch-none cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => setInkColor("#1a0f08")}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-extrabold transition cursor-pointer",
            inkColor === "#1a0f08"
              ? "border-[#1a0f08] bg-[#2b2523] text-white shadow-2xs"
              : "border-[#cbb78c] bg-[#fdf9ee] text-[#2b1d14] hover:bg-[#efe3c6]",
          )}
        >
          Mực đen
        </button>
        <button
          type="button"
          onClick={() => setInkColor("#b33022")}
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-extrabold transition cursor-pointer",
            inkColor === "#b33022"
              ? "border-[#7b1f15] bg-[#b33022] text-white shadow-2xs"
              : "border-[#e2b3aa] bg-[#fcf2ef] text-[#b33022] hover:bg-[#f6dfd9]",
          )}
        >
          Mực đỏ
        </button>
        <button
          type="button"
          onClick={handleUndo}
          title="Hoàn tác 1 nét"
          className="inline-flex items-center gap-1 rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-1 text-xs font-bold text-[#5e4124] hover:bg-[#efe3c6] cursor-pointer"
        >
          <Undo2 className="h-3 w-3" />
          Lùi nét
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-1 rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-3 py-1 text-xs font-bold text-[#5e4124] hover:bg-[#efe3c6] cursor-pointer"
        >
          <Eraser className="h-3 w-3" />
          Xóa ô viết
        </button>
      </div>
    </div>
  );
}

