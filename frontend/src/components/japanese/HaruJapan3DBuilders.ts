import * as THREE from "three";

export const SKY_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

export const SKY_FRAG = `
precision highp float;
uniform float uProgress;
uniform float uTime;
uniform vec3 uRouteTint;
varying vec2 vUv;

void main() {
  // Act I: Clear Sunlit Spring Morning over Mt. Fuji & Lake Kawaguchi
  vec3 fujiTop = vec3(0.32, 0.58, 0.86);
  vec3 fujiMid = vec3(0.60, 0.78, 0.93);
  vec3 fujiBot = vec3(0.97, 0.86, 0.85);

  // Act II: Sakura Blossom & Senbon Torii Morning Glow
  vec3 toriiTop = vec3(0.36, 0.56, 0.84);
  vec3 toriiMid = vec3(0.68, 0.75, 0.90);
  vec3 toriiBot = vec3(0.97, 0.82, 0.85);

  // Act III: Kyoto River Canal & Arashiyama Bamboo Sunbeams
  vec3 kyotoTop = vec3(0.32, 0.60, 0.78);
  vec3 kyotoMid = vec3(0.58, 0.80, 0.84);
  vec3 kyotoBot = vec3(0.94, 0.91, 0.83);

  // Act IV: Sunlit Washitsu Shoji Veranda Sanctuary
  vec3 shojiTop = vec3(0.45, 0.64, 0.84);
  vec3 shojiMid = vec3(0.76, 0.82, 0.86);
  vec3 shojiBot = vec3(0.96, 0.89, 0.78);

  float t1 = smoothstep(0.18, 0.46, uProgress);
  float t2 = smoothstep(0.46, 0.75, uProgress);
  float t3 = smoothstep(0.75, 0.98, uProgress);

  vec3 topCol = mix(mix(mix(fujiTop, toriiTop, t1), kyotoTop, t2), shojiTop, t3);
  vec3 midCol = mix(mix(mix(fujiMid, toriiMid, t1), kyotoMid, t2), shojiMid, t3);
  vec3 botCol = mix(mix(mix(fujiBot, toriiBot, t1), kyotoBot, t2), shojiBot, t3);

  // Subtle pastel tint from active route palette
  topCol = mix(topCol, uRouteTint * 0.65 + vec3(0.32), 0.14);
  botCol = mix(botCol, uRouteTint * 0.45 + vec3(0.55), 0.12);

  float h = clamp(vUv.y, 0.0, 1.0);
  vec3 col = mix(botCol, midCol, smoothstep(0.0, 0.42, h));
  col = mix(col, topCol, smoothstep(0.34, 0.96, h));

  // Warm spring sun glow behind Mt. Fuji shoulder
  float sunBand = exp(-pow((vUv.y - 0.36) * 3.6, 2.0)) * exp(-pow((vUv.x - 0.62) * 1.85, 2.0));
  col += vec3(1.0, 0.84, 0.66) * sunBand * (0.28 - 0.10 * t2);

  // Bright morning sun disc peeking gently above Fuji horizon
  float discDist = length((vUv - vec2(0.62, 0.55)) * vec2(1.62, 1.0));
  float sunDisc = (1.0 - smoothstep(0.048, 0.082, discDist)) * (1.0 - smoothstep(0.42, 0.86, uProgress));
  col += vec3(1.0, 0.96, 0.86) * sunDisc * 0.45;
  float halo = exp(-discDist * 8.5) * (1.0 - smoothstep(0.42, 0.86, uProgress));
  col += vec3(1.0, 0.88, 0.72) * halo * 0.24;

  // Airy soft daylight clouds drifting across upper sky
  float wisps = sin(vUv.x * 8.0 + uTime * 0.04) * cos(vUv.y * 16.0 - 2.0) * 0.5 + 0.5;
  col += vec3(1.0, 0.98, 0.96) * wisps * smoothstep(0.28, 0.72, h) * (1.0 - smoothstep(0.72, 0.98, h)) * 0.08;

  // Soft sunlit Washi morning mist on left side keeps dark Sumi text crystal clear
  float leftCalm = smoothstep(0.58, 0.06, vUv.x);
  col = mix(col, vec3(0.95, 0.93, 0.89), leftCalm * 0.38);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export const LAKE_VERT = `
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const LAKE_FRAG = `
precision highp float;
uniform float uTime;
uniform float uProgress;
uniform vec3 uSunColor;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  float waveA = sin(vWorldPos.z * 5.2 + uTime * 1.45 + vWorldPos.x * 0.9);
  float waveB = cos(vWorldPos.z * 9.8 - uTime * 1.15 - vWorldPos.x * 1.6);
  float ripple = (waveA * 0.6 + waveB * 0.4);

  // Crisp reflective azure lake blending toward warm sakura-sky horizon
  float distFade = clamp((2.5 - vWorldPos.z) / 22.0, 0.0, 1.0);
  vec3 deepWater = vec3(0.24, 0.43, 0.66);
  vec3 horizonWater = vec3(0.74, 0.70, 0.76);
  vec3 col = mix(deepWater, horizonWater, distFade * 0.76);

  // Bright morning sunlight path sparkling across lake ripples
  float sunTrack = exp(-pow((vWorldPos.x - 1.2 + ripple * 0.18) * 0.52, 2.0));
  float sunSparkle = pow(max(0.0, ripple * 0.5 + 0.5), 4.0);
  col += vec3(1.0, 0.93, 0.80) * sunTrack * (0.20 + sunSparkle * 0.28) * (1.0 - smoothstep(0.60, 0.95, uProgress));

  // Warm vermilion Torii & Chochin reflection on bright water
  float toriiGlow = exp(-pow((vWorldPos.x - 2.7 + ripple * 0.12) * 0.72, 2.0)) * exp(-pow((vWorldPos.z - 0.8) * 0.35, 2.0));
  col += vec3(0.88, 0.36, 0.28) * toriiGlow * (0.22 + sunSparkle * 0.18);

  // Soft golden Pagoda shimmer
  float pagodaGlow = exp(-pow((vWorldPos.x - 5.3 + ripple * 0.14) * 0.68, 2.0)) * exp(-pow((vWorldPos.z + 2.4) * 0.32, 2.0));
  col += uSunColor * pagodaGlow * 0.14;

  // Gentle misty lake shore horizon blend
  col = mix(col, vec3(0.82, 0.84, 0.88), smoothstep(0.65, 1.0, distFade) * 0.42);

  gl_FragColor = vec4(col, 0.96);
}
`;

