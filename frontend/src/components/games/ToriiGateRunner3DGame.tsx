"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Flame,
  Footprints,
  Heart,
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
import type { Vocabulary } from "@/types";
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

type RunnerSubMode = "particle" | "vocab";

const LANE_X = [-2.55, 0, 2.55] as const;

function buildRunnerAvatar(glowTex: THREE.Texture): {
  group: THREE.Group;
  scarf: THREE.Mesh;
} {
  const g = new THREE.Group();

  // Daruma red lacquer body with lucky gold markings
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 20, 16),
    new THREE.MeshLambertMaterial({
      color: 0xd4382c,
    }),
  );
  body.scale.set(1, 1.14, 1);
  g.add(body);

  // Gold belt ring + sacred shrine Suzu bell in back
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(0.45, 0.046, 8, 24),
    new THREE.MeshLambertMaterial({ color: 0xf5d482, emissive: 0x6b4b12 }),
  );
  belt.rotation.x = Math.PI / 2;
  belt.position.y = -0.08;
  g.add(belt);

  // Hand-painted Daruma lucky face texture (looking back toward camera / sideways flair)
  const faceTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = "#fef4dc";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#171c21";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    // Expressive eyebrows & determined eyes
    ctx.beginPath();
    ctx.moveTo(26, 46);
    ctx.quadraticCurveTo(42, 34, 54, 46);
    ctx.moveTo(74, 46);
    ctx.quadraticCurveTo(86, 34, 102, 46);
    ctx.stroke();
    ctx.fillStyle = "#171c21";
    ctx.beginPath();
    ctx.arc(42, 68, 10, 0, Math.PI * 2);
    ctx.arc(86, 68, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(45, 65, 3, 0, Math.PI * 2);
    ctx.arc(89, 65, 3, 0, Math.PI * 2);
    ctx.fill();
    // Rosy cheeks + mustache trim
    ctx.fillStyle = "rgba(212, 56, 44, 0.35)";
    ctx.beginPath();
    ctx.arc(28, 86, 9, 0, Math.PI * 2);
    ctx.arc(100, 86, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  const face = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 14),
    new THREE.MeshLambertMaterial({ map: faceTex }),
  );
  face.rotation.y = -Math.PI / 2;
  face.position.set(0, 0.16, 0.28);
  g.add(face);

  // Fluttering golden-crimson hero scarf trailing behind shoulder
  const scarf = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.08, 0.72),
    new THREE.MeshLambertMaterial({ color: 0xeeb849, emissive: 0x5c3b08 }),
  );
  scarf.position.set(0.32, 0.08, 0.44);
  scarf.rotation.y = 0.22;
  g.add(scarf);

  // Glowing ground speed ring + soft shadow disc
  const auraDisc = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffd27d,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  auraDisc.scale.set(1.65, 0.7, 1);
  auraDisc.position.set(0, -0.35, 0);
  g.add(auraDisc);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.52, 20),
    new THREE.MeshBasicMaterial({
      color: 0x171c21,
      transparent: true,
      opacity: 0.3,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.5;
  g.add(shadow);

  return { group: g, scarf };
}

function buildGateRowGroup(q: GateQuestion): THREE.Group {
  const row = new THREE.Group();

  LANE_X.forEach((lx, laneIdx) => {
    const laneTheme =
      laneIdx === 0
        ? { hex: 0x1e6b52, css: "#1e6b52", badge: "Trái 1" }
        : laneIdx === 1
          ? { hex: 0xc97b1e, css: "#b8741e", badge: "Giữa 2" }
          : { hex: 0x264b73, css: "#264b73", badge: "Phải 3" };

    const gate = buildScenographicTorii({
      span: 1.92,
      height: 3.15,
      lacquerColor: 0xd1382c,
      plaqueLabel: "門",
    });
    gate.position.set(lx, 0, 0);

    // Ornate Ema wooden option signboard below beam
    const optionText = q.options[laneIdx] ?? "";
    const tex = makeCanvasTexture(360, 176, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      drawRoundedCanvasRect(ctx, 8, 8, w - 16, h - 16, 22);
      ctx.fillStyle = "#fffdf6";
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = laneTheme.css;
      ctx.stroke();

      // Top lane pill tag
      ctx.fillStyle = laneTheme.css;
      drawRoundedCanvasRect(ctx, w / 2 - 58, 18, 116, 30, 12);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = '800 18px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(laneTheme.badge, w / 2, 34);

      ctx.fillStyle = "#171c21";
      const size = optionText.length <= 2 ? 78 : optionText.length <= 5 ? 52 : 36;
      ctx.font = `800 ${size}px "Noto Sans JP", system-ui, sans-serif`;
      ctx.fillText(optionText, w / 2, h * 0.64, w - 42);
    });

    const boardMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.88, 0.94),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
    );
    boardMesh.position.set(0, 1.9, 0.14);

    // Luminous lane energy portal curtain
    const curtain = new THREE.Mesh(
      new THREE.PlaneGeometry(1.76, 2.55),
      new THREE.MeshBasicMaterial({
        color: laneTheme.hex,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
      }),
    );
    curtain.position.set(0, 1.28, -0.02);

    gate.add(boardMesh, curtain);
    row.add(gate);
  });

  return row;
}

