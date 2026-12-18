"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import * as CANNON from "cannon-es";
import {
  CheckCircle2,
  Flame,
  Heart,
  Layers,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { playGameSfx } from "@/lib/game-sfx";
import { speakJapanese } from "@/lib/japanese";
import type { Grammar, Vocabulary } from "@/types";
import {
  buildSakuraTree,
  buildScenographicTorii,
  buildStoneToroLantern,
  buildVocabGateQuestions,
  configureVibrantRenderer,
  createSkyBackdropPlane,
  detectWebGLSupport,
  disposeThreeHierarchy,
  drawRoundedCanvasRect,
  getOptimalGamePixelRatio,
  makeCanvasTexture,
  makeRadialGlowTexture,
  PARTICLE_GATE_QUESTIONS,
  useStageFullscreen,
  type GateQuestion,
} from "./webgl-game-helpers";
import { cn } from "@/lib/utils";

const SLAB_HEIGHT = 0.56;
const BASE_SIZE = 3.2;

const TOWER_PALETTE = [
  { hex: 0x1e6b52, top: "#298567", css: "#1e6b52" },
  { hex: 0xc9372c, top: "#de4b3f", css: "#c9372c" },
  { hex: 0xb8872f, top: "#d6a13e", css: "#b8872f" },
  { hex: 0x264b73, top: "#346496", css: "#264b73" },
  { hex: 0x6f3f8c, top: "#8b52ad", css: "#6f3f8c" },
];

interface FallingPiece {
  mesh: THREE.Mesh;
  body: CANNON.Body;
  life: number;
}

interface PulseRing {
  mesh: THREE.Mesh;
  life: number;
}

function buildSlabMesh(
  w: number,
  h: number,
  d: number,
  labelJp: string,
  paletteIdx: number,
): THREE.Mesh {
  const pal = TOWER_PALETTE[paletteIdx % TOWER_PALETTE.length];
  const sideTex = makeCanvasTexture(320, 112, (ctx, cw, ch) => {
    ctx.fillStyle = pal.css;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle traditional Japanese Kumiko / Gold border trim
    ctx.strokeStyle = "rgba(247, 220, 160, 0.72)";
    ctx.lineWidth = 4;
    ctx.strokeRect(5, 5, cw - 10, ch - 10);

    drawRoundedCanvasRect(ctx, 14, 14, cw - 28, ch - 28, 14);
    ctx.fillStyle = "rgba(255, 251, 242, 0.96)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(207, 169, 107, 0.6)";
    ctx.stroke();

    ctx.fillStyle = "#171c21";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const size = labelJp.length <= 4 ? 42 : labelJp.length <= 8 ? 30 : 22;
    ctx.font = `800 ${size}px "Noto Sans JP", system-ui, sans-serif`;
    ctx.fillText(labelJp, cw / 2, ch / 2, cw - 40);
  });

  const topTex = makeCanvasTexture(256, 256, (ctx, cw, ch) => {
    ctx.fillStyle = pal.top;
    ctx.fillRect(0, 0, cw, ch);
    ctx.strokeStyle = "rgba(255, 243, 214, 0.36)";
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, cw - 24, ch - 24);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, cw - 56, ch - 56);
  });

  const topMat = new THREE.MeshLambertMaterial({
    map: topTex,
  });
  const sideMat = new THREE.MeshLambertMaterial({
    map: sideTex,
  });
  const solidSideMat = new THREE.MeshLambertMaterial({
    color: pal.hex,
  });

  // Order of BoxGeometry materials: [+x, -x, +y, -y, +z, -z]
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [
    sideMat,
    solidSideMat,
    topMat,
    solidSideMat,
    sideMat.clone(),
    solidSideMat,
  ]);
}

