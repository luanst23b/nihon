"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { getOptimalGamePixelRatio } from "@/components/games/webgl-game-helpers";
import {
  buildArchedDrumBridge,
  buildBambooCulm,
  buildDetailedMtFuji,
  buildDetailedPagoda,
  buildDetailedStoneLantern,
  buildDetailedToriiGate,
  buildFloatingRiverLantern,
  buildKyotoMachiya,
  buildOrigamiCraneMesh,
  buildWashitsuSanctuary,
  buildWeepingSakuraBough,
  createJapan3DTextures,
  createJapanSharedMaterials,
  LAKE_FRAG,
  LAKE_VERT,
  SKY_FRAG,
  SKY_VERT,
} from "@/components/japanese/HaruJapan3DBuilders";
import { getRouteAtmosphere } from "@/lib/route-atmosphere";
import { cn } from "@/lib/utils";

/**
 * Rich, Authentic 3D Japan Scenery Backdrop:
 * Fixed fullscreen behind every route, transitioning across:
 * 1. Mt. Fuji ridged peaks, shimmering Lake Kawaguchi, Toro Nagashi lanterns, Chureito Pagoda & Myojin Torii
 * 2. Senbon Torii approach, Kasuga Ishi-doro lanterns, Taiko-bashi Drum Bridge & weeping Sakura trees
 * 3. Kyoto Gion Machiya wooden townhouses, swaying Noren curtains & Arashiyama bamboo grove
 * 4. Washitsu tatami room with Marumado moon window, Shoji screens, Andon lamp & tea table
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

      // 1. Atmospheric Sky Shader Pass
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

      // 2. Main 3D Japanese World (Bright Japanese Spring Morning)
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2("#dbe6f2", 0.0085);
      const camera = new THREE.PerspectiveCamera(44, w0 / h0, 0.1, 150);
      camera.position.set(0, 0.45, 9.5);

      const hemiLight = new THREE.HemisphereLight("#fffaf2", "#8baad2", 1.38);
      const sunLight = new THREE.DirectionalLight("#fff2dc", 2.55);
      sunLight.position.set(9, 5.8, -6);
      const rimLight = new THREE.DirectionalLight("#cfe4ff", 0.95);
      rimLight.position.set(-7, 4, 5);
      scene.add(hemiLight, sunLight, rimLight);

      const tex = createJapan3DTextures(isSoftwareGl);
      const mats = createJapanSharedMaterials(tex);

      // Soft morning sky sparkles (subtle atmospheric shimmer in upper mist)
      const starCount = isSoftwareGl ? 60 : 180;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i += 1) {
        starPos[i * 3] = (Math.random() - 0.5) * 48;
        starPos[i * 3 + 1] = 2.6 + Math.random() * 14;
        starPos[i * 3 + 2] = -12 - Math.random() * 28;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({
        color: "#ffffff",
        size: 0.065,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

      // ACT I: Mt. Fuji + Aerial Perspective Mountain Ranges + Lake Kawaguchi Shader + Pagoda + Torii
      const fujiObj = buildDetailedMtFuji(tex.fujiTex, isSoftwareGl);
      fujiObj.group.position.set(0.45, -2.28, -14.2);
      scene.add(fujiObj.group);

      const hillGeo = new THREE.ConeGeometry(7.2, 2.7, 24);
      const farRidgeMat = new THREE.MeshStandardMaterial({ color: "#7694bc", roughness: 0.92 });
      const midRidgeMat = new THREE.MeshStandardMaterial({ color: "#5574a0", roughness: 0.92 });
      const ridgeSpecs: [number, number, number, number, THREE.Material][] = [
        [-8.2, -2.32, -19.5, 1.15, farRidgeMat],
        [9.8, -2.25, -18.2, 1.1, farRidgeMat],
        [-5.2, -2.35, -13.2, 0.78, midRidgeMat],
        [7.6, -2.30, -11.5, 0.85, midRidgeMat],
      ];
      for (const [hx, hy, hz, hs, hm] of ridgeSpecs) {
        const m = new THREE.Mesh(hillGeo, hm);
        m.position.set(hx, hy, hz);
        m.scale.set(hs * 1.25, hs, hs);
        scene.add(m);
      }

      // Animated Mirror Lake Kawaguchi Plane (GLSL Shader)
      const lakeUniforms = {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uSunColor: { value: new THREE.Color("#ffb67e") },
      };
      const lakeGeo = new THREE.PlaneGeometry(52, 40, 1, 1);
      const lakeMat = new THREE.ShaderMaterial({
        vertexShader: LAKE_VERT,
        fragmentShader: LAKE_FRAG,
        uniforms: lakeUniforms,
        transparent: true,
      });
      const lake = new THREE.Mesh(lakeGeo, lakeMat);
      lake.rotation.x = -Math.PI * 0.5;
      lake.position.set(0, -2.28, -9);
      scene.add(lake);

      // Floating Toro Nagashi water paper lanterns drifting gently on the lake
      const riverLanterns: { mesh: THREE.Group; bx: number; bz: number; phase: number }[] = [];
      const lanternCoords: [number, number][] = [
        [-1.4, 2.2],
        [0.45, 0.85],
        [-2.2, -0.4],
        [4.1, 0.6],
        [0.85, -2.8],
        [-0.95, -4.6],
      ];
      const activeLanternCount = isSoftwareGl ? 3 : lanternCoords.length;
      for (let i = 0; i < activeLanternCount; i += 1) {
        const [lx, lz] = lanternCoords[i];
        const rl = buildFloatingRiverLantern(mats);
        rl.position.set(lx, -2.26, lz);
        rl.rotation.y = i * 0.55;
        scene.add(rl);
        riverLanterns.push({ mesh: rl, bx: lx, bz: lz, phase: i * 1.1 });
      }

      // Mist ribbons drifting across Mt. Fuji & Lake shore
      const mistMat = new THREE.SpriteMaterial({
        map: tex.mistTex,
        color: "#ffdcca",
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      });
      const mistSprites: { sp: THREE.Sprite; bx: number; phase: number }[] = [];
      for (let i = 0; i < (isSoftwareGl ? 6 : 12); i += 1) {
        const sp = new THREE.Sprite(mistMat);
        const bx = -4.0 + i * 1.5;
        sp.position.set(bx, -1.05 + (i % 3) * 0.35, -10.5 - (i % 4) * 1.2);
        sp.scale.set(5.4, 1.5, 1);
        scene.add(sp);
        mistSprites.push({ sp, bx, phase: i * 0.85 });
      }

      // Chureito Five-Story Vermilion Pagoda on the right ridge overlooking Fuji
      const pagoda = buildDetailedPagoda(mats, isSoftwareGl);
      pagoda.position.set(5.45, -2.26, -2.6);
      pagoda.rotation.y = -0.45;
      pagoda.scale.setScalar(1.06);
      scene.add(pagoda);

      // Foreground Lake Myojin Torii Gate with bowed Kasagi cap, "春風" plaque & Chochin lanterns
      const heroTorii = buildDetailedToriiGate(0.92, mats, true, isSoftwareGl);
      heroTorii.group.position.set(2.75, -2.28, 1.95);
      heroTorii.group.rotation.y = -0.26;
      scene.add(heroTorii.group);

      // Detailed Weeping Sakura Boughs framing top-right and distant shore
      const sakuraSpriteMat = new THREE.SpriteMaterial({
        map: tex.sakuraSprigTex,
        color: "#ffebf1",
        transparent: true,
        opacity: 0.86,
        depthWrite: false,
      });
      const rightSakura = buildWeepingSakuraBough(mats, sakuraSpriteMat, "right");
      rightSakura.position.set(6.55, 1.15, 2.05);
      scene.add(rightSakura);

      const midSakura = buildWeepingSakuraBough(mats, sakuraSpriteMat, "left");
      midSakura.position.set(-4.65, -0.55, -2.6);
      midSakura.scale.setScalar(0.85);
      scene.add(midSakura);

      // ACT II: Senbon Torii Approach, Kasuga Stone Lanterns & Taiko-bashi Drum Bridge
      const shrinePathGroup = new THREE.Group();
      const allHangingLanterns: THREE.Group[] = [...heroTorii.lanterns];
      const toriiCount = isSoftwareGl ? 3 : 6;
      for (let i = 0; i < toriiCount; i += 1) {
        const smallTorii = buildDetailedToriiGate(0.68, mats, i % 2 === 0, isSoftwareGl);
        smallTorii.group.position.set(
          1.45 - Math.sin(i * 0.45) * 0.85,
          -2.28,
          -2.2 - i * 1.85
        );
        smallTorii.group.rotation.y = -0.15 + i * 0.04;
        shrinePathGroup.add(smallTorii.group);
        allHangingLanterns.push(...smallTorii.lanterns);

        if (!isSoftwareGl || i < 2) {
          const lantern = buildDetailedStoneLantern(mats);
          lantern.position.set(i % 2 === 0 ? -0.35 : 3.25, -2.28, -1.35 - i * 1.9);
          shrinePathGroup.add(lantern);
        }
      }

      const drumBridge = buildArchedDrumBridge(mats);
      drumBridge.position.set(0.65, -2.18, -12.8);
      drumBridge.rotation.y = Math.PI * 0.48;
      drumBridge.scale.setScalar(0.95);
      shrinePathGroup.add(drumBridge);
      scene.add(shrinePathGroup);

      // ACT III: Kyoto Machiya Townhouses (with Noren curtains) & Segmented Bamboo Grove
      const kyotoGroup = new THREE.Group();
      kyotoGroup.position.set(0, -2.28, -15.5);
      const machiyaMat = new THREE.MeshStandardMaterial({
        map: tex.machiyaTex,
        emissiveMap: tex.machiyaTex,
        emissive: new THREE.Color("#ffb668"),
        emissiveIntensity: 0.46,
        roughness: 0.7,
      });

      const houseCount = isSoftwareGl ? 6 : 16;
      const allNorens: THREE.Mesh[] = [];
      for (let i = 0; i < houseCount; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const hx = side * (3.25 + (i % 3) * 0.62);
        const hz = 1.0 - Math.floor(i / 2) * 1.98;
        const house = buildKyotoMachiya(mats, machiyaMat, i);
        house.group.position.set(hx, 0, hz);
        house.group.rotation.y = side === -1 ? 0.14 : -0.14;
        kyotoGroup.add(house.group);
        allNorens.push(house.noren);
      }

      // Segmented Arashiyama Bamboo Stalks with nodes & leaf clusters
      const bambooCount = isSoftwareGl ? 6 : 22;
      const bambooStalks: { mesh: THREE.Group; phase: number }[] = [];
      for (let i = 0; i < bambooCount; i += 1) {
        const side = i % 2 === 0 ? -1 : 1;
        const bx = side * (4.15 + ((i * 0.87) % 3.2));
        const bz = 2.8 - ((i * 1.13) % 10.5);
        const culm = buildBambooCulm(mats, i, isSoftwareGl);
        culm.position.set(bx, 0, bz);
        culm.rotation.z = side * -0.05;
        kyotoGroup.add(culm);
        bambooStalks.push({ mesh: culm, phase: i * 0.65 });
      }

      // Origami Tsuru Cranes gliding over Kyoto mist
      const craneMat = new THREE.MeshStandardMaterial({
        color: "#fdf6ec",
        emissive: "#d94b3b",
        emissiveIntensity: 0.16,
        side: THREE.DoubleSide,
      });
      const cranes: THREE.Group[] = [];
      for (let i = 0; i < 6; i += 1) {
        const c = buildOrigamiCraneMesh(craneMat);
        c.position.set(-1.5 + i * 1.05, 1.9 + (i % 3) * 0.5, 1.2 - i * 1.1);
        c.scale.setScalar(0.82);
        kyotoGroup.add(c);
        cranes.push(c);
      }
      scene.add(kyotoGroup);

      // ACT IV: Traditional Washitsu Tatami Veranda, Marumado Moon Window & Tea Set
      const shojiPanelMat = new THREE.MeshStandardMaterial({
        map: tex.shojiTex,
        emissiveMap: tex.shojiTex,
        emissive: new THREE.Color("#ffd89b"),
        emissiveIntensity: 0.45,
        roughness: 0.65,
      });
      const tatamiMat = new THREE.MeshStandardMaterial({
        map: tex.tatamiTex,
        roughness: 0.88,
      });
      const sanctuary = buildWashitsuSanctuary(mats, shojiPanelMat, tatamiMat, craneMat);
      sanctuary.group.position.set(0, 0, -28.5);
      scene.add(sanctuary.group);

      // Ambient Golden Hotaru (Firefly) particles drifting gently over water & canal
      const fireflyCount = isSoftwareGl ? 24 : 52;
      const ffPos = new Float32Array(fireflyCount * 3);
      for (let i = 0; i < fireflyCount; i += 1) {
        ffPos[i * 3] = ((i * 2.13) % 14) - 5.5;
        ffPos[i * 3 + 1] = -2.0 + ((i * 0.77) % 2.4);
        ffPos[i * 3 + 2] = 4.5 - ((i * 1.43) % 28);
      }
      const ffGeo = new THREE.BufferGeometry();
      ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
      const ffMat = new THREE.PointsMaterial({
        color: "#ffd97d",
        size: 0.085,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const fireflies = new THREE.Points(ffGeo, ffMat);
      scene.add(fireflies);

      // Drifting 3D Sakura Petals (InstancedMesh)
      const petalCount = isSoftwareGl ? 56 : 220;
      const petalShape = new THREE.Shape();
      petalShape.moveTo(0, -0.075);
      petalShape.quadraticCurveTo(0.055, -0.01, 0.032, 0.065);
      petalShape.lineTo(0, 0.042);
      petalShape.lineTo(-0.032, 0.065);
      petalShape.quadraticCurveTo(-0.055, -0.01, 0, -0.075);
      const petalGeo = new THREE.ShapeGeometry(petalShape);
      const petalMat = new THREE.MeshBasicMaterial({
        color: "#ffd8e4",
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const petalsMesh = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
      const petalSeeds = Array.from({ length: petalCount }, (_, idx) => ({
        x: ((idx * 1.73) % 16) - 6.5,
        y: ((idx * 0.91) % 7.5) - 2.2,
        z: 5.5 - ((idx * 1.37) % 32),
        speed: 0.34 + (idx % 5) * 0.12,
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
      const minFrameMs = isSoftwareGl ? 140 : 0;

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

        lakeUniforms.uTime.value = elapsed;
        lakeUniforms.uProgress.value = smoothP;

        const camZ = 9.5 - smoothP * 33.4;
        const camY =
          0.38 +
          Math.sin(smoothP * Math.PI) * 0.48 -
          Math.max(0, smoothP - 0.65) * 0.55;
        const camX =
          (pointer.x - 0.5) * 0.58 -
          Math.sin(smoothP * Math.PI * 1.15) * 0.36;
        camera.position.set(camX, camY + (pointer.y - 0.5) * 0.25, camZ);
        camera.lookAt(
          1.35 * (1 - smoothP) + 0.45 * smoothP,
          -0.25 + smoothP * 0.15,
          camZ - 12
        );

        // Keep Mt. Fuji towering outside Sanctuary Marumado window as well
        fujiObj.group.position.z = -14.2 - smoothP * 24.5;
        fujiObj.group.visible = true;

        starMat.opacity = Math.max(0.06, 0.25 * (1 - smoothP * 0.45));

        for (const m of mistSprites) {
          m.sp.position.x =
            m.bx + Math.sin(elapsed * 0.24 * motionScale + m.phase) * 0.55;
        }

        for (const rl of riverLanterns) {
          rl.mesh.position.y = -2.26 + Math.sin(elapsed * 1.6 * motionScale + rl.phase) * 0.028;
          rl.mesh.rotation.z = Math.sin(elapsed * 1.2 * motionScale + rl.phase) * 0.04;
        }

        for (let i = 0; i < allHangingLanterns.length; i += 1) {
          allHangingLanterns[i].rotation.z =
            Math.sin(elapsed * 1.8 * motionScale + i) * 0.055;
        }

        kyotoGroup.visible = smoothP > 0.20;
        for (let i = 0; i < allNorens.length; i += 1) {
          allNorens[i].rotation.x = Math.sin(elapsed * 1.7 * motionScale + i) * 0.08;
        }
        for (const b of bambooStalks) {
          b.mesh.rotation.x = Math.sin(elapsed * 1.1 * motionScale + b.phase) * 0.025;
        }
        for (let i = 0; i < cranes.length; i += 1) {
          cranes[i].position.y =
            1.9 + (i % 3) * 0.5 + Math.sin(elapsed * 1.3 * motionScale + i) * 0.16;
          cranes[i].rotation.y = Math.sin(elapsed * 0.45 * motionScale + i) * 0.45;
        }

        sanctuary.group.visible = smoothP > 0.72;
        sanctuary.craneA.position.y = 0.92 + Math.sin(elapsed * 1.15 * motionScale) * 0.12;
        sanctuary.craneA.rotation.y = Math.sin(elapsed * 0.5 * motionScale) * 0.35;
        sanctuary.craneB.position.y = 1.25 + Math.cos(elapsed * 1.25 * motionScale) * 0.11;
        sanctuary.craneB.rotation.y = -Math.sin(elapsed * 0.45 * motionScale) * 0.4;

        ffMat.opacity = 0.42 + Math.sin(elapsed * 2.2 * motionScale) * 0.26;
        fireflies.position.y = Math.sin(elapsed * 0.75 * motionScale) * 0.18;

        for (let i = 0; i < petalCount; i += 1) {
          const s = petalSeeds[i];
          const fall = ((elapsed * s.speed * motionScale + s.phase) % 7.5);
          const py = 5.0 - fall;
          const px = s.x - ((elapsed * 0.28 * s.drift * motionScale + s.phase) % 14) + 5;
          pDummy.position.set(px, py, s.z - smoothP * 24);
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

        skyQuad.geometry.dispose();
        skyMat.dispose();
        starGeo.dispose();
        starMat.dispose();
        fujiObj.dispose();
        hillGeo.dispose();
        farRidgeMat.dispose();
        midRidgeMat.dispose();
        lakeGeo.dispose();
        lakeMat.dispose();
        mistMat.dispose();
        sakuraSpriteMat.dispose();
        machiyaMat.dispose();
        craneMat.dispose();
        shojiPanelMat.dispose();
        tatamiMat.dispose();
        ffGeo.dispose();
        ffMat.dispose();
        petalGeo.dispose();
        petalMat.dispose();

        tex.disposeAll();
        mats.disposeAll();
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
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#dfe9f4]",
        className
      )}
    >
      <div ref={hostRef} className="h-full w-full" />
      {/* Light morning mist gradient on the left ensures crisp dark-ink headline readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(252, 248, 242, 0.65) 0%, rgba(252, 248, 242, 0.28) 46%, rgba(252, 248, 242, 0.04) 100%)",
        }}
      />
    </div>
  );
}