export function ToriiGateRunner3DGame({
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
  const swipeStartRef = useRef<number | null>(null);
  const { isExpanded, toggleExpand } = useStageFullscreen(stageRootRef);

  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());
  const [subMode, setSubMode] = useState<RunnerSubMode>("particle");
  const [phase, setPhase] = useState<"ready" | "playing" | "finished">("ready");
  const [lane, setLane] = useState<0 | 1 | 2>(1);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [gatesCleared, setGatesCleared] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [currentQ, setCurrentQ] = useState<GateQuestion>(PARTICLE_GATE_QUESTIONS[0]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === "undefined") return 0;
    const saved = Number(localStorage.getItem("haru_game_best_runner3d") || "0");
    return Number.isFinite(saved) ? saved : 0;
  });

  const questionPool = useMemo(
    () =>
      subMode === "vocab"
        ? buildVocabGateQuestions(items)
        : PARTICLE_GATE_QUESTIONS,
    [subMode, items],
  );

  const runnerRef = useRef({
    phase: "ready" as "ready" | "playing" | "finished",
    scene: null as THREE.Scene | null,
    targetLane: 1 as 0 | 1 | 2,
    runnerX: 0,
    gateGroup: null as THREE.Group | null,
    gateZ: -25,
    activeQuestion: PARTICLE_GATE_QUESTIONS[0] as GateQuestion,
    qCursor: 0,
    score: 0,
    combo: 0,
    cleared: 0,
    hearts: 3,
    shakeTime: 0,
    jumpImpulse: 0,
  });

  const finishRun = useCallback(
    (finalScore: number, clearedCount: number) => {
      const r = runnerRef.current;
      r.phase = "finished";
      setPhase("finished");
      if (finalScore > bestScore) {
        setBestScore(finalScore);
        if (typeof window !== "undefined") {
          window.localStorage.setItem("haru_game_best_runner3d", String(finalScore));
        }
      }
      if (clearedCount >= 6) {
        playGameSfx("win");
        void celebrateBambooSakura("grand");
      }
    },
    [bestScore],
  );

  const selectLane = useCallback((nextLane: 0 | 1 | 2) => {
    runnerRef.current.targetLane = nextLane;
    setLane(nextLane);
  }, []);

  const shiftLane = useCallback((delta: -1 | 1) => {
    const next = Math.max(0, Math.min(2, runnerRef.current.targetLane + delta)) as
      | 0
      | 1
      | 2;
    runnerRef.current.targetLane = next;
    setLane(next);
  }, []);

  useEffect(() => {
    if (!webglSupported) return;
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(300, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4e3cf);
    scene.fog = new THREE.Fog(0xf4ddc4, 18, 46);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 130);
    camera.position.set(0, 3.25, 6.4);
    camera.lookAt(0, 1.4, -9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    configureVibrantRenderer(renderer);
    renderer.setPixelRatio(getOptimalGamePixelRatio(renderer));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffe6cc, 0x70563c, 0.95);
    const sun = new THREE.DirectionalLight(0xffdfb0, 1.35);
    sun.position.set(5, 13, 8);
    scene.add(hemi, sun);

    // Golden-Hour Kyoto Fushimi Inari Dusk Sky Backdrop (ultra-wide to prevent side seams)
    const sunsetSky = createSkyBackdropPlane({
      width: 120,
      height: 46,
      topColor: "#e6a77e",
      midColor: "#f7cfa4",
      horizonColor: "#fbe7cb",
      mountainFar: "#996c6b",
      mountainNear: "#5c454a",
      sunOrMoon: {
        xRatio: 0.5,
        yRatio: 0.42,
        radiusRatio: 0.08,
        core: "#fff9dc",
        glow: "rgba(255, 214, 140, 0.72)",
      },
      pagodaSilhouette: true,
    });
    sunsetSky.position.set(0, 9.2, -38);
    scene.add(sunsetSky);

    const lanternGlowTex = makeRadialGlowTexture(
      "rgba(255, 240, 195, 0.95)",
      "rgba(246, 175, 95, 0.38)",
      "rgba(246, 175, 95, 0)",
      96,
    );

    // Mossy Side Terrain + Sculpted Shrine Cobblestone Promenade
    const outerLawn = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 82),
      new THREE.MeshLambertMaterial({ color: 0x5c7856 }),
    );
    outerLawn.rotation.x = -Math.PI / 2;
    outerLawn.position.set(0, -0.04, -22);
    scene.add(outerLawn);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(9.4, 72),
      new THREE.MeshLambertMaterial({ color: 0xe6d6b8 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -22);
    scene.add(floor);

    // Vermilion Curb Strips + Twin Glowing Lane Tracks
    const curbMat = new THREE.MeshLambertMaterial({ color: 0xb83328 });
    [-4.75, 4.75].forEach((cx) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 72), curbMat);
      curb.position.set(cx, 0.08, -22);
      scene.add(curb);
    });

    const dividerMat = new THREE.MeshBasicMaterial({
      color: 0xc9372c,
      transparent: true,
      opacity: 0.32,
    });
    [-1.275, 1.275].forEach((dx) => {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 72), dividerMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(dx, 0.018, -22);
      scene.add(strip);
    });

    const planks: THREE.Mesh[] = [];
    const plankGeo = new THREE.BoxGeometry(8.5, 0.045, 0.55);
    const plankMat = new THREE.MeshLambertMaterial({ color: 0xc9a370 });
    for (let i = 0; i < 12; i += 1) {
      const pl = new THREE.Mesh(plankGeo, plankMat);
      pl.position.set(0, 0.012, 4 - i * 4.2);
      scene.add(pl);
      planks.push(pl);
    }

    // Pooled Scrolling Shrine Avenue Props (Stone Toro Lanterns + Sakura Trees)
    const stoneMat = new THREE.MeshLambertMaterial({ color: 0x8d9199 });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe4a0 });
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x4b3328 });
    const petalMatA = new THREE.MeshLambertMaterial({ color: 0xf7b2c4 });
    const petalMatB = new THREE.MeshLambertMaterial({ color: 0xfcd7e0 });

    const sideProps: THREE.Group[] = [];
    for (let s = 0; s < 6; s += 1) {
      const zPos = 2 - s * 7.8;
      const toroL = buildStoneToroLantern(stoneMat, lampGlowMat, lanternGlowTex, 1.15);
      toroL.position.set(-5.35, 0, zPos);
      const toroR = buildStoneToroLantern(stoneMat, lampGlowMat, lanternGlowTex, 1.15);
      toroR.position.set(5.35, 0, zPos);
      scene.add(toroL, toroR);
      sideProps.push(toroL, toroR);

      if (s % 2 === 0) {
        const treeL = buildSakuraTree(trunkMat, petalMatA, petalMatB, 1.25);
        treeL.position.set(-7.6, 0, zPos - 2.5);
        const treeR = buildSakuraTree(trunkMat, petalMatB, petalMatA, 1.25);
        treeR.position.set(7.6, 0, zPos - 2.5);
        scene.add(treeL, treeR);
        sideProps.push(treeL, treeR);
      }
    }

    // Drifting sakura petals
    const petalCount = 75;
    const petalPos = new Float32Array(petalCount * 3);
    for (let i = 0; i < petalCount; i += 1) {
      petalPos[i * 3] = (Math.random() - 0.5) * 14;
      petalPos[i * 3 + 1] = 0.6 + Math.random() * 5.2;
      petalPos[i * 3 + 2] = 4 - Math.random() * 38;
    }
    const petalGeo = new THREE.BufferGeometry();
    petalGeo.setAttribute("position", new THREE.BufferAttribute(petalPos, 3));
    const petalPoints = new THREE.Points(
      petalGeo,
      new THREE.PointsMaterial({ color: 0xf78da6, size: 0.18, transparent: true, opacity: 0.9 }),
    );
    scene.add(petalPoints);

    // Upgraded Daruma Hero Runner
    const { group: runner, scarf } = buildRunnerAvatar(lanternGlowTex);
    runner.position.set(0, 0.52, 2.1);
    scene.add(runner);

    const rSt = runnerRef.current;
    rSt.scene = scene;

    const spawnGateWave = () => {
      if (rSt.gateGroup) {
        scene.remove(rSt.gateGroup);
        disposeThreeHierarchy(rSt.gateGroup);
      }
      const nextQ = questionPool[rSt.qCursor % questionPool.length];
      rSt.qCursor += 1;
      rSt.activeQuestion = nextQ;
      setCurrentQ(nextQ);

      const group = buildGateRowGroup(nextQ);
      rSt.gateZ = -26;
      group.position.set(0, 0, rSt.gateZ);
      scene.add(group);
      rSt.gateGroup = group;
    };

    if (rSt.phase === "ready") {
      spawnGateWave();
      rSt.gateZ = -13;
      if (rSt.gateGroup) rSt.gateGroup.position.z = rSt.gateZ;
    }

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

      // Runner horizontal lerp + tilt + scarf flutter + hop
      const destX = LANE_X[rSt.targetLane];
      const dx = destX - rSt.runnerX;
      rSt.runnerX += dx * Math.min(1, dt * 13);
      runner.position.x = rSt.runnerX;
      runner.rotation.z = THREE.MathUtils.clamp(-dx * 0.25, -0.35, 0.35);
      scarf.rotation.y = Math.sin(now * 0.018) * 0.28;
      scarf.rotation.x = Math.cos(now * 0.015) * 0.12 - 0.15;

      const speedRun =
        rSt.phase === "playing" ? Math.min(13.2, 6.2 + rSt.cleared * 0.35) : 2.2;

      if (rSt.jumpImpulse > 0) {
        rSt.jumpImpulse = Math.max(0, rSt.jumpImpulse - dt * 3.2);
      }
      const targetFov = rSt.jumpImpulse > 0.2 ? 61 : 56;
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 8);
      camera.updateProjectionMatrix();

      const baseHop = rSt.phase === "playing" ? Math.abs(Math.sin(now * 0.011)) * 0.18 : 0.05;
      runner.position.y = 0.52 + baseHop + Math.sin(rSt.jumpImpulse * Math.PI) * 0.65;

      // Scroll wooden planks & roadside Toros / Sakura trees toward camera
      for (const pl of planks) {
        pl.position.z += speedRun * dt;
        if (pl.position.z > 6.5) {
          pl.position.z -= 12 * 4.2;
        }
      }
      for (const sp of sideProps) {
        sp.position.z += speedRun * dt;
        if (sp.position.z > 8.5) {
          sp.position.z -= 6 * 7.8;
        }
      }

      // Petal wind drift
      const pAttr = petalGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < pAttr.count; i += 1) {
        let pz = pAttr.getZ(i) + speedRun * 0.45 * dt;
        let py = pAttr.getY(i) - dt * 0.55;
        if (pz > 5 || py < 0.2) {
          pz = -30;
          py = 1.5 + Math.random() * 3.5;
        }
        pAttr.setY(i, py);
        pAttr.setZ(i, pz);
      }
      pAttr.needsUpdate = true;

      // Advance gate wave & evaluate lane collision at runner Z (2.1)
      if (rSt.phase === "playing" && rSt.gateGroup) {
        rSt.gateZ += speedRun * dt;
        rSt.gateGroup.position.z = rSt.gateZ;

        if (rSt.gateZ >= 1.95) {
          const hitQ = rSt.activeQuestion;
          const isHit = rSt.targetLane === hitQ.correctIdx;

          if (isHit) {
            rSt.combo += 1;
            rSt.cleared += 1;
            const pts = 15 + Math.min(25, rSt.combo * 4);
            rSt.score += pts;
            rSt.jumpImpulse = 1;

            setScore(rSt.score);
            setCombo(rSt.combo);
            setGatesCleared(rSt.cleared);
            setFeedback({
              ok: true,
              text: `+${pts}đ · Chính xác! ${hitQ.explanationVi}`,
            });
            playGameSfx(rSt.combo >= 3 ? "combo" : "correct");
            onEarnXp?.(8);
            void speakJapanese(hitQ.speakText);
            spawnGateWave();
          } else {
            rSt.hearts -= 1;
            rSt.combo = 0;
            rSt.shakeTime = 0.28;
            setHearts(Math.max(0, rSt.hearts));
            setCombo(0);
            setFeedback({
              ok: false,
              text: `Đâm nhầm cổng! Đáp án đúng:「${hitQ.options[hitQ.correctIdx]}」— ${hitQ.explanationVi}`,
            });
            playGameSfx("wrong");

            if (rSt.hearts <= 0) {
              finishRun(rSt.score, rSt.cleared);
            } else {
              spawnGateWave();
            }
          }
        }
      }

      // Micro camera shake on collision
      if (rSt.shakeTime > 0) {
        rSt.shakeTime = Math.max(0, rSt.shakeTime - dt);
        camera.position.x = Math.sin(now * 0.08) * 0.22;
      } else {
        camera.position.x += (rSt.runnerX * 0.22 - camera.position.x) * Math.min(1, dt * 6);
      }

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
  }, [webglSupported, questionPool, finishRun, onEarnXp]);

  const startRunner = useCallback(() => {
    const rSt = runnerRef.current;
    rSt.score = 0;
    rSt.combo = 0;
    rSt.cleared = 0;
    rSt.hearts = 3;
    rSt.targetLane = 1;
    rSt.runnerX = 0;
    rSt.qCursor = 1;
    rSt.phase = "playing";

    const firstQ = questionPool[0] ?? PARTICLE_GATE_QUESTIONS[0];
    rSt.activeQuestion = firstQ;
    if (rSt.scene) {
      if (rSt.gateGroup) {
        rSt.scene.remove(rSt.gateGroup);
        disposeThreeHierarchy(rSt.gateGroup);
      }
      const grp = buildGateRowGroup(firstQ);
      rSt.gateZ = -26;
      grp.position.set(0, 0, rSt.gateZ);
      rSt.scene.add(grp);
      rSt.gateGroup = grp;
    }

    setLane(1);
    setScore(0);
    setCombo(0);
    setGatesCleared(0);
    setHearts(3);
    setCurrentQ(firstQ);
    setFeedback(null);
    setPhase("playing");
    playGameSfx("pop");
  }, [questionPool]);

  // Keyboard arrows / A-D / 1-2-3 lane controls
  useEffect(() => {
    if (phase !== "playing") return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (
        ev.target instanceof HTMLInputElement ||
        ev.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") {
        ev.preventDefault();
        shiftLane(-1);
      } else if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") {
        ev.preventDefault();
        shiftLane(1);
      } else if (ev.key === "1") {
        selectLane(0);
      } else if (ev.key === "2") {
        selectLane(1);
      } else if (ev.key === "3") {
        selectLane(2);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, shiftLane, selectLane]);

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
                <Badge className="border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c]">
                  3D Torii Gate Runner · WebGL
                </Badge>
                <Badge variant="primary">
                  {subMode === "particle" ? "Trợ từ & Ngữ pháp" : `Từ vựng ${levelLabel}`}
                </Badge>
              </div>
              <h2 className="text-lg font-extrabold text-[#171c21]">
                Đấu trường Cổng 3D — Chạy Chọn Cổng Trợ Từ &amp; Nghĩa Đúng
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
                {[
                  { id: "particle" as const, label: "Trợ từ & Tự-Tha" },
                  { id: "vocab" as const, label: `Từ vựng (${levelLabel})` },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSubMode(m.id)}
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
              <Button size="sm" variant="vermilion" onClick={startRunner}>
                {phase === "playing" ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" /> Chạy lại
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Bắt đầu Chạy 3D
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Status Bar */}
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
              <span className="inline-flex items-center gap-1 font-semibold text-[#1e6b52]">
                <Footprints className="h-3.5 w-3.5" /> Vượt qua: {gatesCleared} cổng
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

          {/* Active Prompt Header */}
          {phase === "playing" && (
            <div className="rounded-xl border border-[#e2dcd0] bg-gradient-to-r from-[#fcfbf7] via-white to-[#f6f1e4] p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="warning">{currentQ.tag}</Badge>
                  <span className="text-xs font-medium text-[#5c636a]">
                    Gợi ý: {currentQ.hintVi}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#1e6b52]">
                  Dùng phím ← → / A D hoặc chạm làn bên dưới
                </span>
              </div>
              <div className="font-jp mt-1.5 text-lg font-extrabold text-[#171c21] sm:text-xl">
                {currentQ.prompt}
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

          {/* 3D Torii Alley Canvas — Expanded Cinema Stage with Swipe + Tap Zone */}
          <div
            className={cn(
              "relative w-full overflow-hidden rounded-xl border border-[#dfd8ca] bg-[#f4e3cf] shadow-inner",
              isExpanded
                ? "min-h-[380px] flex-1"
                : "h-[430px] sm:h-[550px] lg:h-[620px]",
            )}
            onTouchStart={(e) => {
              swipeStartRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = swipeStartRef.current;
              swipeStartRef.current = null;
              const end = e.changedTouches[0]?.clientX;
              if (start === null || typeof end !== "number") return;
              const dx = end - start;
              if (Math.abs(dx) > 36) {
                shiftLane(dx < 0 ? -1 : 1);
              }
            }}
            onClick={(e) => {
              if (phase !== "playing") return;
              const rect = e.currentTarget.getBoundingClientRect();
              const relX = (e.clientX - rect.left) / rect.width;
              if (relX < 0.34) selectLane(0);
              else if (relX < 0.67) selectLane(1);
              else selectLane(2);
            }}
          >
            {webglSupported ? (
              <div ref={mountRef} className="h-full w-full cursor-pointer" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center text-sm text-[#5c636a]">
                <Sparkles className="mb-2 h-8 w-8 text-[#c9372c]" />
                Trình duyệt chưa hỗ trợ WebGL 3D.
              </div>
            )}

            {phase === "ready" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#f6f1e4]/75 p-5 text-center backdrop-blur-[2px]">
                <Footprints className="h-11 w-11 text-[#c9372c]" />
                <h3 className="text-xl font-extrabold text-[#171c21] sm:text-2xl">
                  Đường Đền Fushimi Inari · Chạy Chọn Cổng 3D
                </h3>
                <p className="max-w-lg text-xs leading-relaxed text-[#5c636a] sm:text-sm">
                  Điều khiển Daruma khăn vàng chạy dọc đại lộ cổng đền Kyoto rợp hoa anh đào qua <strong>3 cổng Torii (Trái · Giữa · Phải)</strong> mang trợ từ / từ vựng đang lao tới!
                </p>
                <Button variant="vermilion" size="lg" onClick={startRunner}>
                  <Play className="h-4 w-4" /> Xuất phát ngay
                </Button>
              </div>
            )}

            {phase === "finished" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#171c21]/82 p-5 text-center text-white backdrop-blur-xs">
                <Trophy className="h-11 w-11 text-[#ecc87c]" />
                <div className="text-2xl font-extrabold">
                  Vượt qua {gatesCleared} cổng Torii · {score} điểm!
                </div>
                <p className="text-xs text-[#cfd5e6]">
                  Kỷ lục chạy cổng 3D của bạn: {bestScore} đ
                </p>
                <Button variant="vermilion" size="lg" onClick={startRunner}>
                  <RotateCcw className="h-4 w-4" /> Chạy lượt mới
                </Button>
              </div>
            )}
          </div>

          {/* Tactile 3-Lane Pad for Mobile & Desktop Quick Switch */}
          <div className="grid grid-cols-3 gap-2">
            {([0, 1, 2] as const).map((idx) => {
              const isActive = lane === idx;
              const optText = currentQ.options[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={phase !== "playing"}
                  onClick={() => selectLane(idx)}
                  className={cn(
                    "flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2 transition active:scale-[0.98] cursor-pointer disabled:opacity-60",
                    isActive
                      ? "border-[#c9372c] bg-[#fdf2f0] text-[#c9372c] shadow-xs ring-1 ring-[#c9372c]/25"
                      : "border-[#e2dcd0] bg-[#faf8f4] text-[#171c21] hover:border-[#cfa96b]",
                  )}
                >
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-bold opacity-75">
                    {idx === 0 && <ArrowLeft className="h-3 w-3" />}
                    {idx === 1 && <ArrowUp className="h-3 w-3" />}
                    {idx === 0 ? "Làn Trái" : idx === 1 ? "Làn Giữa" : "Làn Phải"}
                    {idx === 2 && <ArrowRight className="h-3 w-3" />}
                  </span>
                  <span className="font-jp max-w-full truncate text-sm font-extrabold">
                    {optText}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

