"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";
import * as THREE from "three";
import type { Vocabulary } from "@/types";

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function getOptimalGamePixelRatio(
  renderer: THREE.WebGLRenderer,
): number {
  if (typeof window === "undefined") return 1;
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererName = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "")
      : String(gl.getParameter(gl.RENDERER) || "");
    if (/swiftshader|llvmpipe|software/i.test(rendererName)) {
      return 0.75;
    }
  } catch {
    // ignore debug extension errors
  }
  return Math.min(window.devicePixelRatio || 1, 1.5);
}

export function drawRoundedCanvasRect(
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

export function configureVibrantRenderer(renderer: THREE.WebGLRenderer) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
}

export function makeCanvasTexture(
  width: number,
  height: number,
  drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options?: { mipmaps?: boolean },
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    drawFn(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (!options?.mipmaps) {
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
  } else {
    tex.anisotropy = 2;
  }
  tex.needsUpdate = true;
  return tex;
}

export function makeRadialGlowTexture(
  innerColor = "rgba(255, 240, 195, 0.95)",
  midColor = "rgba(246, 185, 110, 0.42)",
  outerColor = "rgba(246, 185, 110, 0)",
  size = 128,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 2, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, outerColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function createSkyBackdropPlane(opts: {
  width: number;
  height: number;
  topColor: string;
  midColor: string;
  horizonColor: string;
  mountainFar: string;
  mountainNear: string;
  snowCap?: boolean;
  sunOrMoon?: {
    xRatio: number;
    yRatio: number;
    radiusRatio: number;
    core: string;
    glow: string;
  };
  starsCount?: number;
  pagodaSilhouette?: boolean;
}): THREE.Mesh {
  const tex = makeCanvasTexture(1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, opts.topColor);
    sky.addColorStop(0.58, opts.midColor);
    sky.addColorStop(1, opts.horizonColor);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    if (opts.starsCount) {
      for (let i = 0; i < opts.starsCount; i += 1) {
        const sx = ((i * 197 + 41) % 997) * (w / 997);
        const sy = ((i * 131 + 17) % 311) * ((h * 0.62) / 311);
        const r = i % 5 === 0 ? 1.8 : 1.05;
        ctx.fillStyle = i % 4 === 0 ? "rgba(255, 240, 200, 0.85)" : "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (opts.sunOrMoon) {
      const cx = w * opts.sunOrMoon.xRatio;
      const cy = h * opts.sunOrMoon.yRatio;
      const rr = h * opts.sunOrMoon.radiusRatio;
      const halo = ctx.createRadialGradient(cx, cy, rr * 0.4, cx, cy, rr * 3.8);
      halo.addColorStop(0, opts.sunOrMoon.glow);
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, rr * 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = opts.sunOrMoon.core;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Far ridge + optional Mt Fuji peak
    ctx.fillStyle = opts.mountainFar;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.72);
    ctx.quadraticCurveTo(w * 0.16, h * 0.63, w * 0.34, h * 0.7);
    if (opts.snowCap) {
      ctx.lineTo(w * 0.44, h * 0.56);
      ctx.lineTo(w * 0.56, h * 0.56);
      ctx.lineTo(w * 0.68, h * 0.7);
    } else {
      ctx.quadraticCurveTo(w * 0.52, h * 0.58, w * 0.7, h * 0.69);
    }
    ctx.quadraticCurveTo(w * 0.85, h * 0.62, w, h * 0.71);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    if (opts.snowCap) {
      ctx.fillStyle = "rgba(255, 252, 246, 0.88)";
      ctx.beginPath();
      ctx.moveTo(w * 0.44, h * 0.56);
      ctx.lineTo(w * 0.56, h * 0.56);
      ctx.lineTo(w * 0.59, h * 0.61);
      ctx.lineTo(w * 0.535, h * 0.59);
      ctx.lineTo(w * 0.5, h * 0.615);
      ctx.lineTo(w * 0.465, h * 0.59);
      ctx.lineTo(w * 0.41, h * 0.61);
      ctx.closePath();
      ctx.fill();
    }

    // Near hills silhouette
    ctx.fillStyle = opts.mountainNear;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.82);
    ctx.quadraticCurveTo(w * 0.22, h * 0.73, w * 0.46, h * 0.81);
    ctx.quadraticCurveTo(w * 0.74, h * 0.88, w, h * 0.76);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Classic 5-tier Kyoto Goju-no-to Pagoda silhouette on horizon
    if (opts.pagodaSilhouette) {
      const px = w * 0.16;
      const baseY = h * 0.82;
      ctx.fillStyle = opts.mountainNear;
      ctx.fillRect(px - 10, baseY - 96, 20, 96);
      ctx.fillRect(px - 2, baseY - 122, 4, 28);
      for (let t = 0; t < 5; t += 1) {
        const ty = baseY - 18 - t * 18;
        const tw = 34 - t * 3.8;
        ctx.beginPath();
        ctx.moveTo(px - tw, ty);
        ctx.quadraticCurveTo(px, ty - 7, px + tw, ty);
        ctx.lineTo(px + tw * 0.68, ty - 8);
        ctx.lineTo(px - tw * 0.68, ty - 8);
        ctx.closePath();
        ctx.fill();
      }
    }
  });

  const geo = new THREE.PlaneGeometry(opts.width, opts.height);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    fog: false,
    depthWrite: false,
  });
  return new THREE.Mesh(geo, mat);
}

