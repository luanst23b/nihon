"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw, Volume2 } from "lucide-react";
import { speakJapanese } from "@/lib/japanese";
import { cn } from "@/lib/utils";

export interface WebGLKanjiCubeData {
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

export const WEBGL_CUBE_FACES = [
  { label: "Chữ", rx: -0.22, ry: 0.36 },
  { label: "Âm đọc", rx: -0.1, ry: -Math.PI / 2 },
  { label: "Nghĩa", rx: -0.1, ry: Math.PI },
  { label: "Từ ghép", rx: -0.1, ry: Math.PI / 2 },
  { label: "On / Kun", rx: Math.PI / 2, ry: 0 },
  { label: "Số nét", rx: -Math.PI / 2, ry: 0 },
] as const;

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      testCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3,
) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);

  const totalH = (lines.length - 1) * lineHeight;
  const startY = y - totalH / 2;
  lines.forEach((l, idx) => {
    const output =
      idx === lines.length - 1 && words.join(" ").length > lines.join(" ").length + 3
        ? `${l}...`
        : l;
    ctx.fillText(output, x, startY + idx * lineHeight);
  });
}

function buildFaceTexture(params: {
  bgTop: string;
  bgBottom: string;
  border: string;
  accent: string;
  eyebrow: string;
  mainText: string;
  mainSize: number;
  subText?: string;
  footerText?: string;
  charMode?: boolean;
}): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Warm lacquer background
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, params.bgTop);
  grad.addColorStop(1, params.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle Genko-yoshi cross-guides
  ctx.save();
  ctx.strokeStyle = "rgba(140, 101, 52, 0.14)";
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(256, 34);
  ctx.lineTo(256, 478);
  ctx.moveTo(34, 256);
  ctx.lineTo(478, 256);
  ctx.stroke();
  ctx.restore();

  // Outer carved bamboo border
  ctx.save();
  ctx.strokeStyle = params.border;
  ctx.lineWidth = 18;
  drawRoundedRect(ctx, 18, 18, 476, 476, 42);
  ctx.stroke();

  // Inner vermilion/gold hairline trim
  ctx.strokeStyle = "rgba(179, 48, 34, 0.25)";
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 36, 36, 440, 440, 28);
  ctx.stroke();
  ctx.restore();

  // Eyebrow badge
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = params.accent;
  ctx.font = "800 24px 'Plus Jakarta Sans', 'Noto Sans JP', sans-serif";
  ctx.fillText(params.eyebrow.toUpperCase(), 256, 98);

  // Main text or Calligraphy character
  ctx.fillStyle = "#1a0f08";
  if (params.charMode) {
    ctx.font = `900 ${params.mainSize}px 'Noto Serif JP', 'Yu Mincho', 'Hiragino Mincho ProN', serif`;
    ctx.fillText(params.mainText, 256, 252);
  } else {
    ctx.font = `800 ${params.mainSize}px 'Plus Jakarta Sans', 'Noto Sans JP', sans-serif`;
    wrapText(ctx, params.mainText, 256, 240, 380, params.mainSize + 10, 3);
  }

  // Secondary text / pill
  if (params.subText) {
    ctx.fillStyle = params.accent;
    ctx.font = "700 28px 'Plus Jakarta Sans', 'Noto Sans JP', sans-serif";
    wrapText(ctx, params.subText, 256, 372, 390, 34, 2);
  }

  if (params.footerText) {
    ctx.fillStyle = "#7a5e42";
    ctx.font = "700 20px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(params.footerText, 256, 434);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createSoftGlowSprite(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 250, 232, 1)");
  grad.addColorStop(0.45, "rgba(242, 181, 190, 0.72)");
  grad.addColorStop(1, "rgba(242, 181, 190, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function WebGLKanjiStage3D({
  data,
  size = 156,
  compact = false,
  className,
  fallback,
}: {
  data: WebGLKanjiCubeData;
  size?: number;
  compact?: boolean;
  className?: string;
  fallback: React.ReactNode;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglState] = useState<boolean>(() => detectWebGLSupport());
  const [runtimeFailed, setRuntimeFailed] = useState(false);
  const [activeFace, setActiveFace] = useState(0);

  const stageW = size + 46;
  const stageH = size + 30;

  // Mutable shared motion controller between React face pills and rAF WebGL loop
  const targetRotRef = useRef<{
    rx: number;
    ry: number;
    dragging: boolean;
    velX: number;
    velY: number;
    lastPtrX: number;
    lastPtrY: number;
    snapped: boolean;
  }>({
    rx: WEBGL_CUBE_FACES[0].rx,
    ry: WEBGL_CUBE_FACES[0].ry,
    dragging: false,
    velX: 0,
    velY: 0,
    lastPtrX: 0,
    lastPtrY: 0,
    snapped: true,
  });

  const cubeMaterials = useMemo(() => {
    if (!webglState || runtimeFailed) return null;
    // Order matches Three.js BoxGeometry: [+X Right, -X Left, +Y Top, -Y Bottom, +Z Front, -Z Back]
    const textures = [
      // 0: +X Right (Âm đọc)
      buildFaceTexture({
        bgTop: "#eef7f0",
        bgBottom: "#d8ebdc",
        border: "#2a543d",
        accent: "#2a543d",
        eyebrow: "Cách đọc · 読み",
        mainText: data.reading,
        mainSize: data.reading.length > 5 ? 46 : 58,
        subText: `Hán-Việt: ${data.sinoVi}`,
        footerText: "Haru 3D WebGL",
      }),
      // 1: -X Left (Từ ghép / Ví dụ)
      buildFaceTexture({
        bgTop: "#f7f3fc",
        bgBottom: "#e8dff8",
        border: "#5d438e",
        accent: "#5d438e",
        eyebrow: "Ví dụ ứng dụng",
        mainText: data.exampleWord || data.char,
        mainSize: (data.exampleWord || data.char).length > 6 ? 38 : 48,
        subText: data.exampleVi || data.meaningVi,
      }),
      // 2: +Y Top (On / Kun)
      buildFaceTexture({
        bgTop: "#f1f7fc",
        bgBottom: "#ddeaf4",
        border: "#2a5473",
        accent: "#2a5473",
        eyebrow: "Âm On & Kun",
        mainText: `On: ${data.onyomi || "—"}`,
        mainSize: 42,
        subText: `Kun: ${data.kunyomi || "—"}`,
      }),
      // 3: -Y Bottom (Số nét)
      buildFaceTexture({
        bgTop: "#fdf4f1",
        bgBottom: "#f5e1db",
        border: "#b33022",
        accent: "#b33022",
        eyebrow: "Cấu trúc nét",
        mainText: `${data.strokeCount ?? 8} nét`,
        mainSize: 72,
        subText: `Hán tự ${data.char} · KanjiVG`,
      }),
      // 4: +Z Front (Chữ Kanji chính)
      buildFaceTexture({
        bgTop: "#fcf8eb",
        bgBottom: "#efe1be",
        border: "#8c6534",
        accent: "#b33022",
        eyebrow: data.reading,
        mainText: data.char,
        mainSize: 215,
        subText: data.sinoVi,
        charMode: true,
      }),
      // 5: -Z Back (Nghĩa tiếng Việt)
      buildFaceTexture({
        bgTop: "#fdf8eb",
        bgBottom: "#f3e3bd",
        border: "#8c6534",
        accent: "#8a5d19",
        eyebrow: data.sinoVi,
        mainText: data.meaningVi,
        mainSize: 46,
        subText: `${data.char} (${data.reading})`,
        footerText: "Kéo xoay 360°",
      }),
    ];

    return textures.map(
      (tex) =>
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.34,
          metalness: 0.08,
        }),
    );
  }, [data, runtimeFailed, webglState]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglState || runtimeFailed || !cubeMaterials) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      requestAnimationFrame(() => setRuntimeFailed(true));
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(stageW, stageH, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = `${stageW}px`;
    renderer.domElement.style.height = `${stageH}px`;
    renderer.domElement.style.display = "block";

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, stageW / stageH, 0.1, 30);
    camera.position.set(0, 0.06, 4.3);

    // Three-point warm scholar desk lighting
    const ambient = new THREE.AmbientLight(0xfff5e0, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff3d4, 1.5);
    keyLight.position.set(3.2, 4.2, 5.2);
    scene.add(keyLight);

    const matchaRim = new THREE.PointLight(0x4c9e6d, 1.35, 10);
    matchaRim.position.set(-2.8, -1.8, 2.5);
    scene.add(matchaRim);

    const vermilionRim = new THREE.PointLight(0xd94e3c, 1.15, 10);
    vermilionRim.position.set(2.6, 2.1, -1.8);
    scene.add(vermilionRim);

    // Master 3D Cube
    const boxGeo = new THREE.BoxGeometry(1.58, 1.58, 1.58);
    const cube = new THREE.Mesh(boxGeo, cubeMaterials);
    cube.rotation.order = "YXZ";
    cube.rotation.x = targetRotRef.current.rx;
    cube.rotation.y = targetRotRef.current.ry;
    scene.add(cube);

    // Subtle sacred bamboo-gold orbit halo
    const haloGeo = new THREE.TorusGeometry(1.42, 0.022, 12, 64);
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0xd4b776,
      metalness: 0.62,
      roughness: 0.28,
      transparent: true,
      opacity: 0.78,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI * 0.38;
    halo.rotation.y = -0.25;
    scene.add(halo);

    // Floating orbiting Sakura / Gold sparks
    const sparkCount = 16;
    const sparkPositions = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      const ang = (i / sparkCount) * Math.PI * 2;
      const rad = 1.48 + (i % 3) * 0.16;
      sparkPositions[i * 3] = Math.cos(ang) * rad;
      sparkPositions[i * 3 + 1] = Math.sin(ang * 2) * 0.65;
      sparkPositions[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(sparkPositions, 3),
    );
    const sparkTex = createSoftGlowSprite();
    const sparkMat = new THREE.PointsMaterial({
      size: 0.22,
      map: sparkTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85,
    });
    const sparks = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparks);

    let rafId = 0;
    const clockStart = performance.now();

    const animateFrame = (now: number) => {
      const t = (now - clockStart) * 0.001;
      const ctrl = targetRotRef.current;

      if (!ctrl.dragging) {
        if (!ctrl.snapped && !prefersReduced) {
          ctrl.ry += ctrl.velY;
          ctrl.rx = Math.max(-1.45, Math.min(1.45, ctrl.rx + ctrl.velX));
          ctrl.velX *= 0.92;
          ctrl.velY *= 0.92;
        }
        // Subtle idle breath sway when at rest
        const idleBreathY = prefersReduced ? 0 : Math.sin(t * 0.95) * 0.06;
        const idleBreathX = prefersReduced ? 0 : Math.cos(t * 0.72) * 0.03;

        cube.rotation.x += (ctrl.rx + idleBreathX - cube.rotation.x) * 0.14;
        cube.rotation.y += (ctrl.ry + idleBreathY - cube.rotation.y) * 0.14;
      } else {
        cube.rotation.x += (ctrl.rx - cube.rotation.x) * 0.35;
        cube.rotation.y += (ctrl.ry - cube.rotation.y) * 0.35;
      }

      if (!prefersReduced) {
        cube.position.y = Math.sin(t * 1.45) * 0.045;
        halo.rotation.z = t * 0.32;
        sparks.rotation.y = -t * 0.24;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animateFrame);
    };

    rafId = requestAnimationFrame(animateFrame);

    return () => {
      cancelAnimationFrame(rafId);
      boxGeo.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      sparkTex.dispose();
      cubeMaterials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cubeMaterials, runtimeFailed, stageH, stageW, webglState]);

  if (!webglState || runtimeFailed) {
    return <>{fallback}</>;
  }

  const snapFace = (idx: number) => {
    const face = WEBGL_CUBE_FACES[idx];
    setActiveFace(idx);
    targetRotRef.current.rx = face.rx;
    targetRotRef.current.ry = face.ry;
    targetRotRef.current.velX = 0;
    targetRotRef.current.velY = 0;
    targetRotRef.current.snapped = true;
  };

  const cycleNextFace = () => {
    snapFace((activeFace + 1) % WEBGL_CUBE_FACES.length);
  };

  return (
    <div className={cn("flex flex-col items-center gap-2.5 select-none", className)}>
      <div
        className="relative flex touch-none cursor-grab items-center justify-center active:cursor-grabbing"
        style={{ width: stageW, height: stageH }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          targetRotRef.current.dragging = true;
          targetRotRef.current.snapped = false;
          targetRotRef.current.lastPtrX = e.clientX;
          targetRotRef.current.lastPtrY = e.clientY;
          targetRotRef.current.velX = 0;
          targetRotRef.current.velY = 0;
        }}
        onPointerMove={(e) => {
          if (!targetRotRef.current.dragging) return;
          const dx = e.clientX - targetRotRef.current.lastPtrX;
          const dy = e.clientY - targetRotRef.current.lastPtrY;
          targetRotRef.current.lastPtrX = e.clientX;
          targetRotRef.current.lastPtrY = e.clientY;
          targetRotRef.current.ry += dx * 0.013;
          targetRotRef.current.rx = Math.max(
            -1.45,
            Math.min(1.45, targetRotRef.current.rx + dy * 0.013),
          );
          targetRotRef.current.velY = dx * 0.0045;
          targetRotRef.current.velX = dy * 0.0045;
        }}
        onPointerUp={() => {
          targetRotRef.current.dragging = false;
        }}
        onPointerCancel={() => {
          targetRotRef.current.dragging = false;
        }}
        title="Kéo xoay khối Kanji Three.js 3D 360° hoặc chọn mặt bên dưới"
      >
        <div ref={mountRef} className="h-full w-full" />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            speakJapanese(data.reading || data.char);
          }}
          aria-label={`Nghe phát âm chữ ${data.char}`}
          className="absolute right-1 bottom-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#8c6534]/50 bg-[#fdf9ee]/95 text-[#b33022] shadow-sm transition hover:scale-110 hover:bg-[#b33022] hover:text-white cursor-pointer"
        >
          <Volume2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Quick 3D face controls */}
      <div className="flex flex-wrap items-center justify-center gap-1">
        {WEBGL_CUBE_FACES.map((face, idx) => (
          <button
            key={face.label}
            type="button"
            onClick={() => snapFace(idx)}
            className={cn(
              "rounded-lg px-2 py-0.5 text-[10px] font-bold transition cursor-pointer",
              activeFace === idx
                ? "bg-[#1c241e] text-white shadow-xs"
                : compact
                  ? "border border-[#b99b63]/55 bg-[#fffaf0]/85 text-[#2b1d14] hover:bg-[#fffaf0]"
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