export interface Japan3DTextures {
  fujiTex: THREE.CanvasTexture;
  chochinTex: THREE.CanvasTexture;
  pagodaWindowTex: THREE.CanvasTexture;
  machiyaTex: THREE.CanvasTexture;
  shojiTex: THREE.CanvasTexture;
  tatamiTex: THREE.CanvasTexture;
  sakuraSprigTex: THREE.CanvasTexture;
  mistTex: THREE.CanvasTexture;
  gakuTex: THREE.CanvasTexture;
  disposeAll: () => void;
}

export function createJapan3DTextures(lightMode = false): Japan3DTextures {
  // 1. Detailed Mt. Fuji Texture (flipY = false: y=0 summit snow, y=h dark base)
  const fujiCanvas = document.createElement("canvas");
  fujiCanvas.width = lightMode ? 512 : 1024;
  fujiCanvas.height = lightMode ? 256 : 512;
  const fCtx = fujiCanvas.getContext("2d");
  if (fCtx) {
    if (lightMode) fCtx.scale(0.5, 0.5);
    const baseGrad = fCtx.createLinearGradient(0, 0, 0, 512);
    baseGrad.addColorStop(0.0, "#ffffff");
    baseGrad.addColorStop(0.24, "#f1f6fd");
    baseGrad.addColorStop(0.40, "#6889b8");
    baseGrad.addColorStop(0.70, "#466796");
    baseGrad.addColorStop(1.0, "#2f4a72");
    fCtx.fillStyle = baseGrad;
    fCtx.fillRect(0, 0, 1024, 512);

    // Subtle volcanic couloir vertical shading ribs
    for (let x = 0; x < 1024; x += 28) {
      const shade = fCtx.createLinearGradient(x, 0, x + 22, 0);
      shade.addColorStop(0, "rgba(12, 18, 34, 0)");
      shade.addColorStop(0.5, x % 56 === 0 ? "rgba(12, 18, 34, 0.24)" : "rgba(130, 155, 198, 0.14)");
      shade.addColorStop(1, "rgba(12, 18, 34, 0)");
      fCtx.fillStyle = shade;
      fCtx.fillRect(x, 70, 22, 442);
    }

    // Crisp multi-finger serrated snow cap descending down Fuji gullies
    fCtx.fillStyle = "#faf6f0";
    fCtx.beginPath();
    fCtx.moveTo(0, 0);
    fCtx.lineTo(1024, 0);
    fCtx.lineTo(1024, 96);
    const teeth = 32;
    for (let i = teeth; i >= 0; i -= 1) {
      const tx = (i / teeth) * 1024;
      const tip = i % 2 === 0 ? 86 + ((i * 23) % 34) : 148 + ((i * 31) % 58);
      fCtx.lineTo(tx, tip);
    }
    fCtx.closePath();
    fCtx.fill();

    // Soft Akafuji sunrise blush on sun-facing slope
    const dawnWash = fCtx.createLinearGradient(340, 0, 1024, 380);
    dawnWash.addColorStop(0, "rgba(255, 190, 168, 0)");
    dawnWash.addColorStop(0.55, "rgba(255, 168, 146, 0.30)");
    dawnWash.addColorStop(1, "rgba(195, 104, 118, 0)");
    fCtx.fillStyle = dawnWash;
    fCtx.fillRect(0, 0, 1024, 512);
  }
  const fujiTex = new THREE.CanvasTexture(fujiCanvas);
  fujiTex.colorSpace = THREE.SRGBColorSpace;
  fujiTex.flipY = false;
  fujiTex.wrapS = THREE.RepeatWrapping;

  // 2. Ribbed Washi Paper Chochin Lantern Texture
  const chCanvas = document.createElement("canvas");
  chCanvas.width = 256;
  chCanvas.height = 256;
  const chCtx = chCanvas.getContext("2d");
  if (chCtx) {
    const glow = chCtx.createRadialGradient(128, 128, 16, 128, 128, 130);
    glow.addColorStop(0, "#fff8e1");
    glow.addColorStop(0.55, "#ffcf7c");
    glow.addColorStop(1, "#e88844");
    chCtx.fillStyle = glow;
    chCtx.fillRect(0, 0, 256, 256);

    // Horizontal bamboo hoop ribs
    chCtx.fillStyle = "rgba(120, 48, 22, 0.28)";
    for (let y = 18; y < 246; y += 22) {
      chCtx.fillRect(0, y, 256, 3);
    }
    // Red shrine emblem badge front & back
    chCtx.fillStyle = "#b82a22";
    chCtx.beginPath();
    chCtx.arc(128, 128, 26, 0, Math.PI * 2);
    chCtx.fill();
    chCtx.fillStyle = "#fff3d1";
    chCtx.font = "bold 28px serif";
    chCtx.textAlign = "center";
    chCtx.textBaseline = "middle";
    chCtx.fillText("春", 128, 130);
  }
  const chochinTex = new THREE.CanvasTexture(chCanvas);
  chochinTex.colorSpace = THREE.SRGBColorSpace;

  // 3. Finely Gridded Pagoda Paper Window Texture
  const pwCanvas = document.createElement("canvas");
  pwCanvas.width = 128;
  pwCanvas.height = 128;
  const pwCtx = pwCanvas.getContext("2d");
  if (pwCtx) {
    const g = pwCtx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "#ffefc8");
    g.addColorStop(1, "#ffb966");
    pwCtx.fillStyle = g;
    pwCtx.fillRect(0, 0, 128, 128);
    pwCtx.fillStyle = "#2b1914";
    for (let x = 0; x <= 128; x += 24) pwCtx.fillRect(x, 0, 4, 128);
    for (let y = 0; y <= 128; y += 24) pwCtx.fillRect(0, y, 128, 4);
  }
  const pagodaWindowTex = new THREE.CanvasTexture(pwCanvas);
  pagodaWindowTex.colorSpace = THREE.SRGBColorSpace;

  // 4. Kyoto Machiya Facade Texture (Yakisugi dark timber, plaster trim & Koshi screens)
  const mCanvas = document.createElement("canvas");
  mCanvas.width = 256;
  mCanvas.height = 256;
  const mCtx = mCanvas.getContext("2d");
  if (mCtx) {
    mCtx.fillStyle = "#1d1614";
    mCtx.fillRect(0, 0, 256, 256);

    // Subtle upper white Shikkui plaster frieze
    mCtx.fillStyle = "#3a3533";
    mCtx.fillRect(10, 10, 236, 18);

    // Upper floor warm paper windows
    const upGlow = mCtx.createLinearGradient(28, 40, 28, 102);
    upGlow.addColorStop(0, "#ffe4ad");
    upGlow.addColorStop(1, "#ffbc68");
    mCtx.fillStyle = upGlow;
    mCtx.fillRect(28, 42, 86, 56);
    mCtx.fillRect(142, 42, 86, 56);

    // Lower floor warm backlit Koshi lattice entrance
    const lowGlow = mCtx.createLinearGradient(22, 134, 22, 246);
    lowGlow.addColorStop(0, "#ffebb8");
    lowGlow.addColorStop(1, "#ffad58");
    mCtx.fillStyle = lowGlow;
    mCtx.fillRect(24, 138, 208, 108);

    // Cedar lattice bars
    mCtx.fillStyle = "#201714";
    for (let x = 24; x < 236; x += 11) {
      mCtx.fillRect(x, 40, 3, 60);
      mCtx.fillRect(x, 136, 3, 112);
    }
    mCtx.fillRect(18, 68, 220, 4);
    mCtx.fillRect(18, 186, 220, 5);
    mCtx.fillRect(0, 118, 256, 16);
  }
  const machiyaTex = new THREE.CanvasTexture(mCanvas);
  machiyaTex.colorSpace = THREE.SRGBColorSpace;

  // 5. Fine Shoji Screen Lattice Texture
  const sCanvas = document.createElement("canvas");
  sCanvas.width = 256;
  sCanvas.height = 384;
  const sCtx = sCanvas.getContext("2d");
  if (sCtx) {
    const paper = sCtx.createLinearGradient(0, 0, 0, 384);
    paper.addColorStop(0, "#fef3dc");
    paper.addColorStop(0.55, "#f7deb2");
    paper.addColorStop(1, "#dfae6b");
    sCtx.fillStyle = paper;
    sCtx.fillRect(0, 0, 256, 384);

    // Lower wooden waist panel (Koshita)
    sCtx.fillStyle = "#362319";
    sCtx.fillRect(0, 304, 256, 80);

    // Kumiko woodwork lattice grid
    sCtx.fillStyle = "#3f281c";
    sCtx.fillRect(0, 0, 256, 10);
    sCtx.fillRect(0, 0, 10, 384);
    sCtx.fillRect(246, 0, 10, 384);
    for (let y = 44; y < 306; y += 38) sCtx.fillRect(0, y, 256, 4);
    for (let x = 44; x < 246; x += 42) sCtx.fillRect(x, 0, 4, 306);
  }
  const shojiTex = new THREE.CanvasTexture(sCanvas);
  shojiTex.colorSpace = THREE.SRGBColorSpace;

  // 6. Tatami Mat Texture
  const tCanvas = document.createElement("canvas");
  tCanvas.width = 256;
  tCanvas.height = 256;
  const tCtx = tCanvas.getContext("2d");
  if (tCtx) {
    tCtx.fillStyle = "#7a7652";
    tCtx.fillRect(0, 0, 256, 256);
    tCtx.fillStyle = "rgba(42, 40, 24, 0.25)";
    for (let y = 0; y < 256; y += 4) tCtx.fillRect(0, y, 256, 1);
    tCtx.fillStyle = "#242c3e"; // indigo Heri mat border
    tCtx.fillRect(0, 0, 256, 16);
    tCtx.fillRect(0, 240, 256, 16);
  }
  const tatamiTex = new THREE.CanvasTexture(tCanvas);
  tatamiTex.colorSpace = THREE.SRGBColorSpace;
  tatamiTex.wrapS = THREE.RepeatWrapping;
  tatamiTex.wrapT = THREE.RepeatWrapping;
  tatamiTex.repeat.set(3, 2);

  // 7. Crisp Multi-Blossom Sakura Cluster Sprig Texture
  const sakCanvas = document.createElement("canvas");
  sakCanvas.width = 256;
  sakCanvas.height = 256;
  const skCtx = sakCanvas.getContext("2d");
  if (skCtx) {
    // Soft backlit cloud halo behind distinct 5-petal flowers
    const bgHalo = skCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
    bgHalo.addColorStop(0, "rgba(255, 198, 218, 0.42)");
    bgHalo.addColorStop(0.65, "rgba(255, 182, 206, 0.16)");
    bgHalo.addColorStop(1, "rgba(255, 182, 206, 0)");
    skCtx.fillStyle = bgHalo;
    skCtx.fillRect(0, 0, 256, 256);

    const drawFlower = (fx: number, fy: number, rad: number, rot: number, alpha: number) => {
      skCtx.save();
      skCtx.translate(fx, fy);
      skCtx.rotate(rot);
      for (let p = 0; p < 5; p += 1) {
        skCtx.save();
        skCtx.rotate((p * Math.PI * 2) / 5);
        skCtx.fillStyle = p % 2 === 0 ? `rgba(255, 224, 236, ${alpha})` : `rgba(255, 204, 222, ${alpha})`;
        skCtx.beginPath();
        skCtx.moveTo(0, 0);
        skCtx.quadraticCurveTo(rad * 0.55, -rad * 0.55, rad * 0.18, -rad);
        skCtx.lineTo(0, -rad * 0.82);
        skCtx.lineTo(-rad * 0.18, -rad);
        skCtx.quadraticCurveTo(-rad * 0.55, -rad * 0.55, 0, 0);
        skCtx.fill();
        skCtx.restore();
      }
      skCtx.fillStyle = `rgba(214, 72, 108, ${alpha})`;
      skCtx.beginPath();
      skCtx.arc(0, 0, rad * 0.18, 0, Math.PI * 2);
      skCtx.fill();
      skCtx.restore();
    };

    const flowers: [number, number, number, number, number][] = [
      [126, 118, 28, 0.2, 0.92],
      [82, 134, 24, 0.8, 0.88],
      [168, 128, 25, 1.4, 0.90],
      [104, 78, 22, 0.5, 0.86],
      [152, 82, 23, 2.1, 0.85],
      [128, 166, 22, 1.1, 0.85],
      [62, 104, 18, 2.5, 0.78],
      [194, 102, 19, 0.3, 0.78],
      [92, 178, 18, 1.7, 0.75],
      [166, 174, 18, 0.9, 0.75],
      [128, 52, 16, 1.2, 0.72],
    ];
    for (const [fx, fy, fr, rot, al] of flowers) {
      drawFlower(fx, fy, fr, rot, al);
    }
  }
  const sakuraSprigTex = new THREE.CanvasTexture(sakCanvas);
  sakuraSprigTex.colorSpace = THREE.SRGBColorSpace;

  // 8. Soft Dawn Mist Texture
  const mMistCanvas = document.createElement("canvas");
  mMistCanvas.width = 256;
  mMistCanvas.height = 256;
  const mmCtx = mMistCanvas.getContext("2d");
  if (mmCtx) {
    const g = mmCtx.createRadialGradient(128, 128, 10, 128, 128, 118);
    g.addColorStop(0, "rgba(255, 240, 230, 0.36)");
    g.addColorStop(0.5, "rgba(222, 218, 238, 0.14)");
    g.addColorStop(1, "rgba(222, 218, 238, 0)");
    mmCtx.fillStyle = g;
    mmCtx.fillRect(0, 0, 256, 256);
  }
  const mistTex = new THREE.CanvasTexture(mMistCanvas);
  mistTex.colorSpace = THREE.SRGBColorSpace;

  // 9. Shrine Torii Kanji Plaque ("春風")
  const gkCanvas = document.createElement("canvas");
  gkCanvas.width = 128;
  gkCanvas.height = 192;
  const gkCtx = gkCanvas.getContext("2d");
  if (gkCtx) {
    gkCtx.fillStyle = "#161b24";
    gkCtx.fillRect(0, 0, 128, 192);
    gkCtx.strokeStyle = "#e6b84c";
    gkCtx.lineWidth = 8;
    gkCtx.strokeRect(8, 8, 112, 176);
    gkCtx.fillStyle = "#f4cf76";
    gkCtx.font = "bold 54px serif";
    gkCtx.textAlign = "center";
    gkCtx.textBaseline = "middle";
    gkCtx.fillText("春", 64, 64);
    gkCtx.fillText("風", 64, 130);
  }
  const gakuTex = new THREE.CanvasTexture(gkCanvas);
  gakuTex.colorSpace = THREE.SRGBColorSpace;

  return {
    fujiTex,
    chochinTex,
    pagodaWindowTex,
    machiyaTex,
    shojiTex,
    tatamiTex,
    sakuraSprigTex,
    mistTex,
    gakuTex,
    disposeAll: () => {
      fujiTex.dispose();
      chochinTex.dispose();
      pagodaWindowTex.dispose();
      machiyaTex.dispose();
      shojiTex.dispose();
      tatamiTex.dispose();
      sakuraSprigTex.dispose();
      mistTex.dispose();
      gakuTex.dispose();
    },
  };
}

