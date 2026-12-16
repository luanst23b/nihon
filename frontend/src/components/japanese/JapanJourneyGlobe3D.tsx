"use client";

import createGlobe from "cobe";
import { Compass, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { cn } from "@/lib/utils";

interface JapanCityNode {
  id: string;
  name: string;
  kanji: string;
  location: [number, number];
  phraseJp: string;
  phraseVi: string;
  tag: string;
}

const CITY_NODES: JapanCityNode[] = [
  {
    id: "tokyo",
    name: "Tokyo",
    kanji: "東京",
    location: [35.6762, 139.6503],
    phraseJp: "東京へ行ってみたいです。",
    phraseVi: "Tôi muốn thử đến Tokyo.",
    tag: "JLPT N5 · Giao tiếp",
  },
  {
    id: "kyoto",
    name: "Kyoto",
    kanji: "京都",
    location: [35.0116, 135.7681],
    phraseJp: "京都のお寺は静かで美しいです。",
    phraseVi: "Chùa ở Kyoto yên tĩnh và tuyệt đẹp.",
    tag: "Văn hóa · Cố đô",
  },
  {
    id: "osaka",
    name: "Osaka",
    kanji: "大阪",
    location: [34.6937, 135.5023],
    phraseJp: "大阪でたこ焼きを食べましょう。",
    phraseVi: "Cùng ăn takoyaki ở Osaka nhé.",
    tag: "Ẩm thực · Kansai",
  },
  {
    id: "sapporo",
    name: "Sapporo",
    kanji: "札幌",
    location: [43.0618, 141.3545],
    phraseJp: "冬の札幌は雪がたくさん降ります。",
    phraseVi: "Mùa đông ở Sapporo tuyết rơi rất nhiều.",
    tag: "Hokkaido · 4 mùa",
  },
  {
    id: "hanoi",
    name: "Hà Nội",
    kanji: "ハノイ",
    location: [21.0285, 105.8542],
    phraseJp: "毎日コツコツ日本語を勉強します。",
    phraseVi: "Mỗi ngày kiên trì học từng chút tiếng Nhật.",
    tag: "Khởi hành · Việt Nam",
  },
];

function locationToAngles(lat: number, lng: number): { phi: number; theta: number } {
  return {
    phi: Math.PI * 1.5 - (lng * Math.PI) / 180,
    theta: ((lat * Math.PI) / 180) * 0.55,
  };
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Interactive 3D WebGL Japan Archipelago & Vietnam study globe powered by shuding/cobe.
 */
export function JapanJourneyGlobe3D({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [selectedCityId, setSelectedCityId] = useState<string>("tokyo");
  const [webglSupported] = useState<boolean>(() => detectWebGL());

  const selectedCity =
    CITY_NODES.find((c) => c.id === selectedCityId) ?? CITY_NODES[0];

  const initialAngles = locationToAngles(
    CITY_NODES[0].location[0],
    CITY_NODES[0].location[1],
  );
  const animStateRef = useRef({
    phi: initialAngles.phi,
    theta: initialAngles.theta,
    targetPhi: initialAngles.phi,
    targetTheta: initialAngles.theta,
    dragging: false,
    pointerX: 0,
    pointerY: 0,
  });

  const handleSelectCity = (city: JapanCityNode) => {
    setSelectedCityId(city.id);
    const next = locationToAngles(city.location[0], city.location[1]);
    animStateRef.current.targetPhi = next.phi;
    animStateRef.current.targetTheta = next.theta;
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !webglSupported || typeof window === "undefined") return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

    const size = 216;
    const canvas = document.createElement("canvas");
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    canvas.style.display = "block";
    host.innerHTML = "";
    host.appendChild(canvas);

    let globe: ReturnType<typeof createGlobe> | null = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: size,
        height: size,
        phi: animStateRef.current.phi,
        theta: animStateRef.current.theta,
        dark: 0.12,
        diffuse: 1.4,
        mapSamples: 14000,
        mapBrightness: 5.5,
        mapBaseBrightness: 0.08,
        baseColor: [0.96, 0.91, 0.78],
        markerColor: [0.7, 0.19, 0.13],
        glowColor: [0.92, 0.81, 0.56],
        arcColor: [0.16, 0.33, 0.24],
        arcWidth: 0.6,
        arcHeight: 0.28,
        markerElevation: 0.045,
        markers: CITY_NODES.map((city) => ({
          id: city.id,
          location: city.location,
          size: city.id === "tokyo" ? 0.095 : 0.07,
          color:
            city.id === "hanoi"
              ? [0.16, 0.33, 0.24]
              : [0.72, 0.19, 0.13],
        })),
        arcs: [
          {
            id: "vn-tokyo",
            from: [21.0285, 105.8542],
            to: [35.6762, 139.6503],
            color: [0.7, 0.19, 0.13],
          },
          {
            id: "hcm-osaka",
            from: [10.8231, 106.6297],
            to: [34.6937, 135.5023],
            color: [0.16, 0.33, 0.24],
          },
          {
            id: "tokyo-sapporo",
            from: [35.6762, 139.6503],
            to: [43.0618, 141.3545],
            color: [0.76, 0.53, 0.18],
          },
        ],
      });
    } catch {
      return;
    }

    let rafId = 0;
    const renderLoop = () => {
      const s = animStateRef.current;
      if (!s.dragging) {
        if (!prefersReduced) {
          s.targetPhi += 0.0018;
        }
        s.phi += (s.targetPhi - s.phi) * 0.08;
        s.theta += (s.targetTheta - s.theta) * 0.08;
      }
      globe?.update({ phi: s.phi, theta: s.theta });
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      globe?.destroy();
      host.innerHTML = "";
    };
  }, [webglSupported]);

  return (
    <div
      className={cn(
        "bamboo-plaque relative overflow-hidden rounded-3xl p-4 sm:p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold tracking-widest text-[#b33022] uppercase">
            <Compass className="h-3.5 w-3.5" />
            Địa cầu 3D · Việt → Nhật
          </span>
          <h4 className="text-base font-extrabold text-[#1a0f08]">
            Hành trình chạm tới Nhật Bản
          </h4>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#2a543d]">
          Cobe WebGL
        </span>
      </div>

      {/* Fixed height container prevents CLS during client mount */}
      <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row sm:items-center">
        <div
          className="relative flex h-[216px] w-[216px] shrink-0 touch-none items-center justify-center rounded-full border border-[#cbb78c]/70 bg-[radial-gradient(circle_at_35%_30%,#fffdf5_0%,#f1e1ba_65%,#dec48a_100%)] shadow-[inset_0_2px_12px_rgba(43,29,20,0.12)] cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            animStateRef.current.dragging = true;
            animStateRef.current.pointerX = e.clientX;
            animStateRef.current.pointerY = e.clientY;
          }}
          onPointerMove={(e) => {
            if (!animStateRef.current.dragging) return;
            const dx = e.clientX - animStateRef.current.pointerX;
            const dy = e.clientY - animStateRef.current.pointerY;
            animStateRef.current.pointerX = e.clientX;
            animStateRef.current.pointerY = e.clientY;
            animStateRef.current.phi += dx * 0.01;
            animStateRef.current.targetPhi = animStateRef.current.phi;
            const nextTheta = Math.max(
              -0.55,
              Math.min(0.85, animStateRef.current.theta + dy * 0.008),
            );
            animStateRef.current.theta = nextTheta;
            animStateRef.current.targetTheta = nextTheta;
          }}
          onPointerUp={() => {
            animStateRef.current.dragging = false;
          }}
          onPointerCancel={() => {
            animStateRef.current.dragging = false;
          }}
          title="Kéo xoay địa cầu 3D quanh tuyến Việt Nam – Nhật Bản"
        >
          {webglSupported ? (
            <div ref={hostRef} className="h-[216px] w-[216px]" />
          ) : (
            <div className="flex flex-col items-center justify-center p-4 text-center text-xs font-bold text-[#6b4f39]">
              <MapPin className="mb-1.5 h-6 w-6 text-[#b33022]" />
              {selectedCity.name} · {selectedCity.kanji}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2.5 text-left">
          <div className="flex flex-wrap gap-1.5">
            {CITY_NODES.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => handleSelectCity(city)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                  selectedCity.id === city.id
                    ? "border-[#7b1f15] bg-[#b33022] text-[#fff9eb] shadow-xs"
                    : "border-[#cbb78c] bg-[#fdf9ee] text-[#2b1d14] hover:border-[#8c6534] hover:bg-[#f4e8cd]",
                )}
              >
                <span>{city.name}</span>
                <span className="opacity-80">{city.kanji}</span>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#d6c297] bg-[#fdf9ee]/95 p-3 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-2 py-0.5 text-[10px] font-extrabold text-[#2a543d]">
                {selectedCity.tag}
              </span>
              <SpeakButton text={selectedCity.phraseJp} size="sm" />
            </div>
            <p className="mt-2 text-sm font-extrabold text-[#1a0f08]">
              {selectedCity.phraseJp}
            </p>
            <p className="mt-0.5 text-xs text-[#6b4f39]">
              {selectedCity.phraseVi}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

