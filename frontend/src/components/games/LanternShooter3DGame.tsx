"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { toHiragana, toKatakana, toRomaji } from "wanakana";
import {
  Crosshair,
  Flame,
  Heart,
  Keyboard,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { playGameSfx } from "@/lib/game-sfx";
import { speakJapanese } from "@/lib/japanese";
import type { Vocabulary } from "@/types";
import {
  buildScenographicTorii,
  buildStoneToroLantern,
  configureVibrantRenderer,
  createSkyBackdropPlane,
  detectWebGLSupport,
  disposeThreeHierarchy,
  drawRoundedCanvasRect,
  getOptimalGamePixelRatio,
  KANA_TARGET_POOL,
  makeCanvasTexture,
  makeRadialGlowTexture,
  useStageFullscreen,
} from "./webgl-game-helpers";
import { cn } from "@/lib/utils";

type LanternSubMode = "vocab" | "kana";

interface ActiveTargetHud {
  uid: number;
  jp: string;
  reading: string;
  romaji: string;
  meaningVi: string;
}

interface LanternEntity {
  uid: number;
  group: THREE.Group;
  jp: string;
  reading: string;
  romaji: string;
  meaningVi: string;
  speedY: number;
  swayOffset: number;
  baseX: number;
}

interface SparkEntity {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
}

interface BeamEntity {
  mesh: THREE.Mesh;
  life: number;
}

function buildLanternGroup(
  labelTop: string,
  labelSub: string,
  hue: "vermilion" | "gold" | "emerald",
  glowTex: THREE.Texture,
): THREE.Group {
  const group = new THREE.Group();

  const colors =
    hue === "vermilion"
      ? { body: 0xe34b3c, emissive: 0xa82518, rim: 0x1b1414, cardBorder: "#c9372c", glowTint: 0xff9375 }
      : hue === "gold"
        ? { body: 0xf0b23a, emissive: 0x9c6210, rim: 0x241c12, cardBorder: "#b8872f", glowTint: 0xffe094 }
        : { body: 0x299472, emissive: 0x12543e, rim: 0x13221c, cardBorder: "#1e6b52", glowTint: 0x7df0c4 };

  // Soft nocturnal warm lantern aura behind Chochin body
  const auraSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: colors.glowTint,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  auraSprite.scale.set(2.4, 2.4, 1);
  auraSprite.position.set(0, 0.05, -0.2);
  group.add(auraSprite);

  // Ribbed Chochin paper lantern ovoid body
  const bodyGeo = new THREE.SphereGeometry(0.56, 18, 12);
  const bodyMat = new THREE.MeshLambertMaterial({
    color: colors.body,
    emissive: colors.emissive,
    emissiveIntensity: 0.85,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.scale.set(0.95, 1.18, 0.95);
  group.add(bodyMesh);

  // Lacquer top & bottom rims + hanging string + bottom gold tassel
  const capGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.13, 14);
  const capMat = new THREE.MeshLambertMaterial({
    color: colors.rim,
  });
  const topCap = new THREE.Mesh(capGeo, capMat);
  topCap.position.y = 0.64;
  const botCap = new THREE.Mesh(capGeo, capMat);
  botCap.position.y = -0.64;
  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 1.4, 6),
    new THREE.MeshBasicMaterial({ color: 0xf3d48a }),
  );
  cord.position.y = 1.35;
  const tassel = new THREE.Mesh(
    new THREE.ConeGeometry(0.09, 0.28, 8),
    new THREE.MeshLambertMaterial({ color: colors.body, emissive: colors.emissive }),
  );
  tassel.position.y = -0.84;
  group.add(topCap, botCap, cord, tassel);

  // Delicate bamboo rib rings around the Chochin lantern
  const ribMat = new THREE.MeshBasicMaterial({ color: 0xf7dca0 });
  [-0.3, 0, 0.3].forEach((ry, idx) => {
    const r = idx === 1 ? 0.545 : 0.495;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(r, 0.016, 6, 20), ribMat);
    rib.rotation.x = Math.PI / 2;
    rib.position.y = ry;
    group.add(rib);
  });

  // Ornate Washi calligraphy plaque billboard underneath
  const tex = makeCanvasTexture(400, 218, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    drawRoundedCanvasRect(ctx, 8, 8, w - 16, h - 16, 24);
    ctx.fillStyle = "rgba(253, 250, 242, 0.98)";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = colors.cardBorder;
    ctx.stroke();

    // Subtle inner gold filigree line
    drawRoundedCanvasRect(ctx, 18, 18, w - 36, h - 36, 16);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(207, 169, 107, 0.55)";
    ctx.stroke();

    // Small crimson Hanko seal accent
    ctx.fillStyle = "#c9372c";
    drawRoundedCanvasRect(ctx, 28, 28, 28, 28, 6);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 16px "Noto Serif JP", serif';
    ctx.fillText("燈", 42, 43);

    // Main JP character / word
    ctx.fillStyle = "#171c21";
    const fontSize = labelTop.length <= 2 ? 80 : labelTop.length <= 5 ? 54 : 42;
    ctx.font = `700 ${fontSize}px "Noto Sans JP", system-ui, sans-serif`;
    ctx.fillText(labelTop, w / 2, h * 0.42, w - 58);

    // Subtitle hint (meaning or script cue)
    ctx.fillStyle = "#4b5259";
    ctx.font = `700 26px "Be Vietnam Pro", system-ui, sans-serif`;
    ctx.fillText(labelSub, w / 2, h * 0.77, w - 46);
  });

  const spriteMat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(2.45, 1.34, 1);
  sprite.position.set(0, -1.24, 0.48);
  group.add(sprite);

  return group;
}