export interface JapanSharedMaterials {
  vermilion: THREE.MeshStandardMaterial;
  vermilionBright: THREE.MeshStandardMaterial;
  charcoal: THREE.MeshStandardMaterial;
  roofTile: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  lanternPaper: THREE.MeshStandardMaterial;
  pagodaWindow: THREE.MeshStandardMaterial;
  gakuMat: THREE.MeshStandardMaterial;
  rock: THREE.MeshStandardMaterial;
  bark: THREE.MeshStandardMaterial;
  bamboo: THREE.MeshStandardMaterial;
  bambooNode: THREE.MeshStandardMaterial;
  norenRed: THREE.MeshStandardMaterial;
  norenIndigo: THREE.MeshStandardMaterial;
  disposeAll: () => void;
}

export function createJapanSharedMaterials(tex: Japan3DTextures): JapanSharedMaterials {
  const mats = {
    vermilion: new THREE.MeshStandardMaterial({
      color: "#b92b22",
      roughness: 0.44,
      metalness: 0.08,
    }),
    vermilionBright: new THREE.MeshStandardMaterial({
      color: "#cf392e",
      roughness: 0.42,
      metalness: 0.1,
    }),
    charcoal: new THREE.MeshStandardMaterial({
      color: "#222936",
      roughness: 0.48,
      metalness: 0.16,
    }),
    roofTile: new THREE.MeshStandardMaterial({
      color: "#36465f",
      roughness: 0.54,
      metalness: 0.20,
    }),
    gold: new THREE.MeshStandardMaterial({
      color: "#ecc25a",
      emissive: "#a67016",
      emissiveIntensity: 0.34,
      metalness: 0.80,
      roughness: 0.22,
    }),
    lanternPaper: new THREE.MeshStandardMaterial({
      map: tex.chochinTex,
      emissiveMap: tex.chochinTex,
      emissive: new THREE.Color("#ffb65c"),
      emissiveIntensity: 0.95,
      roughness: 0.55,
    }),
    pagodaWindow: new THREE.MeshStandardMaterial({
      map: tex.pagodaWindowTex,
      emissiveMap: tex.pagodaWindowTex,
      emissive: new THREE.Color("#ffbf6b"),
      emissiveIntensity: 0.95,
      roughness: 0.5,
    }),
    gakuMat: new THREE.MeshStandardMaterial({
      map: tex.gakuTex,
      emissiveMap: tex.gakuTex,
      emissive: new THREE.Color("#d4a448"),
      emissiveIntensity: 0.38,
      roughness: 0.45,
    }),
    rock: new THREE.MeshStandardMaterial({
      color: "#57657a",
      roughness: 0.88,
    }),
    bark: new THREE.MeshStandardMaterial({
      color: "#452e27",
      roughness: 0.85,
    }),
    bamboo: new THREE.MeshStandardMaterial({
      color: "#3b875c",
      emissive: "#1c4a30",
      emissiveIntensity: 0.24,
      roughness: 0.40,
    }),
    bambooNode: new THREE.MeshStandardMaterial({
      color: "#5aa879",
      roughness: 0.48,
    }),
    norenRed: new THREE.MeshStandardMaterial({
      color: "#a82d26",
      roughness: 0.82,
      side: THREE.DoubleSide,
    }),
    norenIndigo: new THREE.MeshStandardMaterial({
      color: "#203456",
      roughness: 0.82,
      side: THREE.DoubleSide,
    }),
  };

  return {
    ...mats,
    disposeAll: () => {
      Object.values(mats).forEach((m) => m.dispose());
    },
  };
}