export function VocabStackTower3DGame({
  items,
  grammarItems = [],
  levelLabel = "N5",
  onEarnXp,
}: {
  items: Vocabulary[];
  grammarItems?: Grammar[];
  levelLabel?: string;
  onEarnXp?: (xp: number) => void;
}) {
  const stageRootRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { isExpanded, toggleExpand } = useStageFullscreen(stageRootRef);
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());
  const [questionFocus, setQuestionFocus] = useState<"mixed" | "particle">("mixed");
  const [phase, setPhase] = useState<"ready" | "playing" | "finished">("ready");
  const [floors, setFloors] = useState(0);
  const [score, setScore] = useState(0);
  const [perfectStreak, setPerfectStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [currentQ, setCurrentQ] = useState<GateQuestion>(PARTICLE_GATE_QUESTIONS[0]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = Number(localStorage.getItem("haru_game_best_stack3d") || "0");
    return Number.isFinite(saved) ? saved : 0;
  });

  const mixedQuestions = useMemo(() => {
    const vocabQs = buildVocabGateQuestions(items);
    const grammarQs: GateQuestion[] = grammarItems
      .filter((g) => Boolean(g.pattern && g.meaningVi))
      .slice(0, 8)
      .map((g, idx) => {
        const wrongA =
          grammarItems[(idx + 2) % grammarItems.length]?.meaningVi ||
          "mang tính giả định điều kiện";
        const wrongB =
          grammarItems[(idx + 5) % grammarItems.length]?.meaningVi ||
          "chỉ hành động xảy ra đồng thời";
        const shift = (idx % 3) as 0 | 1 | 2;
        const arr = [g.meaningVi, wrongA, wrongB];
        const rotated: [string, string, string] = [
          arr[(3 - shift) % 3],
          arr[(4 - shift) % 3],
          arr[(5 - shift) % 3],
        ];
        return {
          id: `gstack-${g.id}`,
          tag: `Ngữ pháp ${g.level}`,
          prompt: `Mẫu 「${g.pattern}」 diễn tả?`,
          hintVi: g.explanation?.slice(0, 70) || `Trình độ ${g.level}`,
          options: rotated,
          correctIdx: rotated.indexOf(g.meaningVi) as 0 | 1 | 2,
          speakText: g.pattern.replace(/[〜～]/g, ""),
          explanationVi: `${g.pattern}: ${g.meaningVi}`,
        };
      });

    if (questionFocus === "particle") {
      return [...PARTICLE_GATE_QUESTIONS, ...grammarQs];
    }
    // Interleave vocab + particle + grammar cleanly
    const merged: GateQuestion[] = [];
    const maxLen = Math.max(vocabQs.length, PARTICLE_GATE_QUESTIONS.length);
    for (let i = 0; i < maxLen; i += 1) {
      if (vocabQs[i]) merged.push(vocabQs[i]);
      if (PARTICLE_GATE_QUESTIONS[i]) merged.push(PARTICLE_GATE_QUESTIONS[i]);
      if (grammarQs[i]) merged.push(grammarQs[i]);
    }
    return merged.length > 0 ? merged : PARTICLE_GATE_QUESTIONS;
  }, [items, grammarItems, questionFocus]);

  const engineRef = useRef({
    phase: "ready" as "ready" | "playing" | "finished",
    scene: null as THREE.Scene | null,
    world: null as CANNON.World | null,
    towerMeshes: [] as THREE.Mesh[],
    towerBodies: [] as CANNON.Body[],
    fallingPieces: [] as FallingPiece[],
    pulseRings: [] as PulseRing[],
    activeMesh: null as THREE.Mesh | null,
    topPos: { x: 0, z: 0 },
    topSize: { w: BASE_SIZE, d: BASE_SIZE },
    floorIndex: 0,
    slideDir: 1,
    slidePos: 0,
    targetCamY: 2.2,
    score: 0,
    perfectStreak: 0,
    hearts: 3,
    qCursor: 0,
    activeQuestion: PARTICLE_GATE_QUESTIONS[0] as GateQuestion,
    submitAnswer: null as ((optionIdx: 0 | 1 | 2) => void) | null,
  });

  const finishTower = useCallback(
    (finalScore: number, totalFloors: number) => {
      const st = engineRef.current;
      st.phase = "finished";
      if (st.activeMesh && st.scene) {
        st.scene.remove(st.activeMesh);
        disposeThreeHierarchy(st.activeMesh);
        st.activeMesh = null;
      }
      setPhase("finished");
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        if (typeof window !== "undefined") {
          window.localStorage.setItem("haru_game_best_stack3d", String(finalScore));
        }
      }
      if (totalFloors >= 6) {
        playGameSfx("win");
        void celebrateBambooSakura("grand");
      }
    },
    [bestScore],
  );

  // Build Three.js + Cannon-ES Physics World
  useEffect(() => {
    if (!webglSupported) return;
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(300, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4e8d8);
    scene.fog = new THREE.Fog(0xf4e8d8, 20, 48);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 130);
    camera.position.set(5.9, 5.4, 6.3);
    camera.lookAt(0, 1.3, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    configureVibrantRenderer(renderer);
    renderer.setPixelRatio(getOptimalGamePixelRatio(renderer));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfff7ea, 0x997954, 0.98);
    const dirLight = new THREE.DirectionalLight(0xfff1d4, 1.3);
    dirLight.position.set(7, 15, 9);
    scene.add(hemi, dirLight);

    // Panoramic Mt Fuji Golden-Hour Backdrop anchored to camera-axis
    const fujiSky = createSkyBackdropPlane({
      width: 64,
      height: 34,
      topColor: "#7ea8d4",
      midColor: "#f3cdb8",
      horizonColor: "#fbe7cf",
      mountainFar: "#7f8fa8",
      mountainNear: "#4e6268",
      snowCap: true,
      sunOrMoon: {
        xRatio: 0.25,
        yRatio: 0.3,
        radiusRatio: 0.065,
        core: "#fff9e0",
        glow: "rgba(255, 226, 175, 0.65)",
      },
      pagodaSilhouette: false,
    });
    fujiSky.position.set(-16, 8, -18);
    fujiSky.rotation.y = Math.PI / 4;
    scene.add(fujiSky);

    const lanternGlowTex = makeRadialGlowTexture(
      "rgba(255, 236, 185, 0.9)",
      "rgba(244, 175, 90, 0.35)",
      "rgba(244, 175, 90, 0)",
      96,
    );

    // Zen Temple Garden Courtyard (Water moat ring + Stone Deck + Moss Base)
    const waterMoat = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 0.2, 36),
      new THREE.MeshLambertMaterial({ color: 0x3b6e78 }),
    );
    waterMoat.position.set(0, -1.05, 0);
    scene.add(waterMoat);

    const groundMat = new THREE.MeshLambertMaterial({
      color: 0xe6dcc6,
    });
    const groundMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(7.8, 8.6, 0.65, 8),
      groundMat,
    );
    groundMesh.position.set(0, -0.62, 0);
    scene.add(groundMesh);

    // Carved gold rim ring around the Zen courtyard floor
    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(7.75, 0.14, 8, 8),
      new THREE.MeshLambertMaterial({ color: 0xb8872f }),
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.rotation.z = Math.PI / 8;
    rimRing.position.set(0, -0.3, 0);
    scene.add(rimRing);

    // Ornamental Garden Sakura Trees + Stone Lanterns + Side Shrine Torii
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x4b3328 });
    const petalMatA = new THREE.MeshLambertMaterial({ color: 0xf7b2c4 });
    const petalMatB = new THREE.MeshLambertMaterial({ color: 0xfbd5df });
    const stoneMat = new THREE.MeshLambertMaterial({ color: 0x9aa0a6 });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffdf99 });

    const leftTree = buildSakuraTree(trunkMat, petalMatA, petalMatB, 1.35);
    leftTree.position.set(-5.8, -0.3, -2.5);
    const backTree = buildSakuraTree(trunkMat, petalMatB, petalMatA, 1.15);
    backTree.position.set(-2.4, -0.3, -5.8);
    scene.add(leftTree, backTree);

    const toroA = buildStoneToroLantern(stoneMat, lampGlowMat, lanternGlowTex, 1.05);
    toroA.position.set(-5.0, -0.3, 1.4);
    const toroB = buildStoneToroLantern(stoneMat, lampGlowMat, lanternGlowTex, 1.05);
    toroB.position.set(1.5, -0.3, -5.1);
    scene.add(toroA, toroB);

    const gardenTorii = buildScenographicTorii({
      span: 2.8,
      height: 3.1,
      lacquerColor: 0xc9372c,
      plaqueLabel: "塔",
    });
    gardenTorii.position.set(-5.8, -0.3, 3.6);
    gardenTorii.rotation.y = Math.PI / 4;
    scene.add(gardenTorii);

    // Drifting Sakura Blossom Particles around Tower
    const petalCount = 75;
    const petalPos = new Float32Array(petalCount * 3);
    for (let i = 0; i < petalCount; i += 1) {
      petalPos[i * 3] = (Math.random() - 0.5) * 14;
      petalPos[i * 3 + 1] = Math.random() * 14;
      petalPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const petalGeo = new THREE.BufferGeometry();
    petalGeo.setAttribute("position", new THREE.BufferAttribute(petalPos, 3));
    const petalPoints = new THREE.Points(
      petalGeo,
      new THREE.PointsMaterial({ color: 0xf698b2, size: 0.16, transparent: true, opacity: 0.85 }),
    );
    scene.add(petalPoints);

    const basePedestal = buildSlabMesh(
      BASE_SIZE,
      SLAB_HEIGHT,
      BASE_SIZE,
      "HARU · 台",
      0,
    );
    basePedestal.position.set(0, 0, 0);
    scene.add(basePedestal);

    // Setup Cannon-ES physics world
    const world = new CANNON.World({
      gravity: new CANNON.Vec3(0, -24, 0),
    });
    const groundBody = new CANNON.Body({
      type: CANNON.Body.STATIC,
      shape: new CANNON.Box(new CANNON.Vec3(12, 0.5, 12)),
      position: new CANNON.Vec3(0, -0.8, 0),
    });
    world.addBody(groundBody);

    const baseBody = new CANNON.Body({
      type: CANNON.Body.STATIC,
      shape: new CANNON.Box(
        new CANNON.Vec3(BASE_SIZE / 2, SLAB_HEIGHT / 2, BASE_SIZE / 2),
      ),
      position: new CANNON.Vec3(0, 0, 0),
    });
    world.addBody(baseBody);

    const st = engineRef.current;
    st.scene = scene;
    st.world = world;

    const spawnRigidFallingBlock = (
      x: number,
      y: number,
      z: number,
      w: number,
      d: number,
      labelJp: string,
      palIdx: number,
      impulseX: number,
      impulseZ: number,
    ) => {
      const mesh = buildSlabMesh(
        Math.max(0.15, w),
        SLAB_HEIGHT,
        Math.max(0.15, d),
        labelJp,
        palIdx,
      );
      mesh.position.set(x, y, z);
      scene.add(mesh);

      const body = new CANNON.Body({
        mass: 2.5,
        shape: new CANNON.Box(
          new CANNON.Vec3(
            Math.max(0.08, w / 2),
            SLAB_HEIGHT / 2,
            Math.max(0.08, d / 2),
          ),
        ),
        position: new CANNON.Vec3(x, y, z),
        angularVelocity: new CANNON.Vec3(
          (Math.random() - 0.5) * 3.5,
          (Math.random() - 0.5) * 2.5,
          (Math.random() - 0.5) * 3.5,
        ),
      });
      body.velocity.set(impulseX, -1.5, impulseZ);
      world.addBody(body);
      st.fallingPieces.push({ mesh, body, life: 5.5 });
    };

    const spawnPulseRing = (x: number, y: number, z: number, size: number) => {
      const ringGeo = new THREE.RingGeometry(size * 0.45, size * 0.62, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xe6b84c,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, y + SLAB_HEIGHT / 2 + 0.02, z);
      scene.add(ring);
      st.pulseRings.push({ mesh: ring, life: 0.55 });
    };

    const prepareNextSlab = () => {
      if (st.activeMesh) {
        scene.remove(st.activeMesh);
        disposeThreeHierarchy(st.activeMesh);
      }
      const nextFloor = st.floorIndex + 1;
      const q = mixedQuestions[st.qCursor % mixedQuestions.length];
      st.qCursor += 1;
      st.activeQuestion = q;
      setCurrentQ(q);

      const chipWord =
        q.options[q.correctIdx].length <= 6
          ? q.prompt.slice(0, 8)
          : q.options[q.correctIdx];

      const mesh = buildSlabMesh(
        st.topSize.w,
        SLAB_HEIGHT,
        st.topSize.d,
        chipWord,
        nextFloor,
      );
      const isAxisX = nextFloor % 2 === 1;
      st.slidePos = -3.1;
      st.slideDir = 1;
      mesh.position.set(
        isAxisX ? st.slidePos : st.topPos.x,
        nextFloor * SLAB_HEIGHT,
        isAxisX ? st.topPos.z : st.slidePos,
      );
      scene.add(mesh);
      st.activeMesh = mesh;
      st.targetCamY = Math.max(1.8, nextFloor * SLAB_HEIGHT + 0.5);
    };

    st.submitAnswer = (optionIdx: 0 | 1 | 2) => {
      if (st.phase !== "playing" || !st.activeMesh) return;
      const q = st.activeQuestion;
      const activeFloor = st.floorIndex + 1;
      const yPos = activeFloor * SLAB_HEIGHT;
      const isAxisX = activeFloor % 2 === 1;
      const activePos = isAxisX ? st.activeMesh.position.x : st.activeMesh.position.z;
      const prevPos = isAxisX ? st.topPos.x : st.topPos.z;
      const prevDim = isAxisX ? st.topSize.w : st.topSize.d;
      const delta = activePos - prevPos;

      const isRightChoice = optionIdx === q.correctIdx;

      // Remove sliding active mesh before placing static/trimmed/falling results
      scene.remove(st.activeMesh);
      disposeThreeHierarchy(st.activeMesh);
      st.activeMesh = null;

      if (!isRightChoice) {
        st.hearts -= 1;
        st.perfectStreak = 0;
        setHearts(Math.max(0, st.hearts));
        setPerfectStreak(0);
        setFeedback({
          ok: false,
          text: `Sai đáp án! Đáp án đúng là「${q.options[q.correctIdx]}」— ${q.explanationVi}`,
        });
        playGameSfx("wrong");
        spawnRigidFallingBlock(
          isAxisX ? activePos : st.topPos.x,
          yPos,
          isAxisX ? st.topPos.z : activePos,
          st.topSize.w,
          st.topSize.d,
          "× Sai",
          1,
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 3,
        );
        if (st.hearts <= 0) {
          finishTower(st.score, st.floorIndex);
        } else {
          prepareNextSlab();
        }
        return;
      }

      // Correct answer! Evaluate alignment overlap & cannon-es slice
      const absDelta = Math.abs(delta);
      const isPerfect = absDelta <= 0.24;
      const overlap = isPerfect ? prevDim : prevDim - absDelta;

      if (overlap <= 0.22) {
        // Missed alignment completely
        st.hearts -= 1;
        st.perfectStreak = 0;
        setHearts(Math.max(0, st.hearts));
        setPerfectStreak(0);
        setFeedback({
          ok: false,
          text: `Đúng nghĩa「${q.options[q.correctIdx]}」nhưng đặt trượt khỏi tháp! Mất 1 tim.`,
        });
        playGameSfx("wrong");
        spawnRigidFallingBlock(
          isAxisX ? activePos : st.topPos.x,
          yPos,
          isAxisX ? st.topPos.z : activePos,
          st.topSize.w,
          st.topSize.d,
          q.options[q.correctIdx],
          activeFloor,
          isAxisX ? Math.sign(delta) * 2.4 : 0,
          !isAxisX ? Math.sign(delta) * 2.4 : 0,
        );
        if (st.hearts <= 0) {
          finishTower(st.score, st.floorIndex);
        } else {
          prepareNextSlab();
        }
        return;
      }

      // Landed cleanly (Perfect or Trimmed)
      const nextCenter = isPerfect ? prevPos : prevPos + delta / 2;
      const newW = isAxisX ? overlap : st.topSize.w;
      const newD = !isAxisX ? overlap : st.topSize.d;
      const newX = isAxisX ? nextCenter : st.topPos.x;
      const newZ = !isAxisX ? nextCenter : st.topPos.z;

      const landedMesh = buildSlabMesh(
        newW,
        SLAB_HEIGHT,
        newD,
        q.options[q.correctIdx],
        activeFloor,
      );
      landedMesh.position.set(newX, yPos, newZ);
      scene.add(landedMesh);
      st.towerMeshes.push(landedMesh);

      const staticBody = new CANNON.Body({
        type: CANNON.Body.STATIC,
        shape: new CANNON.Box(new CANNON.Vec3(newW / 2, SLAB_HEIGHT / 2, newD / 2)),
        position: new CANNON.Vec3(newX, yPos, newZ),
      });
      world.addBody(staticBody);
      st.towerBodies.push(staticBody);

      // Cut overhanging lip as a real falling physics rigid-body!
      if (!isPerfect && absDelta > 0.24) {
        const cutSize = absDelta;
        const cutCenterOffset = (overlap / 2 + cutSize / 2) * Math.sign(delta);
        const cutX = isAxisX ? newX + cutCenterOffset : newX;
        const cutZ = !isAxisX ? newZ + cutCenterOffset : newZ;
        spawnRigidFallingBlock(
          cutX,
          yPos,
          cutZ,
          isAxisX ? cutSize : newW,
          !isAxisX ? cutSize : newD,
          "✂",
          activeFloor,
          isAxisX ? Math.sign(delta) * 2.1 : 0,
          !isAxisX ? Math.sign(delta) * 2.1 : 0,
        );
      }

      if (isPerfect) {
        st.perfectStreak += 1;
        spawnPulseRing(newX, yPos, newZ, Math.max(newW, newD));
        playGameSfx("combo");
      } else {
        st.perfectStreak = 0;
        playGameSfx("correct");
      }

      st.topPos = { x: newX, z: newZ };
      st.topSize = { w: newW, d: newD };
      st.floorIndex = activeFloor;

      const pts = isPerfect ? 30 + st.perfectStreak * 5 : 15;
      st.score += pts;

      setFloors(activeFloor);
      setScore(st.score);
      setPerfectStreak(st.perfectStreak);
      setFeedback({
        ok: true,
        text: `${isPerfect ? "TRÙNG TÂM TUYỆT ĐỐI! " : ""}+${pts}đ · ${q.explanationVi}`,
      });
      onEarnXp?.(isPerfect ? 10 : 6);
      void speakJapanese(q.speakText);
      prepareNextSlab();
    };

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

      // Step Cannon-ES physics world
      world.step(1 / 60, dt, 3);

      // Sync falling overhang physics shards to Three.js meshes
      for (let i = st.fallingPieces.length - 1; i >= 0; i -= 1) {
        const p = st.fallingPieces[i];
        p.life -= dt;
        p.mesh.position.set(
          p.body.position.x,
          p.body.position.y,
          p.body.position.z,
        );
        p.mesh.quaternion.set(
          p.body.quaternion.x,
          p.body.quaternion.y,
          p.body.quaternion.z,
          p.body.quaternion.w,
        );
        if (p.life <= 0 || p.body.position.y < -16) {
          world.removeBody(p.body);
          scene.remove(p.mesh);
          disposeThreeHierarchy(p.mesh);
          st.fallingPieces.splice(i, 1);
        }
      }

      // Pulse rings expand & fade
      for (let i = st.pulseRings.length - 1; i >= 0; i -= 1) {
        const pr = st.pulseRings[i];
        pr.life -= dt;
        pr.mesh.scale.addScalar(dt * 2.2);
        (pr.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(
          0,
          pr.life / 0.55,
        );
        if (pr.life <= 0) {
          scene.remove(pr.mesh);
          disposeThreeHierarchy(pr.mesh);
          st.pulseRings.splice(i, 1);
        }
      }

      // Glide active block back & forth when playing
      if (st.phase === "playing" && st.activeMesh) {
        const glideSpeed = Math.min(4.8, 2.35 + st.floorIndex * 0.11);
        st.slidePos += st.slideDir * glideSpeed * dt;
        if (st.slidePos > 3.2) {
          st.slidePos = 3.2;
          st.slideDir = -1;
        } else if (st.slidePos < -3.2) {
          st.slidePos = -3.2;
          st.slideDir = 1;
        }
        const isAxisX = (st.floorIndex + 1) % 2 === 1;
        if (isAxisX) {
          st.activeMesh.position.x = st.slidePos;
        } else {
          st.activeMesh.position.z = st.slidePos;
        }
      }

      // Drift falling sakura blossom petals gently around tower
      const pAttr = petalGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < pAttr.count; i += 1) {
        let py = pAttr.getY(i) - dt * 0.55;
        let px = pAttr.getX(i) + Math.sin(now * 0.0012 + i) * dt * 0.28;
        if (py < -0.2) {
          py = Math.max(8, camera.position.y + 4);
          px = (Math.random() - 0.5) * 14;
        }
        pAttr.setXY(i, px, py);
      }
      pAttr.needsUpdate = true;

      // Smoothly lift camera & sky backdrop as tower grows
      const desiredCamY = st.targetCamY + 3.4;
      camera.position.y += (desiredCamY - camera.position.y) * Math.min(1, dt * 4.5);
      fujiSky.position.y = camera.position.y + 2.6;
      camera.lookAt(0, camera.position.y - 3.6, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      lanternGlowTex.dispose();
      disposeThreeHierarchy(scene);
      renderer.dispose();
    };
  }, [webglSupported, mixedQuestions, finishTower, onEarnXp]);

  const startStackGame = useCallback(() => {
    const st = engineRef.current;
    if (st.scene && st.world) {
      st.towerMeshes.forEach((m) => {
        st.scene?.remove(m);
        disposeThreeHierarchy(m);
      });
      st.towerBodies.forEach((b) => st.world?.removeBody(b));
      st.fallingPieces.forEach((p) => {
        st.world?.removeBody(p.body);
        st.scene?.remove(p.mesh);
        disposeThreeHierarchy(p.mesh);
      });
      if (st.activeMesh) {
        st.scene.remove(st.activeMesh);
        disposeThreeHierarchy(st.activeMesh);
        st.activeMesh = null;
      }
    }

    st.towerMeshes = [];
    st.towerBodies = [];
    st.fallingPieces = [];
    st.topPos = { x: 0, z: 0 };
    st.topSize = { w: BASE_SIZE, d: BASE_SIZE };
    st.floorIndex = 0;
    st.score = 0;
    st.perfectStreak = 0;
    st.hearts = 3;
    st.targetCamY = 2.2;
    st.phase = "playing";

    const firstQ = mixedQuestions[0] ?? PARTICLE_GATE_QUESTIONS[0];
    st.qCursor = 1;
    st.activeQuestion = firstQ;
    setCurrentQ(firstQ);

    if (st.scene) {
      const m = buildSlabMesh(BASE_SIZE, SLAB_HEIGHT, BASE_SIZE, firstQ.options[firstQ.correctIdx], 1);
      st.slidePos = -3.1;
      st.slideDir = 1;
      m.position.set(st.slidePos, SLAB_HEIGHT, 0);
      st.scene.add(m);
      st.activeMesh = m;
    }

    setFloors(0);
    setScore(0);
    setPerfectStreak(0);
    setHearts(3);
    setFeedback(null);
    setPhase("playing");
    playGameSfx("pop");
  }, [mixedQuestions]);

  // Keyboard 1 / 2 / 3 shortcuts
  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (ev: KeyboardEvent) => {
      if (
        ev.target instanceof HTMLInputElement ||
        ev.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (ev.key === "1") engineRef.current.submitAnswer?.(0);
      else if (ev.key === "2") engineRef.current.submitAnswer?.(1);
      else if (ev.key === "3") engineRef.current.submitAnswer?.(2);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-[#b5d8c9] bg-[#edf6f1] text-[#1e6b52]">
                  3D Stack + Vật lý Cannon-es
                </Badge>
                <Badge variant="warning">Cấp {levelLabel}</Badge>
              </div>
              <h2 className="text-lg font-extrabold text-[#171c21]">
                Tháp Ngữ Pháp &amp; Từ Vựng 3D — Canh nhịp &amp; Cắt khối Vật lý
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
                {[
                  { id: "mixed" as const, label: `Tổng hợp (${levelLabel})` },
                  { id: "particle" as const, label: "Trợ từ & Ngữ pháp" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setQuestionFocus(t.id)}
                    className={cn(
                      "min-h-8 rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer",
                      questionFocus === t.id
                        ? "bg-white text-[#171c21] shadow-2xs"
                        : "text-[#5c636a] hover:text-[#171c21]",
                    )}
                  >
                    {t.label}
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
              <Button size="sm" variant="vermilion" onClick={startStackGame}>
                {phase === "playing" ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" /> Xây lại
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Bắt đầu Xây Tháp
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e2dcd0] bg-[#faf8f4] px-3.5 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1 font-extrabold text-[#1e6b52]">
                <Layers className="h-4 w-4" /> Tầng {floors}
              </span>
              <span className="inline-flex items-center gap-1 font-extrabold text-[#171c21]">
                <Trophy className="h-4 w-4 text-[#b8872f]" /> {score} đ
                <span className="font-normal text-[#5c636a]">(Kỷ lục: {bestScore})</span>
              </span>
              {perfectStreak >= 1 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf2f0] px-2 py-0.5 font-extrabold text-[#c9372c]">
                  <Flame className="h-3.5 w-3.5" /> Chuỗi tâm x{perfectStreak}
                </span>
              )}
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

          {/* Active Prompt & 3 Answer Drop Controls */}
          {phase === "playing" && (
            <div className="space-y-2.5 rounded-xl border border-[#e2dcd0] bg-gradient-to-br from-white via-[#fcfbf7] to-[#f6f1e4] p-3.5 shadow-xs sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{currentQ.tag}</Badge>
                  <span className="text-xs font-medium text-[#5c636a]">
                    ({currentQ.hintVi})
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#c9372c]">
                  Canh khối vào tâm tháp rồi bấm phím 1 · 2 · 3 hoặc chạm đáp án đúng!
                </span>
              </div>

              <div className="font-jp text-lg font-extrabold text-[#171c21] sm:text-xl">
                {currentQ.prompt}
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={`${currentQ.id}-${idx}`}
                    type="button"
                    onClick={() => engineRef.current.submitAnswer?.(idx as 0 | 1 | 2)}
                    className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[#e2dcd0] bg-white px-3.5 py-2 text-left text-sm font-bold text-[#171c21] shadow-2xs transition hover:border-[#1e6b52] hover:bg-[#edf6f1] active:scale-[0.98] cursor-pointer"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#f4f1e8] text-xs font-extrabold text-[#5c636a]">
                      {idx + 1}
                    </span>
                    <span className="font-jp truncate">{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {feedback && (
            <div
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold",
                feedback.ok
                  ? "border-[#b5d8c9] bg-[#edf6f1] text-[#16533f]"
                  : "border-[#f0d0cb] bg-[#fdf2f0] text-[#9e261d]",
              )}
            >
              {feedback.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* 3D Canvas — Expanded Cinema Stage */}
          <div
            className={cn(
              "relative w-full overflow-hidden rounded-xl border border-[#dfd8ca] bg-[#f4e8d8] shadow-inner",
              isExpanded
                ? "min-h-[380px] flex-1"
                : "h-[430px] sm:h-[550px] lg:h-[620px]",
            )}
          >
            {webglSupported ? (
              <div ref={mountRef} className="h-full w-full" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center text-sm text-[#5c636a]">
                <Sparkles className="mb-2 h-8 w-8 text-[#b8872f]" />
                Trình duyệt chưa hỗ trợ WebGL 3D.
              </div>
            )}

            {phase === "ready" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#f6f1e4]/75 p-5 text-center backdrop-blur-[2px]">
                <Layers className="h-11 w-11 text-[#1e6b52]" />
                <h3 className="text-xl font-extrabold text-[#171c21] sm:text-2xl">
                  Tháp Ngữ Pháp &amp; Từ Vựng 3D Vật lý
                </h3>
                <p className="max-w-lg text-xs leading-relaxed text-[#5c636a] sm:text-sm">
                  Khối gỗ khắc chữ Nhật sẽ trượt qua lại phía trên vườn thiền Kyoto &amp; núi Phú Sĩ. Chọn <strong>đáp án đúng</strong> đúng lúc khối khớp tâm tháp — phần dư lệch cạnh sẽ bị cắt và rơi thật theo trọng lực <code className="font-mono">cannon-es</code>!
                </p>
                <Button variant="vermilion" size="lg" onClick={startStackGame}>
                  <Play className="h-4 w-4" /> Xây Tầng Đầu Tiên
                </Button>
              </div>
            )}

            {phase === "finished" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#171c21]/82 p-5 text-center text-white backdrop-blur-xs">
                <Trophy className="h-11 w-11 text-[#ecc87c]" />
                <div className="text-2xl font-extrabold">
                  Tháp đạt {floors} tầng · {score} điểm!
                </div>
                <p className="text-xs text-[#cfd5e6]">
                  Kỷ lục tháp cao nhất của bạn: {bestScore} đ
                </p>
                <Button variant="vermilion" size="lg" onClick={startStackGame}>
                  <RotateCcw className="h-4 w-4" /> Thử Xây Cao Hơn
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