export function LanternShooter3DGame({
  items,
  levelLabel = "N5",
  onEarnXp,
}: {
  items: Vocabulary[];
  levelLabel?: string;
  onEarnXp?: (xp: number) => void;
}) {
  const stageRootRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { isExpanded, toggleExpand } = useStageFullscreen(stageRootRef);

  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());
  const [subMode, setSubMode] = useState<LanternSubMode>("vocab");
  const [phase, setPhase] = useState<"ready" | "playing" | "finished">("ready");
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [hitsCount, setHitsCount] = useState(0);
  const [typedValue, setTypedValue] = useState("");
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [activeHudTargets, setActiveHudTargets] = useState<ActiveTargetHud[]>([]);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = Number(localStorage.getItem("haru_game_best_lantern3d") || "0");
    return Number.isFinite(saved) ? saved : 0;
  });

  const sourcePool = useMemo(() => {
    const valid = items
      .filter((v) => Boolean(v.word && v.reading && v.meaningVi))
      .map((v) => ({
        jp: v.word,
        reading: v.reading,
        romaji: (v.romaji || toRomaji(v.reading)).toLowerCase().replace(/[^a-z]/g, ""),
        meaningVi: v.meaningVi,
      }))
      .filter((x) => x.romaji.length >= 2);
    if (valid.length >= 4) return valid;
    return [
      { jp: "桜", reading: "さくら", romaji: "sakura", meaningVi: "hoa anh đào" },
      { jp: "日本語", reading: "にほんご", romaji: "nihongo", meaningVi: "tiếng Nhật" },
      { jp: "学校", reading: "がっこう", romaji: "gakkou", meaningVi: "trường học" },
      { jp: "先生", reading: "せんせい", romaji: "sensei", meaningVi: "giáo viên" },
      { jp: "図書館", reading: "としょかん", romaji: "toshokan", meaningVi: "thư viện" },
      { jp: "電車", reading: "でんしゃ", romaji: "densha", meaningVi: "tàu điện" },
    ];
  }, [items]);

  const gameRef = useRef({
    phase: "ready" as "ready" | "playing" | "finished",
    subMode: "vocab" as LanternSubMode,
    lanterns: [] as LanternEntity[],
    sparks: [] as SparkEntity[],
    beams: [] as BeamEntity[],
    scene: null as THREE.Scene | null,
    camera: null as THREE.PerspectiveCamera | null,
    nextUid: 1,
    spawnTimer: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    hearts: 3,
    hits: 0,
    poolCursor: 0,
    shootTargetByUid: null as ((uid: number) => void) | null,
  });

  useEffect(() => {
    gameRef.current.subMode = subMode;
  }, [subMode]);

  const finishGame = useCallback(
    (finalScore: number) => {
      const g = gameRef.current;
      g.phase = "finished";
      setPhase("finished");
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        if (typeof window !== "undefined") {
          window.localStorage.setItem("haru_game_best_lantern3d", String(finalScore));
        }
      }
      if (finalScore >= 120) {
        playGameSfx("win");
        void celebrateBambooSakura("grand");
      }
    },
    [bestScore],
  );

  // Build Three.js Kyoto Night Shrine Arena
  useEffect(() => {
    if (!webglSupported) return;
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(300, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1224);
    scene.fog = new THREE.Fog(0x0f1930, 12, 32);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    camera.position.set(0, 1.25, 10.6);
    camera.lookAt(0, 1.0, -2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    configureVibrantRenderer(renderer);
    renderer.setPixelRatio(getOptimalGamePixelRatio(renderer));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    gameRef.current.scene = scene;
    gameRef.current.camera = camera;

    // Warm Shrine Festival Lighting
    const hemi = new THREE.HemisphereLight(0xaec6ff, 0x261a24, 0.95);
    const moonLight = new THREE.DirectionalLight(0xffe5b8, 1.35);
    moonLight.position.set(5, 11, 7);
    scene.add(hemi, moonLight);

    // Rich Painted Kyoto Night Sky Backdrop with Moon, Pagoda & Mountains
    const skyBackdrop = createSkyBackdropPlane({
      width: 56,
      height: 26,
      topColor: "#070c1c",
      midColor: "#14203d",
      horizonColor: "#2e2238",
      mountainFar: "#121a2f",
      mountainNear: "#0b1120",
      sunOrMoon: {
        xRatio: 0.72,
        yRatio: 0.28,
        radiusRatio: 0.082,
        core: "#fff7db",
        glow: "rgba(255, 224, 150, 0.55)",
      },
      starsCount: 85,
      pagodaSilhouette: true,
    });
    skyBackdrop.position.set(0, 4.4, -22);
    scene.add(skyBackdrop);

    // Shared glow textures for Chochin halos & Stone Toro lamps
    const lanternGlowTex = makeRadialGlowTexture(
      "rgba(255, 248, 222, 0.95)",
      "rgba(255, 190, 110, 0.42)",
      "rgba(255, 150, 80, 0)",
      128,
    );

    // Calm Reflective Temple Pond Courtyard + Golden Moon Water Shimmer
    const pondFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 34),
      new THREE.MeshLambertMaterial({ color: 0x0d1c30 }),
    );
    pondFloor.rotation.x = -Math.PI / 2;
    pondFloor.position.set(0, -3.25, -5);
    scene.add(pondFloor);

    // Shimmering moon reflection lane across pond
    for (let m = 0; m < 6; m += 1) {
      const shimmer = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6 - m * 0.28, 0.42),
        new THREE.MeshBasicMaterial({
          color: 0xf7dca0,
          transparent: true,
          opacity: 0.16 - m * 0.02,
        }),
      );
      shimmer.rotation.x = -Math.PI / 2;
      shimmer.position.set(4.5, -3.22, -13 + m * 2.1);
      scene.add(shimmer);
    }

    // Sanctuary Stone Deck Edge + Vermilion Bridge Railings (Rankan)
    const stoneDeck = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.28, 3.2),
      new THREE.MeshLambertMaterial({ color: 0x2a3140 }),
    );
    stoneDeck.position.set(0, -3.05, 1.4);
    scene.add(stoneDeck);

    const railMat = new THREE.MeshLambertMaterial({ color: 0xc9372c });
    const giboshiMat = new THREE.MeshLambertMaterial({ color: 0xe6b84c, emissive: 0x5c4212 });
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.11, 0.14), railMat);
    topRail.position.set(0, -2.35, 1.5);
    scene.add(topRail);
    [-6.2, -3.1, 0, 3.1, 6.2].forEach((rx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.72, 10), railMat);
      post.position.set(rx, -2.68, 1.5);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), giboshiMat);
      cap.position.set(rx, -2.26, 1.5);
      scene.add(post, cap);
    });

    // Grand Kyoto Scenographic Torii Framing the Shrine Lake
    const grandTorii = buildScenographicTorii({
      span: 10.6,
      height: 6.9,
      lacquerColor: 0xd4382c,
      plaqueLabel: "春風",
    });
    grandTorii.position.set(0, -3.2, -6.2);
    scene.add(grandTorii);

    // Twin Illuminated Stone Toro Lanterns flanking the shrine
    const stoneMat = new THREE.MeshLambertMaterial({ color: 0x454e5e });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffdf99 });
    [-6.3, 6.3].forEach((tx) => {
      const toro = buildStoneToroLantern(stoneMat, lampGlowMat, lanternGlowTex, 1.25);
      toro.position.set(tx, -2.95, -2.2);
      scene.add(toro);
    });

    // Danger Laser Line above bridge deck
    const lineMat = new THREE.MeshBasicMaterial({
      color: 0xff6e64,
      transparent: true,
      opacity: 0.68,
    });
    const lineMesh = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.045, 0.045), lineMat);
    lineMesh.position.set(0, -2.55, 1.25);
    scene.add(lineMesh);

    // Floating Sakura Petals & Warm Festival Fireflies
    const starPositions = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i += 1) {
      starPositions[i * 3] = (Math.random() - 0.5) * 18;
      starPositions[i * 3 + 1] = -3 + Math.random() * 9.5;
      starPositions[i * 3 + 2] = -1.5 - Math.random() * 14;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffc4d4,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
    });
    const petals = new THREE.Points(particleGeo, particleMat);
    scene.add(petals);

    const spawnBurstSparks = (pos: THREE.Vector3, isGold: boolean) => {
      const sparkGeo = new THREE.SphereGeometry(0.095, 6, 6);
      for (let i = 0; i < 18; i += 1) {
        const sparkMat = new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 0xffebad : isGold ? 0x6ce5b1 : 0xff7b9c,
        });
        const mesh = new THREE.Mesh(sparkGeo.clone(), sparkMat);
        mesh.position.copy(pos);
        scene.add(mesh);
        gameRef.current.sparks.push({
          mesh,
          vx: (Math.random() - 0.5) * 7.4,
          vy: (Math.random() - 0.15) * 6.5,
          vz: (Math.random() - 0.5) * 4.2,
          life: 0.72,
        });
      }
      sparkGeo.dispose();
    };

    const spawnBeam = (toPos: THREE.Vector3) => {
      const start = new THREE.Vector3(0, -3.0, 5.5);
      const dist = start.distanceTo(toPos);
      const beamGeo = new THREE.CylinderGeometry(0.045, 0.09, dist, 8);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xf7dca0,
        transparent: true,
        opacity: 0.9,
      });
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamMesh.position.copy(start).add(toPos).multiplyScalar(0.5);
      beamMesh.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        toPos.clone().sub(start).normalize(),
      );
      scene.add(beamMesh);
      gameRef.current.beams.push({ mesh: beamMesh, life: 0.18 });
    };

    const syncHud = () => {
      setActiveHudTargets(
        gameRef.current.lanterns.map((l) => ({
          uid: l.uid,
          jp: l.jp,
          reading: l.reading,
          romaji: l.romaji,
          meaningVi: l.meaningVi,
        })),
      );
    };

    const shootTargetByUid = (uid: number) => {
      const g = gameRef.current;
      if (g.phase !== "playing") return;
      const idx = g.lanterns.findIndex((l) => l.uid === uid);
      if (idx === -1) return;

      const target = g.lanterns[idx];
      g.lanterns.splice(idx, 1);

      spawnBeam(target.group.position.clone());
      spawnBurstSparks(target.group.position.clone(), g.combo >= 2);
      scene.remove(target.group);
      disposeThreeHierarchy(target.group);

      g.combo += 1;
      g.hits += 1;
      if (g.combo > g.bestCombo) g.bestCombo = g.combo;
      const pts = 15 + Math.min(30, g.combo * 5);
      g.score += pts;

      setScore(g.score);
      setCombo(g.combo);
      setBestCombo(g.bestCombo);
      setHitsCount(g.hits);
      setLastFeedback(`+${pts}đ · ${target.jp} (${target.meaningVi})`);
      playGameSfx(g.combo >= 3 ? "combo" : "correct");
      onEarnXp?.(8);
      void speakJapanese(target.reading || target.jp);
      syncHud();
    };
    gRefAssign(gameRef, shootTargetByUid);

    function gRefAssign(ref: typeof gameRef, fn: (uid: number) => void) {
      ref.current.shootTargetByUid = fn;
    }

    const spawnLantern = () => {
      const g = gameRef.current;
      if (g.lanterns.length >= 4) return;
      const hueOrder = ["vermilion", "gold", "emerald"] as const;
      const hue = hueOrder[g.nextUid % hueOrder.length];

      let jp = "桜";
      let reading = "さくら";
      let romaji = "sakura";
      let meaningVi = "hoa anh đào";
      let subCaption = "hoa anh đào";

      if (g.subMode === "kana") {
        const picked =
          KANA_TARGET_POOL[
            Math.floor(Math.random() * KANA_TARGET_POOL.length)
          ];
        const useKata = g.nextUid % 3 === 0;
        jp = useKata ? picked.kata : picked.kana;
        reading = picked.kana;
        romaji = picked.romaji;
        meaningVi = `${useKata ? "Katakana" : "Hiragana"} · ${picked.romaji}`;
        subCaption = useKata ? "Katakana" : "Hiragana";
      } else {
        const item = sourcePool[g.poolCursor % sourcePool.length];
        g.poolCursor += 1;
        jp = item.jp;
        reading = item.reading;
        romaji = item.romaji;
        meaningVi = item.meaningVi;
        subCaption = item.meaningVi;
      }

      const group = buildLanternGroup(jp, subCaption, hue, lanternGlowTex);
      const laneX = [-3.45, -1.15, 1.15, 3.45][g.nextUid % 4];
      const jitterX = (Math.random() - 0.5) * 0.45;
      group.position.set(laneX + jitterX, 4.7, (Math.random() - 0.5) * 1.4);
      group.userData.uid = g.nextUid;
      scene.add(group);

      const speedBoost = Math.min(0.85, g.hits * 0.03);
      g.lanterns.push({
        uid: g.nextUid,
        group,
        jp,
        reading,
        romaji,
        meaningVi,
        speedY: 0.72 + speedBoost + Math.random() * 0.25,
        swayOffset: Math.random() * Math.PI * 2,
        baseX: group.position.x,
      });
      g.nextUid += 1;
      syncHud();
    };

    // Raycast direct clicks inside the 3D scene
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (ev: PointerEvent) => {
      if (gameRef.current.phase !== "playing") return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(
        gameRef.current.lanterns.map((l) => l.group),
        true,
      );
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && typeof obj.userData.uid !== "number") {
          obj = obj.parent;
        }
        if (obj && typeof obj.userData.uid === "number") {
          shootTargetByUid(obj.userData.uid);
        }
      }
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const nw = Math.max(260, container.clientWidth);
      const nh = Math.max(280, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const g = gameRef.current;

      // Ambient petal drift
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i += 1) {
        let py = posAttr.getY(i) - dt * 0.45;
        let px = posAttr.getX(i) + Math.sin(now * 0.001 + i) * dt * 0.22;
        if (py < -4.2) {
          py = 5.2;
          px = (Math.random() - 0.5) * 16;
        }
        posAttr.setXY(i, px, py);
      }
      posAttr.needsUpdate = true;

      if (g.phase === "playing") {
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          spawnLantern();
          g.spawnTimer = Math.max(1.35, 2.45 - g.hits * 0.045);
        }

        let lostAny = false;
        for (let i = g.lanterns.length - 1; i >= 0; i -= 1) {
          const l = g.lanterns[i];
          l.group.position.y -= l.speedY * dt;
          l.group.position.x =
            l.baseX + Math.sin(now * 0.002 + l.swayOffset) * 0.24;
          l.group.rotation.y += dt * 0.8;

          if (l.group.position.y <= -2.35) {
            scene.remove(l.group);
            disposeThreeHierarchy(l.group);
            g.lanterns.splice(i, 1);
            lostAny = true;
            g.hearts -= 1;
            g.combo = 0;
          }
        }

        if (lostAny) {
          playGameSfx("wrong");
          setHearts(Math.max(0, g.hearts));
          setCombo(0);
          setLastFeedback("Lồng đèn đã vượt vạch đền!");
          syncHud();
          if (g.hearts <= 0) {
            finishGame(g.score);
          }
        }
      }

      // Sparks & Beams lifecycle
      for (let i = g.sparks.length - 1; i >= 0; i -= 1) {
        const s = g.sparks[i];
        s.life -= dt;
        s.vy -= dt * 9.5;
        s.mesh.position.x += s.vx * dt;
        s.mesh.position.y += s.vy * dt;
        s.mesh.position.z += s.vz * dt;
        const scale = Math.max(0.01, s.life * 1.5);
        s.mesh.scale.setScalar(scale);
        if (s.life <= 0) {
          scene.remove(s.mesh);
          disposeThreeHierarchy(s.mesh);
          g.sparks.splice(i, 1);
        }
      }

      for (let i = g.beams.length - 1; i >= 0; i -= 1) {
        const b = g.beams[i];
        b.life -= dt;
        const mat = b.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, b.life / 0.18);
        if (b.life <= 0) {
          scene.remove(b.mesh);
          disposeThreeHierarchy(b.mesh);
          g.beams.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      lanternGlowTex.dispose();
      disposeThreeHierarchy(scene);
      renderer.dispose();
    };
  }, [webglSupported, sourcePool, finishGame, onEarnXp]);

  const startGame = () => {
    const g = gameRef.current;
    if (g.scene) {
      g.lanterns.forEach((l) => {
        g.scene?.remove(l.group);
        disposeThreeHierarchy(l.group);
      });
    }
    g.lanterns = [];
    g.score = 0;
    g.combo = 0;
    g.bestCombo = 0;
    g.hearts = 3;
    g.hits = 0;
    g.spawnTimer = 0.2;
    g.phase = "playing";

    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setHearts(3);
    setHitsCount(0);
    setTypedValue("");
    setActiveHudTargets([]);
    setLastFeedback("Gõ Romaji hoặc chạm vào lồng đèn để bắn rụng!");
    setPhase("playing");
    playGameSfx("pop");
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
  };

  const handleTypingChange = (raw: string) => {
    setTypedValue(raw);
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned || gameRef.current.phase !== "playing") return;

    const cleanHira = toHiragana(cleaned, { IMEMode: true });
    const cleanKata = toKatakana(cleaned, { IMEMode: true });
    const cleanRomaji = cleaned.replace(/[^a-z]/g, "");

    const hit = gameRef.current.lanterns.find(
      (l) =>
        l.romaji === cleanRomaji ||
        l.reading === cleaned ||
        l.reading === cleanHira ||
        l.jp === cleaned ||
        l.jp === cleanHira ||
        l.jp === cleanKata,
    );

    if (hit) {
      setTypedValue("");
      gameRef.current.shootTargetByUid?.(hit.uid);
    }
  };

  return (
    <div
      ref={stageRootRef}
      className={cn(
        isExpanded &&
          "fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#f6f1e4] p-2.5 sm:p-5",
      )}
    >
      <Card
        className={cn(
          "overflow-hidden border border-[#e2dcd0] bg-white",
          isExpanded && "flex flex-1 flex-col shadow-2xl",
        )}
      >
        <CardContent
          className={cn(
            "space-y-4 p-4 sm:p-6",
            isExpanded && "flex flex-1 flex-col gap-3 space-y-0 p-3 sm:p-5",
          )}
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c]">
                  3D WebGL · Kyoto Night Shrine
                </Badge>
                <Badge variant="primary">
                  {subMode === "vocab" ? `Từ vựng ${levelLabel}` : "Kana 46 Siêu tốc"}
                </Badge>
              </div>
              <h2 className="text-lg font-extrabold text-[#171c21]">
                Lồng đèn Kana / Kanji 3D — Bắn mục tiêu trong Đền Kyoto
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
                {[
                  { id: "vocab" as const, label: `Từ vựng (${levelLabel})` },
                  { id: "kana" as const, label: "Kana 46" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSubMode(m.id);
                      if (phase === "playing") startGame();
                    }}
                    className={cn(
                      "min-h-8 rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer",
                      subMode === m.id
                        ? "bg-white text-[#171c21] shadow-2xs"
                        : "text-[#5c636a] hover:text-[#171c21]",
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <Button size="sm" variant="outline" onClick={toggleExpand}>
                {isExpanded ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" /> Thu gọn
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" /> Toàn màn hình
                  </>
                )}
              </Button>
              <Button size="sm" variant="vermilion" onClick={startGame}>
                {phase === "playing" ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" /> Chơi lại
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Bắt đầu 3D
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Live Telemetry Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e2dcd0] bg-[#faf8f4] px-3.5 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1 font-extrabold text-[#171c21]">
                <Trophy className="h-4 w-4 text-[#b8872f]" /> {score} đ
                <span className="font-normal text-[#5c636a]">(Kỷ lục: {bestScore})</span>
              </span>
              {combo >= 2 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf2f0] px-2 py-0.5 font-extrabold text-[#c9372c]">
                  <Flame className="h-3.5 w-3.5" /> Combo x{combo}
                </span>
              )}
              <span className="font-semibold text-[#1e6b52]">
                Đã bắn hạ: {hitsCount}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  className={cn(
                    "h-4 w-4 transition",
                    i < hearts ? "fill-[#c9372c] text-[#c9372c]" : "text-[#d4cdc0]",
                  )}
                />
              ))}
            </div>
          </div>

          {/* 3D WebGL Canvas Stage — Cinema Expanded Size */}
          <div
            className={cn(
              "relative w-full overflow-hidden rounded-xl border border-[#1f293d] bg-[#0b1224] shadow-inner",
              isExpanded
                ? "min-h-[380px] flex-1"
                : "h-[430px] sm:h-[550px] lg:h-[620px]",
            )}
          >
            {webglSupported ? (
              <div ref={mountRef} className="h-full w-full cursor-crosshair" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center text-sm text-[#e2dcd0]">
                <Sparkles className="mb-2 h-8 w-8 text-[#ecc87c]" />
                Trình duyệt chưa hỗ trợ WebGL — bạn vẫn có thể luyện bằng các thẻ mục tiêu bên dưới!
              </div>
            )}

            {phase === "ready" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a1122]/70 p-5 text-center text-white backdrop-blur-[2px]">
                <Crosshair className="h-11 w-11 text-[#ecc87c]" />
                <h3 className="text-xl font-extrabold sm:text-2xl">
                  Đêm Lễ Hội Kyoto · Săn Lồng Đèn 3D
                </h3>
                <p className="max-w-lg text-xs leading-relaxed text-[#cfd5e6] sm:text-sm">
                  Gõ phiên âm Romaji (ví dụ <code className="rounded bg-white/15 px-1.5 py-0.5 text-[#f7dca0]">sakura</code>,{" "}
                  <code className="rounded bg-white/15 px-1.5 py-0.5 text-[#f7dca0]">shi</code>) hoặc chạm trực tiếp lên lồng đèn Chōchin 3D trước khi rơi qua lan can cầu đền!
                </p>
                <Button variant="vermilion" size="lg" onClick={startGame}>
                  <Play className="h-4 w-4" /> Vào Đền Kyoto Ngay
                </Button>
              </div>
            )}

            {phase === "finished" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a1122]/85 p-5 text-center text-white backdrop-blur-xs">
                <Trophy className="h-11 w-11 text-[#ecc87c]" />
                <div className="text-2xl font-extrabold">
                  Tổng kết: {score} điểm · {hitsCount} lồng đèn!
                </div>
                <p className="text-xs text-[#cfd5e6]">
                  Combo cao nhất: x{bestCombo} · Kỷ lục cá nhân: {bestScore} đ
                </p>
                <Button variant="vermilion" size="lg" onClick={startGame}>
                  <RotateCcw className="h-4 w-4" /> Chơi lượt mới
                </Button>
              </div>
            )}
          </div>

          {/* Keyboard Typing Gun + Mobile Quick-Tap Targets */}
          <div className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Keyboard className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#1e6b52]" />
                <input
                  ref={inputRef}
                  type="text"
                  disabled={phase !== "playing"}
                  value={typedValue}
                  onChange={(e) => handleTypingChange(e.target.value)}
                  placeholder={
                    phase === "playing"
                      ? "Gõ Romaji / Kana không cần Enter (vd: sakura, ka, nihongo)..."
                      : "Bấm Bắt đầu 3D để kích hoạt bàn phím bắn lồng đèn..."
                  }
                  aria-label="Nhập Romaji bắn lồng đèn 3D"
                  className="h-11 w-full rounded-xl border border-[#e2dcd0] bg-[#faf8f4] pr-3 pl-9 text-base font-bold text-[#171c21] placeholder:text-xs placeholder:font-normal placeholder:text-[#7c838a] focus:border-[#c9372c] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>
              {lastFeedback && (
                <div className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#b5d8c9] bg-[#edf6f1] px-3 py-1.5 text-xs font-bold text-[#16533f]">
                  <Volume2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{lastFeedback}</span>
                </div>
              )}
            </div>

            {/* Direct Tap Targets (great for Mobile 390x844 and mouse clicks) */}
            {activeHudTargets.length > 0 && (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {activeHudTargets.map((t) => (
                  <button
                    key={t.uid}
                    type="button"
                    onClick={() => gameRef.current.shootTargetByUid?.(t.uid)}
                    className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-[#e2dcd0] bg-[#faf8f4] px-3 py-2 text-left transition hover:border-[#c9372c] hover:bg-[#fdf2f0] active:scale-[0.98] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-jp truncate text-sm font-extrabold text-[#171c21]">
                        {t.jp}
                      </div>
                      <div className="truncate text-[10.5px] font-medium text-[#5c636a]">
                        {t.meaningVi}
                      </div>
                    </div>
                    <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#c9372c] border border-[#f0d0cb]">
                      {t.romaji}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

