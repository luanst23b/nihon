"use client";

import dynamic from "next/dynamic";
import React, { useEffect, useRef, useState } from "react";
import { RotateCw, Sparkles, Volume2 } from "lucide-react";
import { speakJapanese } from "@/lib/japanese";
import { cn } from "@/lib/utils";

const WebGLKanjiStage3D = dynamic(
  () =>
    import("@/components/japanese/WebGLKanjiStage3D").then(
      (m) => m.WebGLKanjiStage3D,
    ),
  { ssr: false },
);

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scale?: number;
}

/**
 * 60fps interpolated 3D perspective tilt wrapper using CSS custom properties
 * (inspired by Atropos & React Bits TiltedCard) — zero React re-renders on hover.
 */
export function Tilt3DCard({
  children,
  className,
  maxTilt = 7,
  glare = true,
  scale = 1.018,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  const motionRef = useRef({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    sc: 1,
    op: 0,
    targetRx: 0,
    targetRy: 0,
    targetGx: 50,
    targetGy: 50,
    targetSc: 1,
    targetOp: 0,
  });

  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ??
        false);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scheduleTick = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const m = motionRef.current;
      const el = cardRef.current;
      const glEl = glareRef.current;
      if (!el) {
        rafRef.current = null;
        return;
      }

      const ease = 0.16;
      m.rx += (m.targetRx - m.rx) * ease;
      m.ry += (m.targetRy - m.ry) * ease;
      m.gx += (m.targetGx - m.gx) * ease;
      m.gy += (m.targetGy - m.gy) * ease;
      m.sc += (m.targetSc - m.sc) * ease;
      m.op += (m.targetOp - m.op) * ease;

      el.style.transform = `rotateX(${m.rx.toFixed(2)}deg) rotateY(${m.ry.toFixed(2)}deg) scale3d(${m.sc.toFixed(4)}, ${m.sc.toFixed(4)}, ${m.sc.toFixed(4)})`;

      if (glEl) {
        glEl.style.opacity = m.op.toFixed(3);
        glEl.style.background = `radial-gradient(circle at ${m.gx.toFixed(1)}% ${m.gy.toFixed(1)}%, rgba(255,252,238,0.48) 0%, rgba(212,183,118,0.14) 34%, rgba(255,255,255,0) 68%)`;
      }

      const settled =
        Math.abs(m.targetRx - m.rx) < 0.02 &&
        Math.abs(m.targetRy - m.ry) < 0.02 &&
        Math.abs(m.targetSc - m.sc) < 0.0005 &&
        Math.abs(m.targetOp - m.op) < 0.005;

      if (settled) {
        rafRef.current = null;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || reducedMotionRef.current) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    motionRef.current.targetRy = (px - 0.5) * (maxTilt * 2);
    motionRef.current.targetRx = (0.5 - py) * (maxTilt * 2);
    motionRef.current.targetGx = px * 100;
    motionRef.current.targetGy = py * 100;
    motionRef.current.targetSc = scale;
    motionRef.current.targetOp = 0.65;
    scheduleTick();
  };

  const reset = () => {
    motionRef.current.targetRx = 0;
    motionRef.current.targetRy = 0;
    motionRef.current.targetGx = 50;
    motionRef.current.targetGy = 50;
    motionRef.current.targetSc = 1;
    motionRef.current.targetOp = 0;
    scheduleTick();
  };

  return (
    <div style={{ perspective: "1100px" }} className={cn("relative", className)}>
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ opacity: 0 }}
          />
        )}
      </div>
    </div>
  );
}

/**
 * Multi-layer Z-depth wrapper inside Tilt3DCard (inspired by Atropos data-atropos-offset).
 */
