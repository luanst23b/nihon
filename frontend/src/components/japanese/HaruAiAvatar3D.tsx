"use client";

import Image from "next/image";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type AiAvatarMood = "idle" | "thinking" | "listening" | "speaking";

export type HaruAvatarVariant =
  | "dock"
  | "compact-mini"
  | "compact-stage"
  | "studio";

interface HaruAiAvatar3DProps {
  mood?: AiAvatarMood;
  size?: "launcher" | "header" | "stage";
  interactive?: boolean;
  className?: string;
}

const MOOD_STATUS: Record<AiAvatarMood, { label: string; color: string }> = {
  idle: { label: "Sẵn sàng · ハル先生", color: "#34d399" },
  thinking: { label: "Haru Sensei đang suy nghĩ...", color: "#f4d176" },
  listening: { label: "Đang lắng nghe bạn nói...", color: "#fb7185" },
  speaking: { label: "Haru Sensei đang nói...", color: "#34d399" },
};

const HARU_SENSEI_IMAGE = "/images/haru-sensei-chibi.jpg";

/**
 * Interactive Haru Sensei character avatar replacing the old robot mascot
 * across floating launcher, drawer header, and stage frames.
 */
export function HaruAiAvatar3D({
  mood = "idle",
  size = "stage",
  interactive = true,
  className,
}: HaruAiAvatar3DProps) {
  const [tilt, setTilt] = useState({ rx: -3, ry: 5, dragging: false });
  const dragOriginRef = React.useRef<{
    x: number;
    y: number;
    rx: number;
    ry: number;
  } | null>(null);

  const isListening = mood === "listening";
  const isThinking = mood === "thinking";
  const isSpeaking = mood === "speaking";
  const meta = MOOD_STATUS[mood];

  if (size === "launcher" || size === "header") {
    const px = size === "launcher" ? 42 : 40;
    return (
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full select-none",
          className,
        )}
        style={{ width: px, height: px }}
      >
        <motion.div
          aria-hidden="true"
          animate={{
            scale: isListening || isSpeaking ? [1, 1.18, 1] : [1, 1.07, 1],
            opacity: isListening || isSpeaking ? [0.45, 0.85, 0.45] : [0.25, 0.42, 0.25],
          }}
          transition={{ duration: isSpeaking ? 1.1 : 3.2, repeat: Infinity }}
          className="pointer-events-none absolute -inset-1 rounded-full blur-xs"
          style={{
            background: isListening
              ? "radial-gradient(circle, rgba(251,113,133,0.75) 0%, rgba(38,86,62,0) 72%)"
              : isThinking
                ? "radial-gradient(circle, rgba(244,209,118,0.8) 0%, rgba(38,86,62,0) 72%)"
                : "radial-gradient(circle, rgba(110,231,183,0.65) 0%, rgba(38,86,62,0) 72%)",
          }}
        />
        <div
          className={cn(
            "relative h-full w-full overflow-hidden rounded-full border bg-[#f4efe2] shadow-inner",
            isListening
              ? "border-rose-300 ring-2 ring-rose-300/45"
              : isThinking
                ? "border-amber-200 ring-2 ring-amber-300/45"
                : isSpeaking
                  ? "border-emerald-300 ring-2 ring-emerald-300/45"
                  : "border-emerald-200/80",
          )}
        >
          <Image
            src={HARU_SENSEI_IMAGE}
            alt="Haru Sensei"
            fill
            sizes="48px"
            priority
            className="object-cover object-[51%_26%] scale-[1.52]"
          />
        </div>
      </div>
    );
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOriginRef.current = {
      x: e.clientX,
      y: e.clientY,
      rx: tilt.rx,
      ry: tilt.ry,
    };
    setTilt((prev) => ({ ...prev, dragging: true }));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    if (dragOriginRef.current) {
      const dx = e.clientX - dragOriginRef.current.x;
      const dy = e.clientY - dragOriginRef.current.y;
      setTilt({
        rx: Math.max(-18, Math.min(18, dragOriginRef.current.rx - dy * 0.25)),
        ry: Math.max(-22, Math.min(22, dragOriginRef.current.ry + dx * 0.3)),
        dragging: true,
      });
      return;
    }
    if (e.pointerType === "mouse") {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: -py * 14,
        ry: px * 18,
        dragging: false,
      });
    }
  };

  const handlePointerUp = () => {
    dragOriginRef.current = null;
    setTilt({ rx: -3, ry: 5, dragging: false });
  };

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center select-none",
        className,
      )}
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ perspective: "820px" }}
        className="relative flex cursor-grab items-center justify-center active:cursor-grabbing"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
          className={cn(
            "relative h-44 w-33 overflow-hidden rounded-3xl border-2 border-white/90 bg-[#f4efe2] shadow-[0_14px_30px_-10px_rgba(24,58,41,0.32)]",
            !tilt.dragging && "transition-transform duration-300 ease-out",
          )}
        >
          <Image
            src={HARU_SENSEI_IMAGE}
            alt="Haru Sensei"
            fill
            sizes="160px"
            priority
            className="object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-x-2 bottom-2 flex justify-center">
            <span className="rounded-full bg-[#143324]/75 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#f4d176] backdrop-blur-xs">
              春 · HARU SENSEI
            </span>
          </div>
        </motion.div>
      </div>

      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#2b5d44]">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: meta.color }}
        />
        {meta.label}
      </div>
    </div>
  );
}