export function buildScenographicTorii(options?: {
  span?: number;
  height?: number;
  lacquerColor?: number;
  plaqueLabel?: string;
}): THREE.Group {
  const span = options?.span ?? 1.84;
  const height = options?.height ?? 3.1;
  const lacquer = options?.lacquerColor ?? 0xc9372c;

  const group = new THREE.Group();
  const redMat = new THREE.MeshLambertMaterial({ color: lacquer });
  const darkMat = new THREE.MeshLambertMaterial({ color: 0x1a1e24 });
  const stoneMat = new THREE.MeshLambertMaterial({ color: 0x2b303a });

  const postR = Math.max(0.09, span * 0.058);
  const postGeo = new THREE.CylinderGeometry(postR * 0.88, postR, height, 12);
  const pedGeo = new THREE.CylinderGeometry(postR * 1.38, postR * 1.56, height * 0.14, 12);

  [-span / 2, span / 2].forEach((px) => {
    const post = new THREE.Mesh(postGeo, redMat);
    post.position.set(px, height / 2, 0);
    const ped = new THREE.Mesh(pedGeo, stoneMat);
    ped.position.set(px, height * 0.07, 0);
    group.add(post, ped);
  });

  // Curved upturned Kasagi roof lintel + black Shimaki under-beam
  const kasagiCenter = new THREE.Mesh(
    new THREE.BoxGeometry(span * 1.36, height * 0.075, postR * 2.5),
    darkMat,
  );
  kasagiCenter.position.set(0, height * 1.01, 0);

  const shimaki = new THREE.Mesh(
    new THREE.BoxGeometry(span * 1.28, height * 0.05, postR * 2.1),
    redMat,
  );
  shimaki.position.set(0, height * 0.955, 0);

  // Subtle upturned wings on left and right tips
  const wingGeo = new THREE.BoxGeometry(span * 0.22, height * 0.065, postR * 2.4);
  const leftWing = new THREE.Mesh(wingGeo, darkMat);
  leftWing.position.set(-span * 0.72, height * 1.03, 0);
  leftWing.rotation.z = -0.22;
  const rightWing = new THREE.Mesh(wingGeo, darkMat);
  rightWing.position.set(span * 0.72, height * 1.03, 0);
  rightWing.rotation.z = 0.22;

  // Tie beam (Nuki) + Center plaque (Gakuzuka)
  const nuki = new THREE.Mesh(
    new THREE.BoxGeometry(span * 1.16, height * 0.048, postR * 1.5),
    redMat,
  );
  nuki.position.set(0, height * 0.81, 0);

  const strut = new THREE.Mesh(
    new THREE.BoxGeometry(postR * 1.9, height * 0.14, postR * 1.9),
    darkMat,
  );
  strut.position.set(0, height * 0.88, 0);

  group.add(kasagiCenter, shimaki, leftWing, rightWing, nuki, strut);

  if (options?.plaqueLabel) {
    const tex = makeCanvasTexture(128, 128, (ctx, w, h) => {
      ctx.fillStyle = "#171c21";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#e6b84c";
      ctx.lineWidth = 8;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = "#f7dca0";
      ctx.font = '800 44px "Noto Serif JP", serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(options.plaqueLabel ?? "", w / 2, h / 2);
    });
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(postR * 2.4, postR * 2.4),
      new THREE.MeshBasicMaterial({ map: tex }),
    );
    plaque.position.set(0, height * 0.88, postR * 1.05);
    group.add(plaque);
  }

  return group;
}