/**
 * Mt. Fuji concave volcanic geometry with subtle vertical ridge flutes for crisp catching light.
 */
export function buildDetailedMtFuji(
  fujiTex: THREE.Texture,
  lightMode = false
): {
  group: THREE.Group;
  dispose: () => void;
} {
  const group = new THREE.Group();
  const points: THREE.Vector2[] = [];
  const segs = lightMode ? 10 : 16;
  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs; // top -> bottom
    const r = 0.90 + 7.5 * Math.pow(t, 1.48);
    const y = (1 - t) * 5.05;
    points.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(points, lightMode ? 24 : 48);
  const posAttr = geo.attributes.position;
  for (let i = 0; i < posAttr.count; i += 1) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    const pz = posAttr.getZ(i);
    const radius = Math.hypot(px, pz);
    if (radius > 1.05 && py < 4.85) {
      const ang = Math.atan2(pz, px);
      const ridge =
        (Math.sin(ang * 9.0) * 0.09 + Math.cos(ang * 14.0 + py * 0.6) * 0.05) *
        (radius / 8.0);
      posAttr.setX(i, px * (1 + ridge));
      posAttr.setZ(i, pz * (1 + ridge));
    }
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    map: fujiTex,
    emissiveMap: fujiTex,
    emissive: new THREE.Color("#dce7f7"),
    emissiveIntensity: 0.54,
    roughness: 0.84,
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

/**
 * Ornate Myojin Torii Gate with bowed Kasagi cap, Kusabi wedges, Kanji Gakuzuka & gourd Chochin.
 */
export function buildDetailedToriiGate(
  scale: number,
  mats: JapanSharedMaterials,
  withLanterns = true,
  lightMode = false
): { group: THREE.Group; lanterns: THREE.Group[] } {
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  // Sloped pillars + black base collars
  const pillarGeo = new THREE.CylinderGeometry(0.115, 0.148, 3.35, lightMode ? 8 : 14);
  const leftPillar = new THREE.Mesh(pillarGeo, mats.vermilion);
  leftPillar.position.set(-1.14, 1.67, 0);
  leftPillar.rotation.z = -0.045;
  const rightPillar = new THREE.Mesh(pillarGeo, mats.vermilion);
  rightPillar.position.set(1.14, 1.67, 0);
  rightPillar.rotation.z = 0.045;

  const plinthGeo = new THREE.CylinderGeometry(0.185, 0.23, 0.42, 14);
  const leftPlinth = new THREE.Mesh(plinthGeo, mats.charcoal);
  leftPlinth.position.set(-1.20, 0.21, 0);
  const rightPlinth = new THREE.Mesh(plinthGeo, mats.charcoal);
  rightPlinth.position.set(1.20, 0.21, 0);

  // Secondary horizontal Nuki + wooden Kusabi locking wedges
  const nuki = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.15, 0.13), mats.vermilion);
  nuki.position.set(0, 2.55, 0);
  for (const kx of [-1.24, -1.0, 1.0, 1.24]) {
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.18), mats.charcoal);
    wedge.position.set(kx, 2.55, 0);
    g.add(wedge);
  }

  // Bowed Kasagi (top black ridge) + vermilion Shimaki under-beam
  const bowSegments = lightMode ? 3 : 7;
  const segScale = lightMode ? 2.4 : 1;
  for (let i = 0; i < bowSegments; i += 1) {
    const frac = (i - (bowSegments - 1) / 2) / ((bowSegments - 1) / 2); // -1..1
    const bx = frac * (lightMode ? 1.45 : 1.85);
    const rise = Math.pow(Math.abs(frac), 2.15) * 0.24;
    const tilt = frac * 0.16;

    const shimSeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.62 * segScale, 0.16, 0.19),
      mats.vermilionBright
    );
    shimSeg.position.set(bx * 0.94, 3.14 + rise * 0.85, 0);
    shimSeg.rotation.z = tilt * 0.85;
    g.add(shimSeg);

    const kasSeg = new THREE.Mesh(
      new THREE.BoxGeometry(0.68 * segScale, 0.13, 0.28),
      mats.charcoal
    );
    kasSeg.position.set(bx, 3.28 + rise, 0);
    kasSeg.rotation.z = tilt;
    g.add(kasSeg);
  }

  // Gold-framed Kanji Gakuzuka center tablet ("春風")
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.56, 0.19), mats.gakuMat);
  plaque.position.set(0, 2.86, 0.02);

  g.add(leftPillar, rightPillar, leftPlinth, rightPlinth, nuki, plaque);

  const lanterns: THREE.Group[] = [];
  if (withLanterns) {
    // Gourd-shaped Lathe Chochin lantern profile
    const gourdPts = [
      new THREE.Vector2(0.08, -0.20),
      new THREE.Vector2(0.145, -0.09),
      new THREE.Vector2(0.155, 0.0),
      new THREE.Vector2(0.145, 0.09),
      new THREE.Vector2(0.08, 0.20),
    ];
    const lanternGeo = new THREE.LatheGeometry(gourdPts, 16);

    for (const lx of [-0.68, 0.68]) {
      const lGroup = new THREE.Group();
      lGroup.position.set(lx, 2.48, 0.04);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 6), mats.charcoal);
      cord.position.y = -0.14;
      const body = new THREE.Mesh(lanternGeo, mats.lanternPaper);
      body.position.y = -0.44;
      const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.045, 12), mats.charcoal);
      capTop.position.y = -0.23;
      const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.045, 12), mats.charcoal);
      capBot.position.y = -0.65;
      const goldRim = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.012, 0.07, 8), mats.gold);
      goldRim.position.y = -0.70;
      lGroup.add(cord, body, capTop, capBot, goldRim);
      g.add(lGroup);
      lanterns.push(lGroup);
    }
  }

  return { group: g, lanterns };
}

