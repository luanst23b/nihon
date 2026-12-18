"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getOptimalGamePixelRatio } from "@/components/games/webgl-game-helpers";
import { getRouteAtmosphere } from "@/lib/route-atmosphere";
import { cn } from "@/lib/utils";

const SKY_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

const SKY_FRAG = `
precision highp float;
uniform float uProgress;
uniform float uTime;
uniform vec3 uRouteTint;
varying vec2 vUv;

void main() {
  // Act I: Dusk & Dawn Twilight over Mt. Fuji & Lake Kawaguchi
  vec3 fujiTop = vec3(0.055, 0.088, 0.175);
  vec3 fujiBot = vec3(0.36, 0.21, 0.27);

  // Act II: Cherry Blossom & Senbon Torii Valley
  vec3 toriiTop = vec3(0.085, 0.082, 0.175);
  vec3 toriiBot = vec3(0.38, 0.19, 0.26);

  // Act III: Kyoto Evening & Arashiyama Bamboo Mist
  vec3 kyotoTop = vec3(0.048, 0.092, 0.135);
  vec3 kyotoBot = vec3(0.14, 0.23, 0.24);

  // Act IV: Warm Washitsu Shoji Sanctuary Night
  vec3 shojiTop = vec3(0.068, 0.058, 0.102);
  vec3 shojiBot = vec3(0.24, 0.16, 0.13);

  float t1 = smoothstep(0.18, 0.46, uProgress);
  float t2 = smoothstep(0.46, 0.75, uProgress);
  float t3 = smoothstep(0.75, 0.98, uProgress);

  vec3 topCol = mix(fujiTop, toriiTop, t1);
  topCol = mix(topCol, kyotoTop, t2);
  topCol = mix(topCol, shojiTop, t3);

  vec3 botCol = mix(fujiBot, toriiBot, t1);
  botCol = mix(botCol, kyotoBot, t2);
  botCol = mix(botCol, shojiBot, t3);

  // Gentle route motif coloring without washing contrast
  topCol = mix(topCol, uRouteTint * 0.22, 0.18);
  botCol = mix(botCol, uRouteTint * 0.42, 0.14);

  float grad = pow(clamp(vUv.y, 0.0, 1.0), 0.74);
  vec3 col = mix(botCol, topCol, grad);

  // Warm Akane sunrise horizon glow + soft rising sun disc behind Mt. Fuji
  float sunBand = exp(-pow((vUv.y - 0.34) * 3.8, 2.0)) * exp(-pow((vUv.x - 0.60) * 1.9, 2.0));
  col += vec3(0.96, 0.58, 0.38) * sunBand * (0.34 - 0.14 * t2);

  float discDist = length((vUv - vec2(0.62, 0.54)) * vec2(1.6, 1.0));
  float sunDisc = (1.0 - smoothstep(0.055, 0.085, discDist)) * (1.0 - smoothstep(0.42, 0.85, uProgress));
  col += vec3(1.0, 0.84, 0.68) * sunDisc * 0.55;

  // Left-side twilight vignette keeps editorial text clean & high-contrast
  float leftCalm = smoothstep(0.62, 0.08, vUv.x);
  col = mix(col, vec3(0.042, 0.062, 0.125), leftCalm * 0.45);

  col += 0.008 * sin(uTime * 0.4 + vUv.y * 5.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

function createMtFujiTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep misty indigo-basalt lower mountain body
    const bodyGrad = ctx.createLinearGradient(0, 0, 0, h);
    bodyGrad.addColorStop(0.0, "#f9f3eb");
    bodyGrad.addColorStop(0.24, "#e8eff7");
    bodyGrad.addColorStop(0.36, "#465878");
    bodyGrad.addColorStop(0.65, "#24324d");
    bodyGrad.addColorStop(1.0, "#121a2d");
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(0, 0, w, h);

    // Paint natural serrated snow cap ribbons descending Mt. Fuji ridges
    ctx.fillStyle = "#f9f5ef";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, 56);
    const teeth = 18;
    for (let i = teeth; i >= 0; i -= 1) {
      const tx = (i / teeth) * w;
      const valley = i % 2 === 0 ? 52 + ((i * 19) % 26) : 84 + ((i * 23) % 34);
      ctx.lineTo(tx, valley);
    }
    ctx.closePath();
    ctx.fill();

    // Subtle soft rose-peach Akafuji sunrise tint on the eastern slope
    const warmWash = ctx.createLinearGradient(w * 0.35, 0, w, h * 0.7);
    warmWash.addColorStop(0, "rgba(255, 196, 172, 0)");
    warmWash.addColorStop(0.55, "rgba(255, 172, 148, 0.28)");
    warmWash.addColorStop(1, "rgba(180, 96, 108, 0)");
    ctx.fillStyle = warmWash;
    ctx.fillRect(0, 0, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createMachiyaFacadeTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 192;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Dark charred-cedar Yakisugi facade
    ctx.fillStyle = "#1d1715";
    ctx.fillRect(0, 0, w, h);

    // Lower floor warm backlit Shoji Koshi lattice doorway
    const doorGrad = ctx.createLinearGradient(16, 104, 16, 180);
    doorGrad.addColorStop(0, "#ffe4ad");
    doorGrad.addColorStop(1, "#ffba68");
    ctx.fillStyle = doorGrad;
    ctx.fillRect(18, 106, 92, 74);

    // Upper floor warm paper window
    ctx.fillStyle = "rgba(255, 224, 162, 0.88)";
    ctx.fillRect(24, 24, 80, 44);

    // Vertical cedar Koshi lattice strips across windows
    ctx.fillStyle = "#221814";
    for (let x = 22; x < 108; x += 10) {
      ctx.fillRect(x, 22, 3, 48);
      ctx.fillRect(x, 104, 3, 78);
    }
    ctx.fillRect(16, 44, 96, 4);
    ctx.fillRect(16, 142, 96, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createShojiScreenTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const paper = ctx.createLinearGradient(0, 0, 0, h);
    paper.addColorStop(0, "#fdf2da");
    paper.addColorStop(0.55, "#f7deb0");
    paper.addColorStop(1, "#e7be80");
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#3a2519";
    ctx.fillRect(0, 0, w, 8);
    ctx.fillRect(0, h - 10, w, 10);
    ctx.fillRect(0, 0, 8, h);
    ctx.fillRect(w - 8, 0, 8, h);

    for (let y = 38; y < h - 14; y += 34) {
      ctx.fillRect(0, y, w, 4);
    }
    for (let x = 32; x < w - 12; x += 32) {
      ctx.fillRect(x, 0, 4, h);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSakuraCanopyTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const clusters: [number, number, number, string][] = [
      [128, 126, 84, "rgba(255, 218, 229, 0.72)"],
      [82, 140, 62, "rgba(255, 198, 216, 0.65)"],
      [172, 138, 60, "rgba(255, 224, 234, 0.65)"],
      [110, 92, 54, "rgba(255, 236, 241, 0.70)"],
      [154, 102, 48, "rgba(248, 178, 200, 0.60)"],
    ];
    for (const [cx, cy, r, fill] of clusters) {
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
      g.addColorStop(0, fill);
      g.addColorStop(0.55, fill.replace(/[\d.]+\)$/, "0.34)"));
      g.addColorStop(1, "rgba(255, 210, 224, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMistCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 118);
    g.addColorStop(0, "rgba(255, 244, 235, 0.42)");
    g.addColorStop(0.5, "rgba(232, 228, 242, 0.16)");
    g.addColorStop(1, "rgba(232, 228, 242, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildMtFujiMesh(fujiTex: THREE.Texture): {
  group: THREE.Group;
  dispose: () => void;
} {
  const group = new THREE.Group();
  const points: THREE.Vector2[] = [];
  const segs = 14;
  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs; // 0 = summit crater, 1 = broad foot
    const r = 0.92 + 7.4 * Math.pow(t, 1.48);
    const y = (1 - t) * 5.0;
    points.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(points, 36);
  const mat = new THREE.MeshStandardMaterial({
    map: fujiTex,
    emissiveMap: fujiTex,
    emissive: new THREE.Color("#dde8f8"),
    emissiveIntensity: 0.56,
    roughness: 0.82,
    metalness: 0.04,
  });
  const mesh = new THREE.Mesh(geo, mat);
  group.add(mesh);

  return {
    group,
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

function buildToriiGate(
  scale: number,
  mats: {
    vermilion: THREE.Material;
    charcoal: THREE.Material;
    gold: THREE.Material;
    lanternPaper: THREE.Material;
  },
  withLanterns = true
): { group: THREE.Group; lanterns: THREE.Group[] } {
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  const pillarGeo = new THREE.CylinderGeometry(0.115, 0.145, 3.3, 12);
  const leftPillar = new THREE.Mesh(pillarGeo, mats.vermilion);
  leftPillar.position.set(-1.12, 1.65, 0);
  leftPillar.rotation.z = -0.045;
  const rightPillar = new THREE.Mesh(pillarGeo, mats.vermilion);
  rightPillar.position.set(1.12, 1.65, 0);
  rightPillar.rotation.z = 0.045;

  // Black granite plinths (Kamebara)
  const plinthGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.36, 12);
  const leftPlinth = new THREE.Mesh(plinthGeo, mats.charcoal);
  leftPlinth.position.set(-1.18, 0.18, 0);
  const rightPlinth = new THREE.Mesh(plinthGeo, mats.charcoal);
  rightPlinth.position.set(1.18, 0.18, 0);

  // Lower horizontal beam (Nuki) extending slightly beyond pillars
  const nuki = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.15, 0.14), mats.vermilion);
  nuki.position.set(0, 2.55, 0);

  // Upper vermilion lintel (Shimaki)
  const shimaki = new THREE.Mesh(new THREE.BoxGeometry(3.48, 0.18, 0.20), mats.vermilion);
  shimaki.position.set(0, 3.16, 0);

  // Sweeping black top cap (Kasagi) + upturned end horns (Soribashi)
  const kasagi = new THREE.Mesh(new THREE.BoxGeometry(3.78, 0.14, 0.27), mats.charcoal);
  kasagi.position.set(0, 3.30, 0);

  const hornGeo = new THREE.BoxGeometry(0.46, 0.13, 0.27);
  const leftHorn = new THREE.Mesh(hornGeo, mats.charcoal);
  leftHorn.position.set(-1.96, 3.36, 0);
  leftHorn.rotation.z = -0.22;
  const rightHorn = new THREE.Mesh(hornGeo, mats.charcoal);
  rightHorn.position.set(1.96, 3.36, 0);
  rightHorn.rotation.z = 0.22;

  // Central plaque (Gakuzuka)
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.18), mats.charcoal);
  plaque.position.set(0, 2.86, 0.04);
  const plaqueInner = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.20), mats.gold);
  plaqueInner.position.set(0, 2.86, 0.05);

  g.add(
    leftPillar,
    rightPillar,
    leftPlinth,
    rightPlinth,
    nuki,
    shimaki,
    kasagi,
    leftHorn,
    rightHorn,
    plaque,
    plaqueInner
  );

  const lanterns: THREE.Group[] = [];
  if (withLanterns) {
    for (const lx of [-0.66, 0.66]) {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 2.48, 0.05);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 6), mats.charcoal);
      cord.position.y = -0.14;
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.34, 12),
        mats.lanternPaper
      );
      body.position.y = -0.40;
      const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.045, 12), mats.charcoal);
      capTop.position.y = -0.23;
      const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.045, 12), mats.charcoal);
      capBot.position.y = -0.57;
      lGroup.add(cord, body, capTop, capBot);
      g.add(lGroup);
      lanterns.push(lGroup);
    }
  }

  return { group: g, lanterns };
}

function buildFiveStoryPagoda(mats: {
  vermilion: THREE.Material;
  roofTile: THREE.Material;
  gold: THREE.Material;
  lanternPaper: THREE.Material;
  rock: THREE.Material;
}): THREE.Group {
  const pagoda = new THREE.Group();

  // Stone foundation platform
  const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.42, 2.3), mats.rock);
  basePlinth.position.y = 0.21;
  pagoda.add(basePlinth);

  const stories = 5;
  let yCursor = 0.42;
  for (let s = 0; s < stories; s += 1) {
    const shrink = 1 - s * 0.11;
    const coreW = 1.24 * shrink;
    const storyH = 0.72;

    const core = new THREE.Mesh(new THREE.BoxGeometry(coreW, storyH, coreW), mats.vermilion);
    core.position.y = yCursor + storyH * 0.5;
    pagoda.add(core);

    // Warm paper lantern window slits on each story
    const winW = coreW * 0.44;
    const winH = storyH * 0.52;
    const win = new THREE.Mesh(
      new THREE.BoxGeometry(winW, winH, coreW + 0.03),
      mats.lanternPaper
    );
    win.position.y = yCursor + storyH * 0.5;
    const winSide = new THREE.Mesh(
      new THREE.BoxGeometry(coreW + 0.03, winH, winW),
      mats.lanternPaper
    );
    winSide.position.y = yCursor + storyH * 0.5;
    pagoda.add(win, winSide);

    // Sweeping four-sided Kawara tiled eave roof
    const eaveRadius = (1.38 - s * 0.13) * Math.SQRT1_2 * 1.48;
    const eave = new THREE.Mesh(
      new THREE.ConeGeometry(eaveRadius, 0.34, 4),
      mats.roofTile
    );
    eave.rotation.y = Math.PI * 0.25;
    eave.position.y = yCursor + storyH + 0.10;
    pagoda.add(eave);

    // Subtle vermilion underside trim ring
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(coreW * 1.45, 0.06, coreW * 1.45),
      mats.vermilion
    );
    trim.position.y = yCursor + storyH - 0.02;
    pagoda.add(trim);

    yCursor += storyH + 0.14;
  }

  // Golden copper Sorin pinnacle spire on apex
  const sorinY = yCursor + 0.55;
  const spireShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.08, 1.35, 10),
    mats.gold
  );
  spireShaft.position.y = sorinY;
  pagoda.add(spireShaft);

  for (let r = 0; r < 4; r += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.14 - r * 0.02, 0.018, 8, 20),
      mats.gold
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = yCursor + 0.22 + r * 0.18;
    pagoda.add(ring);
  }

  return pagoda;
}

function buildStoneLantern(mats: {
  rock: THREE.Material;
  roofTile: THREE.Material;
  lanternPaper: THREE.Material;
}): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.22, 6), mats.rock);
  base.position.y = 0.11;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.65, 8), mats.rock);
  shaft.position.y = 0.54;
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.24), mats.lanternPaper);
  box.position.y = 0.96;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.22, 6), mats.roofTile);
  cap.position.y = 1.18;
  g.add(base, shaft, box, cap);
  return g;
}

function buildOrigamiCraneMesh(material: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.40, 4), material);
  body.rotation.x = Math.PI * 0.5;
  const wingGeo = new THREE.BufferGeometry();
  const verts = new Float32Array([
    0, 0, 0.08,
    0.44, 0.14, -0.05,
    0, 0, -0.14,
    0, 0, 0.08,
    -0.44, 0.14, -0.05,
    0, 0, -0.14,
  ]);
  wingGeo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
  wingGeo.computeVertexNormals();
  const wings = new THREE.Mesh(wingGeo, material);
  group.add(body, wings);
  return group;
}

/**
 * Authentic 3D Japan Scenery Backdrop:
 * Fixed fullscreen behind every route, transitioning across:
 * 1. Mt. Fuji, Chureito Five-Story Pagoda, Lake Kawaguchi & Shrine Torii
 * 2. Senbon Torii Alley, Stone Toro Lanterns & Drifting Sakura Blossoms
 * 3. Kyoto Wooden Machiya Rowhouses & Arashiyama Bamboo Grove
 * 4. Quiet Washitsu Shoji Study Sanctuary
 */
export function HaruFullWeb3DBackdrop({
  pathname,
  enabled = true,
  className,
}: {
  pathname: string;
  enabled?: boolean;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    isHome: pathname === "/" || pathname === "",
    routeTint: new THREE.Color("#c9372c"),
    crystalTint: new THREE.Color("#e6b84c"),
    pulse: 0,
  });

  useEffect(() => {
    const atmo = getRouteAtmosphere(pathname);
    stateRef.current.isHome = pathname === "/" || pathname === "";
    stateRef.current.routeTint.set(atmo.accentHex);
    stateRef.current.crystalTint.set(atmo.crystalHex);
    stateRef.current.pulse = 1;
  }, [pathname]);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const container = hostRef.current;
    if (!container) return;

    const motionScale = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      ? 0.25
      : 1.0;
    const isAutomated = typeof navigator !== "undefined" && Boolean(navigator.webdriver);
    let cancelled = false;
    let teardown: (() => void) | null = null;

    const bootTimer = window.setTimeout(() => {
      if (cancelled) return;
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: false,
          antialias: !isAutomated,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const w0 = Math.max(1, container.clientWidth);
      const h0 = Math.max(1, container.clientHeight);
      const pr = getOptimalGamePixelRatio(renderer);
      const isSoftwareGl = pr < 1 || isAutomated;
      renderer.setPixelRatio(isSoftwareGl ? 0.5 : Math.min(pr, 1.45));
      renderer.setSize(w0, h0, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // 1. Sky Dome Shader Pass
      const bgScene = new THREE.Scene();
      const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const skyUniforms = {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uRouteTint: { value: stateRef.current.routeTint.clone() },
      };
      const skyMat = new THREE.ShaderMaterial({
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        uniforms: skyUniforms,
        depthWrite: false,
      });
      const skyQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat);
      bgScene.add(skyQuad);

      // 2. Main 3D Japanese World
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2("#141b2c", 0.012);
      const camera = new THREE.PerspectiveCamera(44, w0 / h0, 0.1, 140);
      camera.position.set(0, 0.45, 9.5);

      const hemiLight = new THREE.HemisphereLight("#ffdfc4", "#10192b", 0.85);
      const sunLight = new THREE.DirectionalLight("#ffd9b3", 2.25);
      sunLight.position.set(9, 5.5, -6);
      const rimLight = new THREE.DirectionalLight("#8aa8df", 0.78);
      rimLight.position.set(-7, 4, 5);
      scene.add(hemiLight, sunLight, rimLight);

      // Shared Authentic Japanese Architecture Materials
      const sharedMats = {
        vermilion: new THREE.MeshStandardMaterial({
          color: "#be2e25",
          roughness: 0.48,
          metalness: 0.08,
        }),
        charcoal: new THREE.MeshStandardMaterial({
          color: "#1a1f28",
          roughness: 0.55,
          metalness: 0.15,
        }),
        roofTile: new THREE.MeshStandardMaterial({
          color: "#1e2736",
          roughness: 0.65,
          metalness: 0.18,
        }),
        gold: new THREE.MeshStandardMaterial({
          color: "#e6b84c",
          emissive: "#b57d1e",
          emissiveIntensity: 0.25,
          metalness: 0.76,
          roughness: 0.24,
        }),
        lanternPaper: new THREE.MeshStandardMaterial({
          color: "#ffe8bc",
          emissive: "#ffaf52",
          emissiveIntensity: 1.05,
          roughness: 0.6,
        }),
        rock: new THREE.MeshStandardMaterial({
          color: "#384252",
          roughness: 0.92,
        }),
        bark: new THREE.MeshStandardMaterial({
          color: "#221818",
          roughness: 0.88,
        }),
        bamboo: new THREE.MeshStandardMaterial({
          color: "#2e5f44",
          emissive: "#153323",
          emissiveIntensity: 0.22,
          roughness: 0.45,
        }),
      };

      // Twilight Stars (gentle upper zenith shimmer)
      const starCount = isSoftwareGl ? 120 : 320;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i += 1) {
        starPos[i * 3] = (Math.random() - 0.5) * 44;
        starPos[i * 3 + 1] = 2.5 + Math.random() * 14;
        starPos[i * 3 + 2] = -12 - Math.random() * 26;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({
        color: "#fdf6e8",
        size: 0.07,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      // ACT I: Mt. Fuji + Lake Kawaguchi + Chureito Pagoda + Shrine Torii
      const fujiTex = createMtFujiTexture();
      const fujiObj = buildMtFujiMesh(fujiTex);
      fujiObj.group.position.set(0.45, -2.28, -14.2);
      scene.add(fujiObj.group);

      // Hakone / Fuji flanking distant silhouettes
      const hillGeo = new THREE.ConeGeometry(6.5, 2.5, 20);
      const hillMat = new THREE.MeshStandardMaterial({ color: "#151f33", roughness: 0.92 });
      const leftHill = new THREE.Mesh(hillGeo, hillMat);
      leftHill.position.set(-7.6, -2.35, -18.5);
      const rightHill = new THREE.Mesh(hillGeo, hillMat);
      rightHill.position.set(9.8, -2.25, -16.8);
      scene.add(leftHill, rightHill);

      // Mirror Lake Kawaguchi Plane
      const lakeGeo = new THREE.PlaneGeometry(46, 36);
      const lakeMat = new THREE.MeshStandardMaterial({
        color: "#111b2e",
        roughness: 0.22,
        metalness: 0.65,
      });
      const lake = new THREE.Mesh(lakeGeo, lakeMat);
      lake.rotation.x = -Math.PI * 0.5;
      lake.position.set(0, -2.28, -8);
      scene.add(lake);

      // Subtle golden sun reflection strip on the lake surface
      const shimmerGeo = new THREE.PlaneGeometry(2.6, 15);
      const shimmerMat = new THREE.MeshBasicMaterial({
        color: "#ffbe7a",
        transparent: true,
        opacity: 0.16,
      });
      const lakeShimmer = new THREE.Mesh(shimmerGeo, shimmerMat);
      lakeShimmer.rotation.x = -Math.PI * 0.5;
      lakeShimmer.position.set(3.2, -2.26, -6.5);
      scene.add(lakeShimmer);

      // Mist ribbons wrapping Fuji waist
      const mistTex = createMistCloudTexture();
      const mistMat = new THREE.SpriteMaterial({
        map: mistTex,
        color: "#ffdcca",
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
      });
      const mistSprites: { sp: THREE.Sprite; bx: number; phase: number }[] = [];
      for (let i = 0; i < (isSoftwareGl ? 6 : 12); i += 1) {
        const sp = new THREE.Sprite(mistMat);
        const bx = -3.5 + i * 1.45;
        sp.position.set(bx, -1.05 + (i % 3) * 0.38, -10.5 - (i % 4) * 1.2);
        sp.scale.set(5.2, 1.5, 1);
        scene.add(sp);
        mistSprites.push({ sp, bx, phase: i * 0.85 });
      }

      // Chureito Five-Story Vermilion Pagoda on the right ridge overlooking Fuji
      const pagoda = buildFiveStoryPagoda(sharedMats);
      pagoda.position.set(5.45, -2.26, -2.6);
      pagoda.rotation.y = -0.45;
      pagoda.scale.setScalar(1.06);
      scene.add(pagoda);

      // Hero Foreground Lake/Shrine Torii Gate with hanging glowing Chochin lanterns
      const heroTorii = buildToriiGate(0.92, sharedMats, true);
      heroTorii.group.position.set(2.75, -2.28, 1.95);
      heroTorii.group.rotation.y = -0.26;
      scene.add(heroTorii.group);

      // Framing Blossom Branches & Sakura Canopies (Soft pastel sakura puffs framing right)
      const sakuraTex = createSakuraCanopyTexture();
      const sakuraSpriteMat = new THREE.SpriteMaterial({
        map: sakuraTex,
        color: "#ffe6ee",
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
      });
      const canopyCoords: [number, number, number, number][] = [
        [5.9, 2.35, 2.4, 3.2],
        [4.95, 2.75, 2.1, 2.6],
        [6.3, 1.45, 1.8, 2.4],
        [3.3, 1.95, -1.2, 2.8],
        [6.2, 1.9, -4.6, 3.0],
        [-3.8, -0.85, -3.2, 2.4],
      ];
      for (const [sx, sy, sz, ss] of canopyCoords) {
        const sp = new THREE.Sprite(sakuraSpriteMat);
        sp.position.set(sx, sy, sz);
        sp.scale.set(ss * 1.25, ss * 0.92, 1);
        scene.add(sp);
      }

      // Gnarled right-top Sakura tree limb reaching cleanly into edge
      const branchGeo = new THREE.CylinderGeometry(0.06, 0.14, 3.2, 8);
      const sakuraBranch = new THREE.Mesh(branchGeo, sharedMats.bark);
      sakuraBranch.position.set(5.65, 2.4, 2.2);
      sakuraBranch.rotation.z = 1.15;
      scene.add(sakuraBranch);

      // ACT II: Senbon Torii Pathway + Glowing Stone Ishi-doro Lanterns
      const shrinePathGroup = new THREE.Group();
      const allHangingLanterns: THREE.Group[] = [...heroTorii.lanterns];
      for (let i = 0; i < 6; i += 1) {
        const smallTorii = buildToriiGate(0.68, sharedMats, i % 2 === 0);
        smallTorii.group.position.set(
          1.45 - Math.sin(i * 0.45) * 0.85,
          -2.28,
          -2.2 - i * 1.85
        );
        smallTorii.group.rotation.y = -0.15 + i * 0.04;
        shrinePathGroup.add(smallTorii.group);
        allHangingLanterns.push(...smallTorii.lanterns);

        const lantern = buildStoneLantern(sharedMats);
        lantern.position.set(i % 2 === 0 ? -0.35 : 3.2, -2.28, -1.4 - i * 1.9);
        shrinePathGroup.add(lantern);
      }
      scene.add(shrinePathGroup);

      // ACT III: Kyoto Machiya Townhouses & Arashiyama Emerald Bamboo Grove
      const kyotoGroup = new THREE.Group();
      kyotoGroup.position.set(0, -2.28, -15.5);
      const machiyaTex = createMachiyaFacadeTexture();
      const machiyaMat = new THREE.MeshStandardMaterial({
        map: machiyaTex,
        emissiveMap: machiyaTex,
        emissive: new THREE.Color("#ffb870"),
        emissiveIntensity: 0.42,
        roughness: 0.72,
      });

      const houseCount = isSoftwareGl ? 10 : 18;
      for (let i = 0; i < houseCount; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const hx = side * (3.15 + (i % 3) * 0.65);
        const hz = 1.0 - Math.floor(i / 2) * 1.95;
        const hw = 1.35 + (i % 2) * 0.35;
        const hh = 1.45 + (i % 3) * 0.25;

        const houseBody = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, 1.55), machiyaMat);
        houseBody.position.set(hx, hh * 0.5, hz);
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(hw * 0.92, 0.52, 4),
          sharedMats.roofTile
        );
        roof.rotation.y = Math.PI * 0.25;
        roof.position.set(hx, hh + 0.22, hz);
        kyotoGroup.add(houseBody, roof);
      }

      // Towering Arashiyama Bamboo Stalks gently framing left & right
      const bambooGeo = new THREE.CylinderGeometry(0.055, 0.075, 6.4, 7);
      const bambooCount = isSoftwareGl ? 14 : 26;
      const bambooStalks: { mesh: THREE.Mesh; phase: number }[] = [];
      for (let i = 0; i < bambooCount; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const bx = side * (4.1 + ((i * 0.87) % 3.2));
        const bz = 2.8 - ((i * 1.13) % 10.5);
        const bMesh = new THREE.Mesh(bambooGeo, sharedMats.bamboo);
        bMesh.position.set(bx, 2.9, bz);
        bMesh.rotation.z = side * -0.05;
        kyotoGroup.add(bMesh);
        bambooStalks.push({ mesh: bMesh, phase: i * 0.6 });
      }

      // Origami Tsuru Cranes gliding across Kyoto mist
      const craneMat = new THREE.MeshStandardMaterial({
        color: "#fdf6ec",
        emissive: "#d94b3b",
        emissiveIntensity: 0.14,
        side: THREE.DoubleSide,
      });
      const cranes: THREE.Group[] = [];
      for (let i = 0; i < 6; i += 1) {
        const c = buildOrigamiCraneMesh(craneMat);
        c.position.set(-1.5 + i * 1.05, 1.85 + (i % 3) * 0.5, 1.2 - i * 1.1);
        c.scale.setScalar(0.8);
        kyotoGroup.add(c);
        cranes.push(c);
      }
      scene.add(kyotoGroup);

      // ACT IV: Traditional Washitsu Shoji Sanctuary Room
      const sanctuaryGroup = new THREE.Group();
      sanctuaryGroup.position.set(0, 0, -28.5);
      const shojiTex = createShojiScreenTexture();
      const shojiPanelMat = new THREE.MeshStandardMaterial({
        map: shojiTex,
        emissiveMap: shojiTex,
        emissive: new THREE.Color("#ffd89b"),
        emissiveIntensity: 0.45,
        roughness: 0.65,
      });

      const leftScreen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.6, 2.8), shojiPanelMat);
      leftScreen.position.set(-3.6, 0.25, 1.4);
      leftScreen.rotation.y = 0.22;
      const rightScreen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.6, 2.8), shojiPanelMat);
      rightScreen.position.set(3.8, 0.25, 1.4);
      rightScreen.rotation.y = -0.22;
      const sillBeam = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.22, 2.4), sharedMats.bark);
      sillBeam.position.set(0, -1.75, 1.5);
      const lintelBeam = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.24, 2.4), sharedMats.bark);
      lintelBeam.position.set(0, 2.35, 1.5);

      // Traditional Washitsu Andon floor paper lantern + soaring cranes inside Shoji frame
      const andonGroup = new THREE.Group();
      andonGroup.position.set(2.35, -1.64, 1.15);
      const andonBase = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.10, 0.95), sharedMats.bark);
      andonBase.position.y = 0.05;
      const andonShade = new THREE.Mesh(new THREE.BoxGeometry(0.70, 1.45, 0.70), sharedMats.lanternPaper);
      andonShade.position.y = 0.82;
      const andonCap = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.09, 0.84), sharedMats.bark);
      andonCap.position.y = 1.58;
      andonGroup.add(andonBase, andonShade, andonCap);
      for (const [px, pz] of [
        [-0.36, -0.36],
        [0.36, -0.36],
        [-0.36, 0.36],
        [0.36, 0.36],
      ]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.56, 0.06), sharedMats.bark);
        post.position.set(px, 0.82, pz);
        andonGroup.add(post);
      }

      const shojiCraneA = buildOrigamiCraneMesh(craneMat);
      shojiCraneA.position.set(1.35, 0.95, 0.8);
      shojiCraneA.scale.setScalar(1.05);
      const shojiCraneB = buildOrigamiCraneMesh(craneMat);
      shojiCraneB.position.set(3.05, 1.28, 0.4);
      shojiCraneB.scale.setScalar(0.88);

      sanctuaryGroup.add(
        leftScreen,
        rightScreen,
        sillBeam,
        lintelBeam,
        andonGroup,
        shojiCraneA,
        shojiCraneB
      );
      scene.add(sanctuaryGroup);

      // Drifting 3D Sakura Petals across ALL heights & routes (InstancedMesh)
      const petalCount = isSoftwareGl ? 96 : 210;
      const petalShape = new THREE.Shape();
      petalShape.moveTo(0, -0.075);
      petalShape.quadraticCurveTo(0.055, -0.01, 0.032, 0.065);
      petalShape.lineTo(0, 0.042);
      petalShape.lineTo(-0.032, 0.065);
      petalShape.quadraticCurveTo(-0.055, -0.01, 0, -0.075);
      const petalGeo = new THREE.ShapeGeometry(petalShape);
      const petalMat = new THREE.MeshBasicMaterial({
        color: "#ffd6e3",
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const petalsMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
      const petalSeeds = Array.from({ length: petalCount }, (_, idx) => ({
        x: ((idx * 1.73) % 16) - 6.5,
        y: ((idx * 0.91) % 7.5) - 2.2,
        z: 5.5 - ((idx * 1.37) % 32),
        speed: 0.35 + (idx % 5) * 0.12,
        drift: 0.45 + (idx % 4) * 0.16,
        phase: idx * 0.77,
      }));
      scene.add(petalsMesh);
      const pDummy = new THREE.Object3D();

      const pointer = { x: 0.5, y: 0.5 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.x = Math.min(1, Math.max(0, e.clientX / Math.max(1, window.innerWidth)));
        pointer.y = 1 - Math.min(1, Math.max(0, e.clientY / Math.max(1, window.innerHeight)));
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const resize = () => {
        const nw = Math.max(1, container.clientWidth);
        const nh = Math.max(1, container.clientHeight);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh, false);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(container);

      let smoothP = 0;
      let rafId = 0;
      let lastTime = performance.now();
      const startClock = lastTime;
      const minFrameMs = isSoftwareGl ? 115 : 0;

      const animate = (now: number) => {
        rafId = requestAnimationFrame(animate);
        if (document.hidden) {
          lastTime = now;
          return;
        }
        if (minFrameMs > 0 && now - lastTime < minFrameMs) return;

        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        const elapsed = (now - startClock) * 0.001;
        const st = stateRef.current;

        let rawP = 0.08;
        if (st.isHome) {
          const heroTrack = document.getElementById("haru-sky-flight-track");
          if (heroTrack) {
            const rect = heroTrack.getBoundingClientRect();
            const travel = Math.max(1, heroTrack.offsetHeight - window.innerHeight);
            rawP = Math.min(1, Math.max(0, -rect.top / travel));
          } else {
            rawP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
          }
        } else {
          const docTravel = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const scrollFrac = Math.min(1, Math.max(0, window.scrollY / docTravel));
          rawP = 0.06 + scrollFrac * 0.56;
        }

        smoothP += (rawP - smoothP) * Math.min(1, dt * 8.0);
        st.pulse = Math.max(0, st.pulse - dt * 1.1);

        skyUniforms.uRouteTint.value.lerp(st.routeTint, Math.min(1, dt * 3.0));
        skyUniforms.uProgress.value = smoothP;
        skyUniforms.uTime.value = elapsed;

        // Glide straight from Kawaguchi Lake & Pagoda through Senbon Torii into Kyoto & Sanctuary
        const camZ = 9.5 - smoothP * 33.4;
        const camY =
          0.38 +
          Math.sin(smoothP * Math.PI) * 0.48 -
          Math.max(0, smoothP - 0.65) * 0.6;
        const camX =
          (pointer.x - 0.5) * 0.58 -
          Math.sin(smoothP * Math.PI * 1.15) * 0.38;
        camera.position.set(camX, camY + (pointer.y - 0.5) * 0.25, camZ);
        camera.lookAt(
          1.35 * (1 - smoothP) + 0.45 * smoothP,
          -0.25 + smoothP * 0.15,
          camZ - 12
        );

        // Keep Mt. Fuji majestic in distant horizon on Sanctuary finale too
        fujiObj.group.position.z = -14.2 - smoothP * 24.5;
        fujiObj.group.visible = true;

        starMat.opacity = Math.max(0.08, 0.48 - smoothP * 0.35);

        for (const m of mistSprites) {
          m.sp.position.x =
            m.bx + Math.sin(elapsed * 0.25 * motionScale + m.phase) * 0.55;
        }

        for (let i = 0; i < allHangingLanterns.length; i += 1) {
          allHangingLanterns[i].rotation.z =
            Math.sin(elapsed * 1.8 * motionScale + i) * 0.05;
        }

        kyotoGroup.visible = smoothP > 0.22;
        for (const b of bambooStalks) {
          b.mesh.rotation.x = Math.sin(elapsed * 1.1 * motionScale + b.phase) * 0.025;
        }
        for (let i = 0; i < cranes.length; i += 1) {
          cranes[i].position.y =
            1.85 + (i % 3) * 0.5 + Math.sin(elapsed * 1.3 * motionScale + i) * 0.16;
          cranes[i].rotation.y = Math.sin(elapsed * 0.45 * motionScale + i) * 0.45;
        }

        sanctuaryGroup.visible = smoothP > 0.72;
        shojiCraneA.position.y = 0.95 + Math.sin(elapsed * 1.15 * motionScale) * 0.12;
        shojiCraneA.rotation.y = Math.sin(elapsed * 0.5 * motionScale) * 0.35;
        shojiCraneB.position.y = 1.28 + Math.cos(elapsed * 1.25 * motionScale) * 0.11;
        shojiCraneB.rotation.y = -Math.sin(elapsed * 0.45 * motionScale) * 0.4;

        // Animate drifting cherry blossom petals
        for (let i = 0; i < petalCount; i += 1) {
          const s = petalSeeds[i];
          const fall = ((elapsed * s.speed * motionScale + s.phase) % 7.5);
          const py = 5.0 - fall;
          const px = s.x - ((elapsed * 0.28 * s.drift * motionScale + s.phase) % 14) + 5;
          pDummy.position.set(
            px,
            py,
            s.z - smoothP * 24
          );
          pDummy.rotation.set(
            elapsed * 1.2 * motionScale + s.phase,
            elapsed * 1.7 * motionScale + s.phase,
            Math.sin(elapsed + s.phase) * 0.6
          );
          pDummy.updateMatrix();
          petalsMesh.setMatrixAt(i, pDummy.matrix);
        }
        petalsMesh.instanceMatrix.needsUpdate = true;

        renderer.autoClear = false;
        renderer.clear();
        renderer.render(bgScene, bgCam);
        renderer.clearDepth();
        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(animate);

      teardown = () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
        window.removeEventListener("pointermove", onPointerMove);

        // Dispose shared geometry & materials created inside scene
        skyQuad.geometry.dispose();
        skyMat.dispose();
        starGeo.dispose();
        starMat.dispose();
        fujiObj.dispose();
        fujiTex.dispose();
        hillGeo.dispose();
        hillMat.dispose();
        lakeGeo.dispose();
        lakeMat.dispose();
        shimmerGeo.dispose();
        shimmerMat.dispose();
        mistTex.dispose();
        mistMat.dispose();
        sakuraTex.dispose();
        sakuraSpriteMat.dispose();
        branchGeo.dispose();
        machiyaTex.dispose();
        machiyaMat.dispose();
        bambooGeo.dispose();
        craneMat.dispose();
        shojiTex.dispose();
        shojiPanelMat.dispose();
        petalGeo.dispose();
        petalMat.dispose();

        Object.values(sharedMats).forEach((m) => m.dispose());
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
          }
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }, 220);

    return () => {
      cancelled = true;
      window.clearTimeout(bootTimer);
      teardown?.();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0e1524]",
        className
      )}
    >
      <div ref={hostRef} className="h-full w-full" />
      {/* Gentle ink-scrim overlay on the left side keeps transparent UI text sharp over sunset/blossoms */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 14, 24, 0.56) 0%, rgba(10, 14, 24, 0.28) 48%, rgba(10, 14, 24, 0.08) 100%)",
        }}
      />
    </div>
  );
}