export function buildStoneToroLantern(
  stoneMat: THREE.Material,
  glowMat: THREE.Material,
  glowTexture?: THREE.Texture,
  scale = 1,
): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.24, 6), stoneMat);
  base.position.y = 0.12;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.85, 8), stoneMat);
  shaft.position.y = 0.65;
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.24, 0.16, 6), stoneMat);
  tray.position.y = 1.14;
  const lampCore = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), glowMat);
  lampCore.position.y = 1.38;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.34, 6), stoneMat);
  roof.position.y = 1.72;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), stoneMat);
  finial.position.y = 1.94;
  g.add(base, shaft, tray, lampCore, roof, finial);

  if (glowTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    halo.position.set(0, 1.38, 0.12);
    halo.scale.set(1.65, 1.65, 1);
    g.add(halo);
  }

  g.scale.setScalar(scale);
  return g;
}

export function buildSakuraTree(
  trunkMat: THREE.Material,
  blossomMatA: THREE.Material,
  blossomMatB: THREE.Material,
  scale = 1,
): THREE.Group {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 2.2, 8), trunkMat);
  trunk.position.y = 1.05;
  trunk.rotation.z = 0.08;
  const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 1.25, 7), trunkMat);
  branch.position.set(-0.42, 1.95, 0.1);
  branch.rotation.z = 0.65;

  const canopies: Array<[number, number, number, number, THREE.Material]> = [
    [0.25, 2.55, 0, 1.05, blossomMatA],
    [-0.78, 2.38, 0.15, 0.85, blossomMatB],
    [0.85, 2.25, -0.2, 0.78, blossomMatB],
    [-0.1, 3.05, -0.1, 0.76, blossomMatA],
  ];
  canopies.forEach(([cx, cy, cz, r, mat]) => {
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), mat);
    puff.scale.set(1.15, 0.72, 1.05);
    puff.position.set(cx, cy, cz);
    g.add(puff);
  });

  g.add(trunk, branch);
  g.scale.setScalar(scale);
  return g;
}

export function useStageFullscreen(rootRef: RefObject<HTMLDivElement | null>) {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      const active = document.fullscreenElement;
      if (!active && rootRef.current) {
        setIsExpanded(false);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setIsExpanded(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [rootRef]);

  const toggleExpand = useCallback(() => {
    const next = !isExpanded;
    setIsExpanded(next);
    const el = rootRef.current;
    if (typeof document !== "undefined" && el) {
      if (next && !document.fullscreenElement && el.requestFullscreen) {
        void el.requestFullscreen().catch(() => {
          // CSS fixed theater fallback still applies cleanly
        });
      } else if (!next && document.fullscreenElement === el) {
        void document.exitFullscreen?.().catch(() => undefined);
      }
    }
  }, [isExpanded, rootRef]);

  return { isExpanded, toggleExpand };
}

export function disposeMaterialTextures(mat: THREE.Material) {
  const record = mat as unknown as Record<string, unknown>;
  const mapKeys = ["map", "emissiveMap", "alphaMap", "bumpMap", "normalMap"];
  for (const key of mapKeys) {
    const val = record[key];
    if (val instanceof THREE.Texture) {
      val.dispose();
    }
  }
  mat.dispose();
}

export function disposeThreeHierarchy(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = (mesh as { material?: THREE.Material | THREE.Material[] })
      .material;
    if (Array.isArray(mat)) {
      mat.forEach(disposeMaterialTextures);
    } else if (mat) {
      disposeMaterialTextures(mat);
    }
  });
}

export interface KanaTargetItem {
  kana: string;
  kata: string;
  romaji: string;
}