/**
 * Chureito Five-Story Pagoda with double-swept eaves, Korans balconies, hanging brass bells & ornate Sorin.
 */
export function buildDetailedPagoda(
  mats: JapanSharedMaterials,
  lightMode = false
): THREE.Group {
  const pagoda = new THREE.Group();

  // Tiered stone sanctuary terrace
  const terraceA = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.26, 2.85), mats.rock);
  terraceA.position.y = 0.13;
  const terraceB = new THREE.Mesh(new THREE.BoxGeometry(2.30, 0.26, 2.30), mats.rock);
  terraceB.position.y = 0.39;
  pagoda.add(terraceA, terraceB);

  const stories = 5;
  let yCursor = 0.52;
  for (let s = 0; s < stories; s += 1) {
    const shrink = 1 - s * 0.105;
    const coreW = 1.24 * shrink;
    const storyH = 0.68;

    // Vermilion timber body + corner pillars
    const core = new THREE.Mesh(new THREE.BoxGeometry(coreW, storyH, coreW), mats.vermilion);
    core.position.y = yCursor + storyH * 0.5;
    pagoda.add(core);

    // Finely gridded glowing Shoji window panes
    const winW = coreW * 0.48;
    const winH = storyH * 0.58;
    const winFront = new THREE.Mesh(
      new THREE.BoxGeometry(winW, winH, coreW + 0.03),
      mats.pagodaWindow
    );
    winFront.position.y = yCursor + storyH * 0.52;
    const winSide = new THREE.Mesh(
      new THREE.BoxGeometry(coreW + 0.03, winH, winW),
      mats.pagodaWindow
    );
    winSide.position.y = yCursor + storyH * 0.52;
    pagoda.add(winFront, winSide);

    // Wooden wraparound Koran balcony railing
    const railW = coreW * 1.26;
    const rail = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.08, railW), mats.charcoal);
    rail.position.y = yCursor + 0.06;
    pagoda.add(rail);

    // Main sweeping Kawara hip roof + upper sloped crown (concave curve feel)
    const lowerEaveR = (1.46 - s * 0.13) * Math.SQRT1_2 * 1.48;
    const lowerEave = new THREE.Mesh(
      new THREE.ConeGeometry(lowerEaveR, 0.24, 4),
      mats.roofTile
    );
    lowerEave.rotation.y = Math.PI * 0.25;
    lowerEave.position.y = yCursor + storyH + 0.06;
    pagoda.add(lowerEave);

    const upperEave = new THREE.Mesh(
      new THREE.ConeGeometry(lowerEaveR * 0.78, 0.26, 4),
      mats.roofTile
    );
    upperEave.rotation.y = Math.PI * 0.25;
    upperEave.position.y = yCursor + storyH + 0.16;
    pagoda.add(upperEave);

    // Sweeping corner rafter ridges & tiny hanging golden Futaku wind bells
    if (!lightMode) {
      const eaveReach = lowerEaveR * 0.68;
      for (const [cx, cz] of [
        [-eaveReach, -eaveReach],
        [eaveReach, -eaveReach],
        [-eaveReach, eaveReach],
        [eaveReach, eaveReach],
      ]) {
        const bell = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.11, 8), mats.gold);
        bell.position.set(cx, yCursor + storyH - 0.06, cz);
        pagoda.add(bell);
      }
    }

    yCursor += storyH + 0.15;
  }

  // Ornate Copper Sorin Spire (Roban + 9 Kurin Rings + Lotus Jewel)
  const roban = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.42), mats.gold);
  roban.position.y = yCursor + 0.07;
  const spireShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.065, 1.45, 10), mats.gold);
  spireShaft.position.y = yCursor + 0.72;
  const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), mats.gold);
  jewel.position.y = yCursor + 1.46;
  pagoda.add(roban, spireShaft, jewel);

  for (let r = 0; r < 6; r += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.14 - r * 0.015, 0.015, 8, 20),
      mats.gold
    );
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = yCursor + 0.25 + r * 0.14;
    pagoda.add(ring);
  }

  return pagoda;
}

