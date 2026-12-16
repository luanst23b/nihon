"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import * as THREE from "three";
import { cn } from "@/lib/utils";

const VERTEX_SHADER = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Flowing sumi-ink & sunlight bamboo wind shader tuned for Washi paper / Mahogany Desk
const FRAGMENT_SHADER = `
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uDeskMode;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p *= 2.03;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  vec2 uv = (vUv - 0.5) * aspect;
  vec2 mouseOffset = (uMouse - 0.5) * 0.16;

  float t = uTime * 0.14;
  float q = fbm(uv * 2.2 + vec2(t, -t * 0.65) + mouseOffset);
  float r = fbm(uv * 3.1 + q * 1.4 + vec2(-t * 0.45, t * 0.8));

  float radial = smoothstep(0.92, 0.1, length(uv - mouseOffset * 0.85));

  if (uDeskMode > 0.5) {
    // Rich Japanese mahogany study desk lantern mist
    vec3 shadowWood = vec3(0.08, 0.055, 0.045);
    vec3 warmLantern = vec3(0.28, 0.16, 0.09);
    vec3 bambooEmber = vec3(0.16, 0.25, 0.18);
    vec3 crimsonGlow = vec3(0.38, 0.11, 0.09);

    vec3 col = mix(shadowWood, warmLantern, clamp(r * 1.15, 0.0, 1.0));
    col = mix(col, bambooEmber, smoothstep(0.5, 0.88, q) * 0.35);
    col += crimsonGlow * radial * (0.28 + 0.22 * r);
    gl_FragColor = vec4(col, 0.62);
  } else {
    // Warm sunlit Washi scroll wash with bamboo gold + soft sakura haze
    vec3 washiBase = vec3(0.975, 0.945, 0.875);
    vec3 bambooGold = vec3(0.90, 0.78, 0.52);
    vec3 matchaMist = vec3(0.75, 0.86, 0.76);
    vec3 sakuraTint = vec3(0.94, 0.76, 0.75);

    vec3 col = mix(washiBase, bambooGold, smoothstep(0.25, 0.82, r) * 0.42);
    col = mix(col, matchaMist, smoothstep(0.48, 0.92, q) * 0.25);
    col = mix(col, sakuraTint, radial * smoothstep(0.35, 0.85, q) * 0.28);
    gl_FragColor = vec4(col, 0.48);
  }
}
`;

/**
 * Lightweight OGL WebGL shader wind/ink mist inspired by oframe/ogl & React Bits.
 */
export function ScholarInkWindShader({
  variant = "washi",
  className,
}: {
  variant?: "washi" | "desk";
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      return;
    }

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: false,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    if (!gl) return;

    const canvasEl = gl.canvas as HTMLCanvasElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    container.innerHTML = "";
    container.appendChild(canvasEl);

    const geometry = new Triangle(gl);
    const mouseVec = [0.5, 0.5];
    const targetMouse = [0.5, 0.5];

    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth || 800, container.clientHeight || 400] },
        uMouse: { value: mouseVec },
        uDeskMode: { value: variant === "desk" ? 1 : 0 },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouse[0] = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse[1] = 1 - Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const t0 = performance.now();

    const loop = (now: number) => {
      program.uniforms.uTime.value = (now - t0) * 0.001;
      mouseVec[0] += (targetMouse[0] - mouseVec[0]) * 0.05;
      mouseVec[1] += (targetMouse[1] - mouseVec[1]) * 0.05;
      renderer.render({ scene: mesh });
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      program.remove();
      geometry.remove();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, [variant]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    />
  );
}

function createSakuraPetalSprite(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 26);
  grad.addColorStop(0, "rgba(255, 240, 232, 0.98)");
  grad.addColorStop(0.45, "rgba(242, 181, 190, 0.85)");
  grad.addColorStop(0.8, "rgba(218, 165, 92, 0.35)");
  grad.addColorStop(1, "rgba(218, 165, 92, 0)");

  ctx.save();
  ctx.translate(32, 32);
  ctx.rotate(-0.35);
  ctx.scale(1.15, 0.72);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Full-viewport Three.js 3D floating sakura & candlelight dust atmosphere
 * sitting silently behind the floating 3D hardcover notebook stage.
 */
export function DeskSakuraEmbers3D({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const w0 = Math.max(1, container.clientWidth);
    const h0 = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w0, h0, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w0 / h0, 0.1, 40);
    camera.position.z = 8.5;

    const count = 52;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      speeds[i] = 0.25 + Math.random() * 0.45;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    geo.setAttribute("position", posAttr);

    const spriteTex = createSakuraPetalSprite();
    const mat = new THREE.PointsMaterial({
      size: 0.36,
      map: spriteTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.72,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const targetCam = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      targetCam.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.9;
      targetCam.y = (0.5 - e.clientY / Math.max(1, window.innerHeight)) * 0.6;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    const t0 = performance.now();

    const animate = (now: number) => {
      const t = (now - t0) * 0.001;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        arr[ix + 1] -= speeds[i] * 0.011;
        arr[ix] += Math.sin(t * 0.8 + phases[i]) * 0.0065;
        if (arr[ix + 1] < -5.8) {
          arr[ix + 1] = 5.8;
          arr[ix] = (Math.random() - 0.5) * 18;
        }
      }
      posAttr.needsUpdate = true;

      camera.position.x += (targetCam.x - camera.position.x) * 0.04;
      camera.position.y += (targetCam.y - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      geo.dispose();
      mat.dispose();
      spriteTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden",
        className,
      )}
    />
  );
}