export const KANA_TARGET_POOL: KanaTargetItem[] = [
  { kana: "あ", kata: "ア", romaji: "a" },
  { kana: "い", kata: "イ", romaji: "i" },
  { kana: "う", kata: "ウ", romaji: "u" },
  { kana: "え", kata: "エ", romaji: "e" },
  { kana: "お", kata: "オ", romaji: "o" },
  { kana: "か", kata: "カ", romaji: "ka" },
  { kana: "き", kata: "キ", romaji: "ki" },
  { kana: "く", kata: "ク", romaji: "ku" },
  { kana: "け", kata: "ケ", romaji: "ke" },
  { kana: "こ", kata: "コ", romaji: "ko" },
  { kana: "さ", kata: "サ", romaji: "sa" },
  { kana: "し", kata: "シ", romaji: "shi" },
  { kana: "す", kata: "ス", romaji: "su" },
  { kana: "せ", kata: "セ", romaji: "se" },
  { kana: "そ", kata: "ソ", romaji: "so" },
  { kana: "た", kata: "タ", romaji: "ta" },
  { kana: "ち", kata: "チ", romaji: "chi" },
  { kana: "つ", kata: "ツ", romaji: "tsu" },
  { kana: "て", kata: "テ", romaji: "te" },
  { kana: "と", kata: "ト", romaji: "to" },
  { kana: "な", kata: "ナ", romaji: "na" },
  { kana: "に", kata: "ニ", romaji: "ni" },
  { kana: "ぬ", kata: "ヌ", romaji: "nu" },
  { kana: "ね", kata: "ネ", romaji: "ne" },
  { kana: "の", kata: "ノ", romaji: "no" },
  { kana: "は", kata: "ハ", romaji: "ha" },
  { kana: "ひ", kata: "ヒ", romaji: "hi" },
  { kana: "ふ", kata: "フ", romaji: "fu" },
  { kana: "へ", kata: "ヘ", romaji: "he" },
  { kana: "ほ", kata: "ホ", romaji: "ho" },
  { kana: "ま", kata: "マ", romaji: "ma" },
  { kana: "み", kata: "ミ", romaji: "mi" },
  { kana: "む", kata: "ム", romaji: "mu" },
  { kana: "め", kata: "メ", romaji: "me" },
  { kana: "も", kata: "モ", romaji: "mo" },
  { kana: "や", kata: "ヤ", romaji: "ya" },
  { kana: "ゆ", kata: "ユ", romaji: "yu" },
  { kana: "よ", kata: "ヨ", romaji: "yo" },
  { kana: "ら", kata: "ラ", romaji: "ra" },
  { kana: "り", kata: "リ", romaji: "ri" },
  { kana: "る", kata: "ル", romaji: "ru" },
  { kana: "れ", kata: "レ", romaji: "re" },
  { kana: "ろ", kata: "ロ", romaji: "ro" },
  { kana: "わ", kata: "ワ", romaji: "wa" },
  { kana: "を", kata: "ヲ", romaji: "wo" },
  { kana: "ん", kata: "ン", romaji: "n" },
];

export interface GateQuestion {
  id: string;
  tag: string;
  prompt: string;
  hintVi: string;
  options: [string, string, string];
  correctIdx: 0 | 1 | 2;
  speakText: string;
  explanationVi: string;
}