/**
 * Multi-tier traditional Kasuga stone lantern (Ishi-doro) glowing warmly on shrine approach.
 */
export function buildDetailedStoneLantern(mats: JapanSharedMaterials): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.27, 0.20, 6), mats.rock);
  base.position.y = 0.10;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.62, 8), mats.rock);
  shaft.position.y = 0.51;
  const chudai = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.11, 6), mats.rock);
  chudai.position.y = 0.84;
  const firebox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.22), mats.pagodaWindow);
  firebox.position.y = 1.00;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 6), mats.roofTile);
  cap.position.y = 1.21;
  const hoju = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), mats.gold);
  hoju.position.y = 1.35;
  g.add(base, shaft, chudai, firebox, cap, hoju);
  return g;
}

/**
 * Wooden Toro Nagashi floating river lantern resting gently on water ripples.
 */
export function buildFloatingRiverLantern(mats: JapanSharedMaterials): THREE.Group {
  const g = new THREE.Group();
  const raft = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.36), mats.bark);
  const paper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.22), mats.pagodaWindow);
  paper.position.y = 0.15;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.26), mats.charcoal);
  cap.position.y = 0.29;
  g.add(raft, paper, cap);
  return g;
}

/**
 * Gnarled crooked Japanese Sakura branch limb with crisp blossom cluster clouds.
 */
