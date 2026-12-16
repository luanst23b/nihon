"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  Lightbulb,
  PenTool,
  Play,
  RotateCcw,
  StepForward,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Point {
  x: number;
  y: number;
}

function extractStartPoint(d: string): Point {
  const match = d.trim().match(/^[Mm]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/);
  if (!match) return { x: 54.5, y: 54.5 };
  return { x: Number(match[1]), y: Number(match[2]) };
}

function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pointsToPath(pts: Point[]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }
  return d;
}

export function KanjiStroke({
  char,
  strokes,
  defaultMode = "watch",
  onComplete,
}: {
  char: string;
  strokes: string[];
  defaultMode?: "watch" | "practice";
  onComplete?: (char: string) => void;
}) {
  const [mode, setMode] = useState<"watch" | "practice">(defaultMode);
  const [visibleCount, setVisibleCount] = useState(strokes.length);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animSeq, setAnimSeq] = useState(0);
  const [prevKey, setPrevKey] = useState(`${char}:${strokes.length}`);

  // Guided brush tip coordinates along the active animated stroke
  const [brushTip, setBrushTip] = useState<Point | null>(null);
  const [strokeEndpoints, setStrokeEndpoints] = useState<{
    start: Point;
    end: Point;
  } | null>(null);

  // Interactive handwriting state
  const [practiceDoneCount, setPracticeDoneCount] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnPoints, setDrawnPoints] = useState<Point[]>([]);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [showHintAnim, setShowHintAnim] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const activeStrokePathRef = useRef<SVGPathElement | null>(null);

  const currentKey = `${char}:${strokes.length}`;
  if (prevKey !== currentKey) {
    setPrevKey(currentKey);
    setMode(defaultMode);
    setVisibleCount(strokes.length);
    setIsPlaying(false);
    setPracticeDoneCount(0);
    setDrawnPoints([]);
    setFeedback(
      defaultMode === "practice"
        ? {
            ok: true,
            text: "Đặt bút từ chấm xanh và kéo theo hướng mũi tên tới cuối nét!",
          }
        : null,
    );
    setShowHintAnim(defaultMode === "practice");
    setBrushTip(null);
  }

  const startPoints = useMemo(
    () => strokes.map((d) => extractStartPoint(d)),
    [strokes],
  );

  // Determine which stroke index is currently highlighted/animating
  const animatedStrokeIdx =
    mode === "watch"
      ? isPlaying || (visibleCount > 0 && visibleCount < strokes.length)
        ? visibleCount - 1
        : -1
      : showHintAnim && practiceDoneCount < strokes.length
        ? practiceDoneCount
        : -1;

  // Auto-advance stroke playback cleanly after each brush stroke animation finishes
  useEffect(() => {
    if (mode !== "watch" || !isPlaying) return;
    let endTimer: ReturnType<typeof setTimeout> | null = null;
    const timer = setTimeout(() => {
      setVisibleCount((prev) => {
        const next = prev + 1;
        setAnimSeq((s) => s + 1);
        if (next >= strokes.length) {
          endTimer = setTimeout(() => setIsPlaying(false), 700);
        }
        return Math.min(strokes.length, next);
      });
    }, 760);
    return () => {
      clearTimeout(timer);
      if (endTimer) clearTimeout(endTimer);
    };
  }, [mode, isPlaying, visibleCount, strokes.length]);

  // Animate active Kanji brushstroke with animejs createDrawable + moving brush nib via RAF
  useEffect(() => {
    let raf = 0;
    let cancelled = false;
    let revertStrokeAnim: (() => void) | undefined;
    const isAnimating = animatedStrokeIdx >= 0;
    const startTime = performance.now();
    const duration = 640;

    if (isAnimating && activeStrokePathRef.current && typeof window !== "undefined") {
      const targetEl = activeStrokePathRef.current;
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
      if (reduced) {
        targetEl.style.strokeDashoffset = "0";
      } else {
        void (async () => {
          try {
            const [{ animate }, { createDrawable }] = await Promise.all([
              import("animejs"),
              import("animejs/svg"),
            ]);
            if (cancelled || !targetEl.isConnected) return;
            const drawables = createDrawable(targetEl, 0, 0);
            const anim = animate(drawables, {
              draw: ["0 0", "0 1"],
              strokeWidth: [5.9, 5.2],
              ease: "outCubic",
              duration,
            });
            revertStrokeAnim = () => anim.revert(false);
          } catch {
            // Graceful fallback leaves SVG stroke visible
          }
        })();
      }
    }

    const tick = (now: number) => {
      const pathEl = activeStrokePathRef.current;
      if (!pathEl) {
        setStrokeEndpoints(null);
        setBrushTip(null);
        return;
      }

      let len = 0;
      try {
        len = pathEl.getTotalLength();
      } catch {
        len = 0;
      }
      if (len <= 0) {
        setStrokeEndpoints(null);
        setBrushTip(null);
        return;
      }

      if (now - startTime < 35) {
        const startPt = pathEl.getPointAtLength(0);
        const endPt = pathEl.getPointAtLength(len);
        setStrokeEndpoints({
          start: { x: startPt.x, y: startPt.y },
          end: { x: endPt.x, y: endPt.y },
        });
      }

      if (!isAnimating) {
        setBrushTip(null);
        return;
      }

      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      try {
        const pt = pathEl.getPointAtLength(eased * len);
        setBrushTip({ x: pt.x, y: pt.y });
      } catch {
        // ignore detached node
      }
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setBrushTip(null);
        if (mode === "practice") {
          setShowHintAnim(false);
        }
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      revertStrokeAnim?.();
    };
  }, [animatedStrokeIdx, animSeq, mode, practiceDoneCount, strokes]);

  const handlePlay = () => {
    setMode("watch");
    setVisibleCount(1);
    setAnimSeq((s) => s + 1);
    setIsPlaying(true);
  };

  const handleStep = () => {
    setMode("watch");
    setIsPlaying(false);
    setAnimSeq((s) => s + 1);
    setVisibleCount((prev) => (prev >= strokes.length ? 1 : prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setBrushTip(null);
    setVisibleCount(strokes.length);
  };

  const switchToPractice = () => {
    setIsPlaying(false);
    setMode("practice");
    setPracticeDoneCount(0);
    setDrawnPoints([]);
    setFeedback({
      ok: true,
      text: "Đặt bút từ chấm xanh và kéo theo hướng mũi tên tới cuối nét!",
    });
    setAnimSeq((s) => s + 1);
    setShowHintAnim(true);
  };

  const toSvgPoint = useCallback((clientX: number, clientY: number): Point | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: Math.max(0, Math.min(109, ((clientX - rect.left) / rect.width) * 109)),
      y: Math.max(0, Math.min(109, ((clientY - rect.top) / rect.height) * 109)),
    };
  }, []);

  const validateDrawnStroke = useCallback((pts: Point[]) => {
    const pathEl = activeStrokePathRef.current;
    if (!pathEl || pts.length < 2) {
      setFeedback({
        ok: false,
        text: "Hãy kéo một nét rõ từ chấm xanh lá tới điểm kết thúc!",
      });
      return;
    }

    const totalLen = pathEl.getTotalLength();
    if (totalLen <= 0) return;

    const sampleCount = 24;
    const samples: Point[] = [];
    for (let i = 0; i <= sampleCount; i++) {
      const p = pathEl.getPointAtLength((i / sampleCount) * totalLen);
      samples.push({ x: p.x, y: p.y });
    }
    const targetStart = samples[0];
    const targetEnd = samples[samples.length - 1];

    const drawnStart = pts[0];
    const drawnEnd = pts[pts.length - 1];

    let drawnLen = 0;
    for (let i = 1; i < pts.length; i++) {
      drawnLen += dist(pts[i - 1], pts[i]);
    }

    const minReqLen = Math.max(5, totalLen * 0.38);
    if (drawnLen < minReqLen) {
      setFeedback({
        ok: false,
        text: "Nét còn hơi ngắn — hãy kéo trọn từ đầu tới cuối nét nhé!",
      });
      setAnimSeq((s) => s + 1);
      setShowHintAnim(true);
      return;
    }

    const startGap = dist(drawnStart, targetStart);
    const endGap = dist(drawnEnd, targetEnd);

    // Check forward direction alignment & average closeness along the stroke
    let totalDeviation = 0;
    let firstIdx = -1;
    let lastIdx = 0;
    for (const dp of pts) {
      let bestD = Infinity;
      let bestIdx = 0;
      for (let i = 0; i < samples.length; i++) {
        const d = dist(dp, samples[i]);
        if (d < bestD) {
          bestD = d;
          bestIdx = i;
        }
      }
      totalDeviation += bestD;
      if (firstIdx === -1) firstIdx = bestIdx;
      lastIdx = bestIdx;
    }
    const avgDeviation = totalDeviation / pts.length;

    if (startGap > 26 || endGap > 28 || firstIdx > lastIdx + 2) {
      setFeedback({
        ok: false,
        text: "Chưa đúng hướng nét! Hãy đặt bút ở chấm xanh lá và kéo tới điểm cuối.",
      });
      setAnimSeq((s) => s + 1);
      setShowHintAnim(true);
      return;
    }

    if (avgDeviation > 19) {
      setFeedback({
        ok: false,
        text: "Nét hơi lệch khỏi khung mẫu, bạn thử vẽ lại theo nét đứt nhé!",
      });
      setAnimSeq((s) => s + 1);
      setShowHintAnim(true);
      return;
    }

    const nextCount = practiceDoneCount + 1;
    setPracticeDoneCount(nextCount);
    setShowHintAnim(false);
    if (nextCount >= strokes.length) {
      setFeedback({
        ok: true,
        text: `Xuất sắc! Bạn đã viết hoàn chỉnh chữ 「${char}」 ✨`,
      });
      onComplete?.(char);
    } else {
      setFeedback({
        ok: true,
        text: `Chuẩn nét ${nextCount}/${strokes.length}! Tiếp tục nét số ${nextCount + 1}.`,
      });
    }
  }, [char, onComplete, practiceDoneCount, strokes.length]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (mode !== "practice" || practiceDoneCount >= strokes.length) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toSvgPoint(e.clientX, e.clientY);
    if (!pt) return;
    setIsDrawing(true);
    setShowHintAnim(false);
    setDrawnPoints([pt]);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing) return;
    const pt = toSvgPoint(e.clientX, e.clientY);
    if (!pt) return;
    setDrawnPoints((prev) => {
      const last = prev[prev.length - 1];
      if (last && dist(last, pt) < 1.2) return prev;
      return [...prev, pt];
    });
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    validateDrawnStroke(drawnPoints);
    setDrawnPoints([]);
  };

  if (!strokes || strokes.length === 0) {
    return (
      <div className="flex h-52 w-52 items-center justify-center rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] text-7xl font-bold text-[#1c1917]">
        {char}
      </div>
    );
  }

  const targetStrokeIdx =
    mode === "practice" && practiceDoneCount < strokes.length
      ? practiceDoneCount
      : -1;

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Mode Switch: Watch Demo vs Interactive Guided Handwriting */}
      <div className="inline-flex rounded-xl border border-[#cbb78c] bg-[#efe3c6] p-1">
        <button
          type="button"
          onClick={() => {
            setMode("watch");
            setDrawnPoints([]);
            setFeedback(null);
            setShowHintAnim(false);
          }}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer",
            mode === "watch"
              ? "bg-[#fdf9ee] text-[#2a543d] shadow-2xs"
              : "text-[#6b4f39] hover:text-[#1a0f08]",
          )}
        >
          <Eye className="h-3.5 w-3.5" />
          Xem mẫu nét
        </button>
        <button
          type="button"
          onClick={switchToPractice}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer",
            mode === "practice"
              ? "bg-[#2a543d] text-[#fff9eb] shadow-2xs"
              : "text-[#6b4f39] hover:text-[#1a0f08]",
          )}
        >
          <PenTool className="h-3.5 w-3.5" />
          Tập viết từng nét
        </button>
      </div>

      {/* Practice Square Grid Canvas (109x109 KanjiVG coordinate space) */}
      <div className="relative h-60 w-60 rounded-2xl border-2 border-[#a88548] bg-[#fdfaf0] p-2 shadow-[inset_0_2px_10px_rgba(43,29,20,0.09)] sm:h-56 sm:w-56">
        <svg
          ref={svgRef}
          viewBox="0 0 109 109"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={cn(
            "h-full w-full select-none",
            mode === "practice" && practiceDoneCount < strokes.length
              ? "touch-none cursor-crosshair"
              : "cursor-default",
          )}
        >
          {/* Traditional 4-quadrant calligraphy grid */}
          <line
            x1="54.5"
            y1="0"
            x2="54.5"
            y2="109"
            stroke="#decba0"
            strokeDasharray="3 3"
            strokeWidth="0.9"
          />
          <line
            x1="0"
            y1="54.5"
            x2="109"
            y2="54.5"
            stroke="#decba0"
            strokeDasharray="3 3"
            strokeWidth="0.9"
          />
          <rect
            x="1"
            y="1"
            width="107"
            height="107"
            rx="6"
            fill="none"
            stroke="#e4d6b5"
            strokeWidth="0.9"
          />

          {/* Ghost template of all strokes */}
          {strokes.map((d, idx) => (
            <path
              key={`ghost-${idx}`}
              d={d}
              fill="none"
              stroke="#dfd4b8"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Target stroke dashed guide in Practice mode */}
          {targetStrokeIdx >= 0 && (
            <path
              d={strokes[targetStrokeIdx]}
              fill="none"
              stroke="#568968"
              strokeWidth="4.8"
              strokeDasharray="3 3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Completed strokes (Watch mode or Practice mode) */}
          {strokes
            .slice(0, mode === "watch" ? visibleCount : practiceDoneCount)
            .map((d, idx) => {
              const isAnim = mode === "watch" && idx === animatedStrokeIdx;
              return (
                <path
                  key={isAnim ? `anim-${idx}-${animSeq}` : `done-${idx}`}
                  ref={isAnim ? activeStrokePathRef : undefined}
                  d={d}
                  pathLength={isAnim ? 100 : undefined}
                  fill="none"
                  stroke={isAnim ? "#2a543d" : "#1a0f08"}
                  strokeWidth="5.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={
                    isAnim
                      ? {
                          strokeDasharray: 100,
                          strokeDashoffset: 100,
                        }
                      : undefined
                  }
                />
              );
            })}

          {/* Hidden / animated target stroke path ref during Practice mode */}
          {mode === "practice" && targetStrokeIdx >= 0 && (
            <path
              key={`hint-${targetStrokeIdx}-${animSeq}`}
              ref={activeStrokePathRef}
              d={strokes[targetStrokeIdx]}
              pathLength={showHintAnim ? 100 : undefined}
              fill="none"
              stroke={showHintAnim ? "#2a543d" : "transparent"}
              strokeOpacity={showHintAnim ? 0.65 : 0}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={
                showHintAnim
                  ? {
                      strokeDasharray: 100,
                      strokeDashoffset: 100,
                    }
                  : undefined
              }
            />
          )}

          {/* Stroke order numbers at each stroke's starting point */}
          {startPoints.map((pt, idx) => {
            const isHighlighted =
              mode === "watch"
                ? idx === animatedStrokeIdx
                : idx === targetStrokeIdx;
            return (
              <g key={`num-${idx}`} className="pointer-events-none">
                <circle
                  cx={Math.max(6, Math.min(103, pt.x - 3.5))}
                  cy={Math.max(6, Math.min(103, pt.y - 3.5))}
                  r="4.2"
                  fill={isHighlighted ? "#b33022" : "#f3e7c8"}
                  stroke={isHighlighted ? "#fff9eb" : "#b99b63"}
                  strokeWidth="0.7"
                />
                <text
                  x={Math.max(6, Math.min(103, pt.x - 3.5))}
                  y={Math.max(6, Math.min(103, pt.y - 2.1))}
                  textAnchor="middle"
                  fontSize="4.8"
                  fontWeight="700"
                  fill={isHighlighted ? "#fff9eb" : "#6b4f39"}
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}

          {/* Start point pulsing indicator & End target diamond on active/target stroke */}
          {strokeEndpoints &&
            (mode === "practice" || animatedStrokeIdx >= 0) && (
              <g className="pointer-events-none">
                <circle
                  cx={strokeEndpoints.start.x}
                  cy={strokeEndpoints.start.y}
                  r="3.2"
                  fill="#b33022"
                  stroke="#fff9eb"
                  strokeWidth="1.1"
                />
                <rect
                  x={strokeEndpoints.end.x - 2.1}
                  y={strokeEndpoints.end.y - 2.1}
                  width="4.2"
                  height="4.2"
                  rx="0.8"
                  transform={`rotate(45 ${strokeEndpoints.end.x} ${strokeEndpoints.end.y})`}
                  fill="#b58939"
                  stroke="#fff9eb"
                  strokeWidth="0.9"
                />
              </g>
            )}

          {/* User's live hand-drawn ink stroke */}
          {drawnPoints.length > 0 && (
            <path
              d={pointsToPath(drawnPoints)}
              fill="none"
              stroke="#1a0f08"
              strokeWidth="5.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Moving Calligraphy Brush Nib during stroke animation */}
          {brushTip && (
            <g className="pointer-events-none">
              <circle
                cx={brushTip.x}
                cy={brushTip.y}
                r="4.4"
                fill="#b33022"
                fillOpacity="0.28"
              />
              <circle
                cx={brushTip.x}
                cy={brushTip.y}
                r="2.4"
                fill="#b33022"
                stroke="#fff9eb"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>

        <span className="pointer-events-none absolute right-2.5 bottom-2 rounded-md border border-[#cbb78c]/70 bg-[#fdf9ee]/95 px-2 py-0.5 text-[11px] font-semibold text-[#6b4f39] shadow-2xs">
          {mode === "watch"
            ? `Nét ${visibleCount}/${strokes.length}`
            : `Đã viết ${practiceDoneCount}/${strokes.length}`}
        </span>
      </div>

      {/* Stroke Legend + Live Guidance Feedback */}
      <div className="flex items-center gap-3 text-[11px] font-semibold text-[#6b4f39]">
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-[#b33022]" />
          Điểm đặt bút
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rotate-45 rounded-[1px] bg-[#b58939]" />
          Điểm kết thúc
        </span>
      </div>

      {mode === "practice" && feedback && (
        <div
          className={cn(
            "flex max-w-xs items-center gap-1.5 rounded-xl border px-3 py-1.5 text-center text-xs font-medium",
            feedback.ok
              ? "border-[#a8c0a8] bg-[#e6efe5] text-[#234832]"
              : "border-[#decb9e] bg-[#faf3df] text-[#6d4914]",
          )}
        >
          {practiceDoneCount >= strokes.length && (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2a543d]" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Action Buttons */}
      {mode === "watch" ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" size="sm" onClick={handlePlay}>
            <Play className="h-3.5 w-3.5" />
            Chạy từng nét
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={handleStep}>
            <StepForward className="h-3.5 w-3.5" />
            Kế tiếp
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            Đầy đủ
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {practiceDoneCount < strokes.length && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setAnimSeq((s) => s + 1);
                setShowHintAnim(true);
              }}
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              Gợi ý nét {practiceDoneCount + 1}
            </Button>
          )}
          <Button type="button" size="sm" variant="ghost" onClick={switchToPractice}>
            <RotateCcw className="h-3.5 w-3.5" />
            Viết lại từ đầu
          </Button>
        </div>
      )}
    </div>
  );
}