/**
 * Haru Sensei interactive portrait used across chatbox dock & voice stage views.
 */
export function HaruRobotFull3D({
  mood = "idle",
  variant = "dock",
  className,
}: {
  mood?: AiAvatarMood;
  variant?: HaruAvatarVariant;
  className?: string;
}) {
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });
  const isSpeaking = mood === "speaking";
  const isThinking = mood === "thinking";
  const isListening = mood === "listening";

  if (variant === "compact-mini") {
    return (
      <div className={cn("relative h-11 w-11 shrink-0 select-none", className)}>
        <motion.div
          aria-hidden="true"
          animate={{
            scale: isListening || isSpeaking ? [1, 1.15, 1] : [1, 1.04, 1],
            opacity: isListening || isSpeaking ? [0.5, 0.85, 0.5] : [0.22, 0.36, 0.22],
          }}
          transition={{ duration: isSpeaking ? 0.9 : 2.8, repeat: Infinity }}
          className={cn(
            "pointer-events-none absolute -inset-1 rounded-full blur-xs",
            isListening
              ? "bg-rose-400/50"
              : isThinking
                ? "bg-amber-300/55"
                : "bg-emerald-400/45",
          )}
        />
        <div
          className={cn(
            "relative h-full w-full overflow-hidden rounded-full border-2 bg-[#f4efe2] shadow-2xs",
            isListening
              ? "border-rose-400"
              : isThinking
                ? "border-amber-400"
                : isSpeaking
                  ? "border-emerald-500"
                  : "border-[#cfe0cb]",
          )}
        >
          <Image
            src={HARU_SENSEI_IMAGE}
            alt="Haru Sensei"
            fill
            sizes="48px"
            priority
            className="object-cover object-[51%_26%] scale-[1.52]"
          />
        </div>
      </div>
    );
  }

  if (variant === "dock") {
    return (
      <div
        className={cn(
          "relative flex h-[66px] w-[54px] items-center justify-center select-none",
          className,
        )}
      >
        <motion.div
          aria-hidden="true"
          animate={{
            scale: isSpeaking ? [1, 1.14, 1] : [0.96, 1.05, 0.96],
            opacity: isSpeaking ? [0.5, 0.85, 0.5] : [0.25, 0.45, 0.25],
          }}
          transition={{ duration: isSpeaking ? 0.85 : 3.2, repeat: Infinity }}
          className={cn(
            "pointer-events-none absolute -inset-1 rounded-2xl blur-sm",
            isThinking
              ? "bg-amber-300/50"
              : isSpeaking
                ? "bg-emerald-400/55"
                : "bg-emerald-300/35",
          )}
        />
        <motion.div
          animate={{ y: isSpeaking ? [0, -2.5, 0] : [0, -1.5, 0] }}
          transition={{
            duration: isSpeaking ? 0.7 : 3.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={cn(
            "relative h-full w-full overflow-hidden rounded-2xl border-2 bg-[#f4efe2] shadow-[0_6px_16px_rgba(24,58,41,0.22)]",
            isThinking
              ? "border-amber-300"
              : isSpeaking
                ? "border-emerald-400"
                : "border-white/95",
          )}
        >
          <Image
            src={HARU_SENSEI_IMAGE}
            alt="Haru Sensei"
            fill
            sizes="64px"
            priority
            className="object-cover object-[51%_22%] scale-[1.24]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-[#193e2c]/70 to-transparent" />
          <span className="pointer-events-none absolute bottom-0.5 inset-x-0 text-center text-[8px] font-bold tracking-wider text-[#f4d176]">
            先生
          </span>
        </motion.div>
      </div>
    );
  }

  const isStudio = variant === "studio";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setHoverTilt({ rx: -py * 10, ry: px * 14 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverTilt({ rx: 0, ry: 0 })}
      style={{ perspective: "900px" }}
      className={cn(
        "relative flex items-center justify-center select-none",
        className,
      )}
    >
      {/* Ambient Aura */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isListening || isSpeaking ? [1, 1.09, 1] : [0.98, 1.03, 0.98],
          opacity: isListening || isSpeaking ? [0.55, 0.85, 0.55] : [0.28, 0.45, 0.28],
        }}
        transition={{ duration: isSpeaking ? 0.95 : 4.2, repeat: Infinity }}
        className={cn(
          "pointer-events-none absolute -inset-2.5 rounded-[32px] blur-lg",
          isListening
            ? "bg-rose-400/45"
            : isThinking
              ? "bg-amber-300/50"
              : isSpeaking
                ? "bg-emerald-400/45"
                : "bg-[#8fb59c]/35",
        )}
      />

      {/* Framed Classroom Illustration Card */}
      <motion.div
        animate={{
          y: isSpeaking ? [0, -3, 0] : [0, -2, 0],
        }}
        transition={{
          duration: isSpeaking ? 1.1 : 4.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          transform: `rotateX(${hoverTilt.rx}deg) rotateY(${hoverTilt.ry}deg)`,
        }}
        className={cn(
          "relative overflow-hidden border-2 bg-[#f4efe2] shadow-[0_18px_40px_-14px_rgba(24,58,41,0.36)] transition-transform duration-300 ease-out",
          isStudio
            ? "h-[272px] w-[204px] rounded-[28px] sm:h-[300px] sm:w-[225px]"
            : "h-[200px] w-[150px] rounded-[24px]",
          isListening
            ? "border-rose-300 ring-2 ring-rose-400/35"
            : isThinking
              ? "border-amber-200 ring-2 ring-amber-300/35"
              : isSpeaking
                ? "border-emerald-300 ring-2 ring-emerald-400/35"
                : "border-white/90",
        )}
      >
        <Image
          src={HARU_SENSEI_IMAGE}
          alt="Thầy Haru Sensei — Gia sư tiếng Nhật AI"
          fill
          sizes={isStudio ? "240px" : "160px"}
          priority
          className="object-cover object-center"
        />

        {/* Delicate inner frame border */}
        <div className="pointer-events-none absolute inset-1.5 rounded-[20px] border border-white/35" />

        {/* Live compact status badge hovering subtly without obscuring pedestal flowers */}
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#143324]/75 px-2 py-0.5 backdrop-blur-xs">
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isListening
                  ? "bg-rose-400 animate-ping"
                  : isThinking
                    ? "bg-amber-300 animate-pulse"
                    : isSpeaking
                      ? "bg-emerald-300 animate-pulse"
                      : "bg-emerald-300",
              )}
            />
            <span className="text-[10px] font-bold tracking-wide text-white">
              ハル先生
            </span>
          </div>

          {(isSpeaking || isListening) && (
            <div className="flex h-4 items-center gap-0.5 rounded-full bg-[#143324]/75 px-2 backdrop-blur-xs">
              {[0.45, 0.95, 0.65, 1].map((h, idx) => (
                <motion.span
                  key={idx}
                  animate={{ scaleY: [0.35, h, 0.35] }}
                  transition={{
                    duration: 0.42,
                    repeat: Infinity,
                    delay: idx * 0.08,
                  }}
                  className={cn(
                    "h-2.5 w-0.5 rounded-full",
                    isListening ? "bg-rose-200" : "bg-emerald-200",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