export function Tilt3DLayer({
  children,
  depth = 18,
  className,
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${depth}px)`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

export interface KanjiCubeData {
  char: string;
  reading: string;
  sinoVi: string;
  meaningVi: string;
  onyomi?: string;
  kunyomi?: string;
  strokeCount?: number;
  exampleWord?: string;
  exampleVi?: string;
}

const CUBE_FACES = [
  { label: "Chữ", rx: -10, ry: 18 },
  { label: "Âm đọc", rx: -10, ry: -90 },
  { label: "Nghĩa", rx: -10, ry: -180 },
  { label: "Từ ghép", rx: -10, ry: 90 },
  { label: "On / Kun", rx: -90, ry: 0 },
  { label: "Số nét", rx: 90, ry: 0 },
];

function CssKanjiCubeFallback({
  data,
  size = 156,
  compact = false,
  className,
}: {
  data: KanjiCubeData;
  size?: number;
  compact?: boolean;
  className?: string;
}) {
  const [rot, setRot] = useState({ rx: -12, ry: 22 });
  const [activeFace, setActiveFace] = useState(0);
  const dragRef = useRef<{
    dragging: boolean;
    x: number;
    y: number;
    rx: number;
    ry: number;
  }>({ dragging: false, x: 0, y: 0, rx: -12, ry: 22 });

  const half = Math.round(size / 2);

  const snapFace = (idx: number) => {
    const face = CUBE_FACES[idx];
    setActiveFace(idx);
    setRot({ rx: face.rx, ry: face.ry });
  };

  const cycleNextFace = () => {
    const next = (activeFace + 1) % CUBE_FACES.length;
    snapFace(next);
  };

  return (
    <div className={cn("flex flex-col items-center gap-3 select-none", className)}>
      <div
        className="relative flex touch-none cursor-grab items-center justify-center active:cursor-grabbing"
        style={{
          width: size + 36,
          height: size + 24,
          perspective: "850px",
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = {
            dragging: true,
            x: e.clientX,
            y: e.clientY,
            rx: rot.rx,
            ry: rot.ry,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.dragging) return;
          const dx = e.clientX - dragRef.current.x;
          const dy = e.clientY - dragRef.current.y;
          setRot({
            rx: Math.max(-85, Math.min(85, dragRef.current.rx - dy * 0.6)),
            ry: dragRef.current.ry + dx * 0.7,
          });
        }}
        onPointerUp={() => {
          dragRef.current.dragging = false;
        }}
        title="Kéo xoay khối 3D 360° hoặc chọn mặt bên dưới"
      >
        <div
          className="relative transition-transform duration-300 ease-out"
          style={{
            width: size,
            height: size,
            transformStyle: "preserve-3d",
            transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
          }}
        >
          {/* Front: Kanji */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#d4e1cf] bg-gradient-to-br from-[#faf6ec] to-[#ece3cf] p-3 text-center shadow-lg"
            style={{ transform: `translateZ(${half}px)` }}
          >
            <span className="text-[10px] font-bold tracking-widest text-[#526053] uppercase">
              {data.reading}
            </span>
            <span
              className={cn(
                "my-0.5 font-bold text-[#2b5d44]",
                compact ? "text-5xl" : "text-6xl",
              )}
            >
              {data.char}
            </span>
            <span className="text-[10px] font-bold tracking-wider text-[#8a5d19] uppercase">
              {data.sinoVi}
            </span>
          </div>

          {/* Right: Reading */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#cbe0cf] bg-gradient-to-br from-[#eef7f0] to-[#dcecdf] p-3 text-center shadow-lg"
            style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
          >
            <span className="text-[10px] font-bold text-[#2b5d44] uppercase">
              Cách đọc
            </span>
            <span className="mt-1 text-lg font-bold text-[#1c241e]">
              {data.reading}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakJapanese(data.char);
              }}
              className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#2b5d44] px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer"
            >
              <Volume2 className="h-3 w-3" /> Nghe
            </button>
          </div>

          {/* Back: Vietnamese Meaning */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#e9d9b4] bg-gradient-to-br from-[#fdf8eb] to-[#f4e8ca] p-3 text-center shadow-lg"
            style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
          >
            <span className="text-[10px] font-bold text-[#8a5d19] uppercase">
              {data.sinoVi}
            </span>
            <span className="mt-1 text-sm font-bold leading-snug text-[#1c241e]">
              {data.meaningVi}
            </span>
            <span className="mt-1.5 text-[10px] text-[#666e67]">
              Khối 3D Haru
            </span>
          </div>

          {/* Left: Example */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#d9cff0] bg-gradient-to-br from-[#f6f3fd] to-[#e9e3fa] p-3 text-center shadow-lg"
            style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
          >
            <span className="text-[10px] font-bold text-[#4a367a] uppercase">
              Ví dụ
            </span>
            <span className="mt-1 text-sm font-bold text-[#1c241e]">
              {data.exampleWord || data.char}
            </span>
            <span className="mt-1 line-clamp-2 text-[10px] text-[#58506b]">
              {data.exampleVi || data.meaningVi}
            </span>
          </div>

          {/* Top: On / Kun */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#cfe0eb] bg-gradient-to-br from-[#f2f8fc] to-[#e1eef7] p-3 text-center shadow-lg"
            style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
          >
            <span className="text-[10px] font-bold text-[#2a5473] uppercase">
              On / Kun
            </span>
            <span className="mt-1 text-xs font-bold text-[#1c241e]">
              On: {data.onyomi || "—"}
            </span>
            <span className="mt-0.5 text-xs font-semibold text-[#8a5d19]">
              Kun: {data.kunyomi || "—"}
            </span>
          </div>

          {/* Bottom: Strokes */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#e6d5cf] bg-gradient-to-br from-[#fdf5f2] to-[#f4e4de] p-3 text-center shadow-lg"
            style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
          >
            <span className="text-[10px] font-bold text-[#8a3a24] uppercase">
              Cấu trúc nét
            </span>
            <span className="mt-1 text-2xl font-bold text-[#1c241e]">
              {data.strokeCount ?? 8} nét
            </span>
            <span className="mt-1 text-[10px] text-[#666e67]">
              Kéo để xoay 3D
            </span>
          </div>
        </div>
      </div>

      {/* Quick 3D face controls */}
      <div className="flex flex-wrap items-center justify-center gap-1">
        {CUBE_FACES.map((face, idx) => (
          <button
            key={face.label}
            type="button"
            onClick={() => snapFace(idx)}
            className={cn(
              "rounded-lg px-2 py-0.5 text-[10px] font-bold transition cursor-pointer",
              activeFace === idx
                ? "bg-[#1c241e] text-white shadow-xs"
                : compact
                  ? "bg-white/20 text-[#2b1d14] hover:bg-white/35"
                  : "border border-[#e6e4db] bg-white text-[#586059] hover:bg-[#f4efe2]",
            )}
          >
            {face.label}
          </button>
        ))}
        <button
          type="button"
          onClick={cycleNextFace}
          aria-label="Xoay mặt khối 3D kế tiếp"
          className={cn(
            "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-bold transition cursor-pointer",
            compact
              ? "bg-[#b33022]/15 text-[#8a2216] hover:bg-[#b33022]/25"
              : "border border-[#d6e2d3] bg-[#e9f0e7] text-[#2b5d44] hover:bg-[#dce8d9]",
          )}
        >
          <RotateCw className="h-2.5 w-2.5" /> 3D
        </button>
      </div>
    </div>
  );
}

/**
 * Interactive 6-face 3D rotating Japanese Kanji cube powered by Three.js WebGL
 * with automatic seamless CSS-3D fallback when WebGL isn't available.
 */
export function KanjiCube3D({
  data,
  size = 156,
  compact = false,
  className,
}: {
  data: KanjiCubeData;
  size?: number;
  compact?: boolean;
  className?: string;
}) {
  const fallback = (
    <CssKanjiCubeFallback
      data={data}
      size={size}
      compact={compact}
      className={className}
    />
  );

  return (
    <WebGLKanjiStage3D
      data={data}
      size={size}
      compact={compact}
      className={className}
      fallback={fallback}
    />
  );
}

/**
 * Interactive 3D flipping Kana tile for Hiragana/Katakana matrix.
 */
export function KanaFlip3DTile({
  kana,
  romaji,
}: {
  kana: string;
  romaji: string;
}) {
  const [flipped, setFlipped] = useState(false);

  const handleFlipAndSpeak = () => {
    setFlipped((prev) => !prev);
    speakJapanese(kana);
  };

  return (
    <button
      type="button"
      onClick={handleFlipAndSpeak}
      style={{ perspective: "750px" }}
      className="group h-14 w-full cursor-pointer text-center focus:outline-none"
      title={`Nhấn để nghe & lật thẻ 3D chữ ${kana} (${romaji})`}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front: Kana character */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-[#e6e4db] bg-[#fbfaf7] shadow-[0_2px_0_#ded4bc] transition group-hover:border-[#2b5d44] group-hover:bg-[#e9f0e7] group-hover:shadow-[0_4px_10px_-3px_rgba(42,84,61,0.22)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-lg font-bold text-[#1c241e]">{kana}</span>
          <span className="text-[10px] font-medium text-[#7a827b]">
            {romaji}
          </span>
        </div>

        {/* Back: Phonetic & Audio badge */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border-2 border-[#2b5d44] bg-gradient-to-br from-[#2b5d44] to-[#1b3d2b] text-white shadow-md"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="flex items-center gap-0.5 text-sm font-bold uppercase">
            <Sparkles className="h-2.5 w-2.5 text-[#f4d176]" />
            {romaji}
          </span>
          <span className="mt-0.5 inline-flex items-center gap-0.5 text-[9px] text-white/85">
            <Volume2 className="h-2.5 w-2.5" /> {kana}
          </span>
        </div>
      </div>
    </button>
  );
}