export function buildWeepingSakuraBough(
  mats: JapanSharedMaterials,
  sprigMat: THREE.SpriteMaterial,
  side: "right" | "left"
): THREE.Group {
  const g = new THREE.Group();
  const dir = side === "right" ? -1 : 1;

  const curveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.6, 0),
    new THREE.Vector3(dir * 0.55, 0.2, 0.15),
    new THREE.Vector3(dir * 1.65, 1.45, -0.2),
    new THREE.Vector3(dir * 2.85, 1.85, -0.5),
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(curveA, 14, 0.10, 7, false), mats.bark);
  g.add(trunk);

  const curveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(dir * 0.9, 0.65, 0.05),
    new THREE.Vector3(dir * 1.85, 0.85, 0.35),
    new THREE.Vector3(dir * 2.55, 0.45, 0.45),
  ]);
  const subBranch = new THREE.Mesh(new THREE.TubeGeometry(curveB, 10, 0.055, 6, false), mats.bark);
  g.add(subBranch);

  const sprigPositions: [number, number, number, number][] = [
    [dir * 1.45, 1.55, -0.1, 2.5],
    [dir * 2.45, 1.85, -0.3, 2.7],
    [dir * 3.05, 1.60, -0.45, 2.2],
    [dir * 2.15, 0.82, 0.35, 2.3],
    [dir * 2.65, 0.38, 0.42, 1.9],
    [dir * 0.95, 1.05, 0.12, 2.0],
  ];
  for (const [sx, sy, sz, sc] of sprigPositions) {
    const sp = new THREE.Sprite(sprigMat);
    sp.position.set(sx, sy, sz);
    sp.scale.set(sc * 1.15, sc * 0.95, 1);
    g.add(sp);
  }
  return g;
}

/**
 * Arched vermilion Japanese Taiko-bashi Drum Bridge with brass Giboshi handrail caps.
 */
export function buildArchedDrumBridge(mats: JapanSharedMaterials): THREE.Group {
  const g = new THREE.Group();
  const spans = 9;
  for (let i = 0; i < spans; i += 1) {
    const t = (i / (spans - 1)) * 2 - 1; // -1..1
    const bx = t * 2.45;
    const by = (1 - t * t) * 0.78;
    const slope = -t * 0.44;

    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.10, 1.35), mats.charcoal);
    plank.position.set(bx, by, 0);
    plank.rotation.z = slope;
    g.add(plank);

    for (const rz of [-0.64, 0.64]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.46, 8), mats.vermilion);
      post.position.set(bx, by + 0.24, rz);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), mats.gold);
      cap.position.set(bx, by + 0.49, rz);
      g.add(post, cap);
    }
  }
  return g;
}

/**
 * Detailed Kyoto Machiya townhouse with tiled awnings, Noren curtains & doorway lantern.
 */
export function buildKyotoMachiya(
  mats: JapanSharedMaterials,
  machiyaMat: THREE.MeshStandardMaterial,
  variantIdx: number
): { group: THREE.Group; noren: THREE.Mesh } {
  const g = new THREE.Group();
  const hw = 1.45 + (variantIdx % 2) * 0.3;
  const hh = 1.60 + (variantIdx % 3) * 0.22;

  const body = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, 1.65), machiyaMat);
  body.position.y = hh * 0.5;

  // Main upper tiled roof + overhanging lower eave (Hisashi)
  const mainRoof = new THREE.Mesh(new THREE.ConeGeometry(hw * 0.94, 0.54, 4), mats.roofTile);
  mainRoof.rotation.y = Math.PI * 0.25;
  mainRoof.position.y = hh + 0.24;

  const lowerAwning = new THREE.Mesh(new THREE.BoxGeometry(hw * 1.12, 0.08, 1.88), mats.roofTile);
  lowerAwning.position.set(0, hh * 0.48, 0);

  // Split Noren shop curtain hanging in front of door
  const noren = new THREE.Mesh(
    new THREE.PlaneGeometry(hw * 0.56, 0.32),
    variantIdx % 2 === 0 ? mats.norenIndigo : mats.norenRed
  );
  noren.position.set(0, hh * 0.40, 0.85);

  // Hanging Chochin lantern at corner eave
  const lBox = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.26, 10), mats.lanternPaper);
  lBox.position.set(hw * 0.42, hh * 0.38, 0.90);

  g.add(body, mainRoof, lowerAwning, noren, lBox);
  return { group: g, noren };
}