export const PARTICLE_GATE_QUESTIONS: GateQuestion[] = [
  {
    id: "pg-1",
    tag: "Trợ từ N5",
    prompt: "わたし（　）ベトナム人です。",
    hintVi: "Chủ ngữ của câu danh từ",
    options: ["は", "を", "で"],
    correctIdx: 0,
    speakText: "わたしはベトナム人です。",
    explanationVi: "Dùng は đánh dấu chủ đề của câu giới thiệu bản thân.",
  },
  {
    id: "pg-2",
    tag: "Trợ từ N5",
    prompt: "図書館（　）日本語を勉強します。",
    hintVi: "Địa điểm thực hiện hành động",
    options: ["に", "で", "を"],
    correctIdx: 1,
    speakText: "図書館で日本語を勉強します。",
    explanationVi: "Hành động diễn ra tích cực tại địa điểm luôn dùng trợ từ で.",
  },
  {
    id: "pg-3",
    tag: "Trợ từ N5",
    prompt: "あした京都（　）行きます。",
    hintVi: "Hướng di chuyển tới địa điểm",
    options: ["で", "へ", "を"],
    correctIdx: 1,
    speakText: "あした京都へ行きます。",
    explanationVi: "Động từ di chuyển 行きます / 来ます đi với へ (hoặc に) chỉ đích đến.",
  },
  {
    id: "pg-4",
    tag: "Trợ từ N5",
    prompt: "毎朝コーヒー（　）飲みます。",
    hintVi: "Tân ngữ trực tiếp chịu tác động",
    options: ["を", "が", "に"],
    correctIdx: 0,
    speakText: "毎朝コーヒーを飲みます。",
    explanationVi: "Tân ngữ trực tiếp của hành động uống 飲みます dùng trợ từ を.",
  },
  {
    id: "pg-5",
    tag: "Trợ từ N5",
    prompt: "机の上に本（　）あります。",
    hintVi: "Vật đang tồn tại trên bàn",
    options: ["を", "が", "で"],
    correctIdx: 1,
    speakText: "机の上に本があります。",
    explanationVi: "Động từ tồn tại あります / います đi với chủ thể が.",
  },
  {
    id: "pg-6",
    tag: "Trợ từ N4",
    prompt: "次の駅で電車（　）降ります。",
    hintVi: "Xuống khỏi phương tiện",
    options: ["に", "を", "で"],
    correctIdx: 1,
    speakText: "次の駅で電車を降ります。",
    explanationVi: "Lên xe dùng 電車に乗る, xuống xe luôn dùng 電車を降りる.",
  },
  {
    id: "pg-7",
    tag: "Tự/Tha N4",
    prompt: "風のせいでドア（　）あきました。",
    hintVi: "Cửa tự mở ra do gió",
    options: ["を", "が", "に"],
    correctIdx: 1,
    speakText: "風のせいでドアがあきました。",
    explanationVi: "あきます là Tự động từ chỉ trạng thái tự mở → đi với が.",
  },
  {
    id: "pg-8",
    tag: "Khả năng N4",
    prompt: "わたしは日本語（　）話せます。",
    hintVi: "Thể khả năng 話せる",
    options: ["を", "が", "へ"],
    correctIdx: 1,
    speakText: "わたしは日本語が話せます。",
    explanationVi: "Động từ thể Khả năng (話せます) ưu tiên trợ từ が thay cho を.",
  },
  {
    id: "pg-9",
    tag: "Trợ từ N5",
    prompt: "新幹線（　）東京へ行きます。",
    hintVi: "Phương tiện di chuyển",
    options: ["で", "に", "を"],
    correctIdx: 0,
    speakText: "新幹線で東京へ行きます。",
    explanationVi: "Dùng で đứng sau tên phương tiện để chỉ cách thức đi lại.",
  },
  {
    id: "pg-10",
    tag: "Trợ từ N5",
    prompt: "六時半（　）起きます。",
    hintVi: "Mốc thời gian cụ thể",
    options: ["に", "で", "は"],
    correctIdx: 0,
    speakText: "六時半に起きます。",
    explanationVi: "Dùng に sau giờ giấc cụ thể (6h30, thứ Hai...).",
  },
  {
    id: "pg-11",
    tag: "Sở thích N5",
    prompt: "わたしは料理（　）好きです。",
    hintVi: "Tính từ chỉ sở thích 好き",
    options: ["を", "が", "で"],
    correctIdx: 1,
    speakText: "わたしは料理が好きです。",
    explanationVi: "Tính từ sở thích / năng lực (好き・上手・わかる) luôn đi với が.",
  },
  {
    id: "pg-12",
    tag: "Ngữ pháp N3",
    prompt: "雨（　）かかわらず、試合は行われた。",
    hintVi: "Bất chấp trời mưa",
    options: ["に", "を", "で"],
    correctIdx: 0,
    speakText: "雨にもかかわらず、試合は行われた。",
    explanationVi: "Cấu trúc cố định ～にもかかわらず (mặc dù / bất chấp).",
  },
];

export function buildVocabGateQuestions(items: Vocabulary[]): GateQuestion[] {
  if (items.length < 4) return PARTICLE_GATE_QUESTIONS;
  const result: GateQuestion[] = [];
  for (let i = 0; i < Math.min(items.length, 24); i += 1) {
    const target = items[i];
    const distractors: Vocabulary[] = [];
    for (let k = 1; k < items.length && distractors.length < 2; k += 1) {
      const cand = items[(i + k * 5) % items.length];
      if (
        cand.id !== target.id &&
        cand.meaningVi !== target.meaningVi &&
        !distractors.some((d) => d.word === cand.word)
      ) {
        distractors.push(cand);
      }
    }
    if (distractors.length < 2) continue;
    const shift = (i % 3) as 0 | 1 | 2;
    const pool = [target.word, distractors[0].word, distractors[1].word];
    const rotated: [string, string, string] = [
      pool[(3 - shift) % 3],
      pool[(4 - shift) % 3],
      pool[(5 - shift) % 3],
    ];
    const correctIdx = rotated.indexOf(target.word) as 0 | 1 | 2;
    result.push({
      id: `vg-${target.id}`,
      tag: `Từ vựng ${target.level}`,
      prompt: target.meaningVi,
      hintVi: `Cách đọc: ${target.reading}`,
      options: rotated,
      correctIdx,
      speakText: target.reading || target.word,
      explanationVi: `${target.word} (${target.reading}) = ${target.meaningVi}`,
    });
  }
  return result.length >= 4 ? result : PARTICLE_GATE_QUESTIONS;
}