/**
 * Segmented emerald Arashiyama bamboo culm with protruding horizontal nodes & leaf sprays.
 */
export function buildBambooCulm(
  mats: JapanSharedMaterials,
  variant: number,
  lightMode = false
): THREE.Group {
  const g = new THREE.Group();
  const radius = 0.055 + (variant % 3) * 0.014;
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.82, radius, 6.8, 8), mats.bamboo);
  stalk.position.y = 3.4;
  g.add(stalk);

  const nodeStep = lightMode ? 2 : 1;
  for (let n = 1; n <= 6; n += nodeStep) {
    const ny = n * 0.98 + (variant % 2) * 0.15;
    const nodeRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.98, 0.014, 6, 12),
      mats.bambooNode
    );
    nodeRing.rotation.x = Math.PI * 0.5;
    nodeRing.position.y = ny;
    g.add(nodeRing);

    if (n >= 3 && (n + variant) % 2 === 0) {
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.08), mats.bambooNode);
      leaf.position.set((n % 2 === 0 ? 1 : -1) * 0.20, ny + 0.06, 0.04);
      leaf.rotation.z = (n % 2 === 0 ? -1 : 1) * 0.28;
      g.add(leaf);
    }
  }
  return g;
}

export function buildOrigamiCraneMesh(material: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.40, 4), material);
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
 * Detailed Traditional Washitsu Veranda Sanctuary:
 * Woven tatami floor, Marumado circular window frame, Shoji doors, lattice Andon & tea table.
 */
export function buildWashitsuSanctuary(
  mats: JapanSharedMaterials,
  shojiPanelMat: THREE.MeshStandardMaterial,
  tatamiMat: THREE.MeshStandardMaterial,
  craneMat: THREE.Material
): { group: THREE.Group; craneA: THREE.Group; craneB: THREE.Group } {
  const sanctuary = new THREE.Group();

  // Tatami floor + cedar Engawa veranda sill
  const tatamiFloor = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.18, 4.2), tatamiMat);
  tatamiFloor.position.set(0, -1.82, 1.8);
  const sillBeam = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.18, 0.42), mats.bark);
  sillBeam.position.set(0, -1.72, 0.0);
  const lintelBeam = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.24, 0.45), mats.bark);
  lintelBeam.position.set(0, 2.38, 0.0);
  sanctuary.add(tatamiFloor, sillBeam, lintelBeam);

  // Side Shoji sliding screens angled smoothly
  const leftScreen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.3, 2.6), shojiPanelMat);
  leftScreen.position.set(-3.75, 0.28, 1.15);
  leftScreen.rotation.y = 0.24;
  const rightScreen = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.3, 2.6), shojiPanelMat);
  rightScreen.position.set(3.85, 0.28, 1.15);
  rightScreen.rotation.y = -0.24;

  // Classic circular Japanese Enso Moon Window arch framing the right Shoji edge
  const marumadoFrame = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.075, 10, 48), mats.bark);
  marumadoFrame.position.set(1.65, 0.55, 0.05);
  sanctuary.add(leftScreen, rightScreen, marumadoFrame);

  // Detailed timber Kumiko Andon floor lantern
  const andon = new THREE.Group();
  andon.position.set(2.45, -1.72, 1.05);
  const andonBase = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.09, 0.88), mats.bark);
  andonBase.position.y = 0.045;
  const andonShade = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.32, 0.66), mats.pagodaWindow);
  andonShade.position.y = 0.74;
  const andonCap = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.08, 0.80), mats.bark);
  andonCap.position.y = 1.44;
  andon.add(andonBase, andonShade, andonCap);
  for (const [px, pz] of [
    [-0.34, -0.34],
    [0.34, -0.34],
    [-0.34, 0.34],
    [0.34, 0.34],
  ]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.42, 0.055), mats.bark);
    post.position.set(px, 0.75, pz);
    andon.add(post);
  }
  sanctuary.add(andon);

  // Low dark lacquer Chabudai tea table + Matcha bowl & ceramic teapot
  const teaTable = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.07, 0.95), mats.charcoal);
  teaTable.position.set(0.85, -1.28, 1.65);
  const legGeo = new THREE.BoxGeometry(0.07, 0.44, 0.07);
  for (const [lx, lz] of [
    [0.2, 1.25],
    [1.5, 1.25],
    [0.2, 2.05],
    [1.5, 2.05],
  ]) {
    const leg = new THREE.Mesh(legGeo, mats.charcoal);
    leg.position.set(lx, -1.52, lz);
    sanctuary.add(leg);
  }
  const chawan = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.07, 0.11, 14), mats.bamboo);
  chawan.position.set(0.68, -1.19, 1.65);
  const kyusu = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), mats.vermilion);
  kyusu.scale.set(1.1, 0.78, 1.1);
  kyusu.position.set(1.04, -1.17, 1.62);
  sanctuary.add(teaTable, chawan, kyusu);

  const craneA = buildOrigamiCraneMesh(craneMat);
  craneA.position.set(1.25, 0.92, 0.65);
  craneA.scale.setScalar(1.02);
  const craneB = buildOrigamiCraneMesh(craneMat);
  craneB.position.set(2.95, 1.25, 0.35);
  craneB.scale.setScalar(0.86);
  sanctuary.add(craneA, craneB);

  return { group: sanctuary, craneA, craneB };
}

