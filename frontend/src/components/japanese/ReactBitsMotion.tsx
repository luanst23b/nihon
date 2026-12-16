"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Smooth easing numeric counter inspired by React Bits CountUp,
 * respecting prefers-reduced-motion and avoiding React 19 lint hazards.
 */
export function CountUpMetric({
  value,
  durationMs = 680,
  className,
}: {
  value: number;
  durationMs?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [animated, setAnimated] = useState(value);
  const prevTargetRef = useRef(value);

  useEffect(() => {
    if (prefersReduced) return;
    const from = prevTargetRef.current === value ? 0 : prevTargetRef.current;
    prevTargetRef.current = value;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      // Ease-out cubic for snappy finish
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimated(Math.round(from + (value - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs, prefersReduced]);

  const displayed = prefersReduced ? value : animated;
  return (
    <span className={className}>
      {new Intl.NumberFormat("vi-VN").format(displayed)}
    </span>
  );
}

/**
 * Lightweight radial cursor spotlight surface inspired by React Bits SpotlightCard.
 */
export function SpotlightBentoCard({
  children,
  className,
  spotlightColor = "rgba(38, 86, 62, 0.11)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/**
 * Staggered entrance animation following Haru's 180-240ms ease-out discipline.
 */
export function MotionReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.22,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tactile wooden bamboo-slip spring physics for horizontal navigation slips
 * and Chặng study bars: feels like gently pulling a real tied bamboo strip.
 */
export function BambooSlipSpring({
  children,
  className,
  slideX = 6,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  slideX?: number;
  active?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      animate={{ x: active ? slideX : 0 }}
      whileHover={{ x: slideX }}
      whileTap={{ scale: 0.985, x: Math.max(1, slideX - 3) }}
      transition={{
        type: "spring",
        stiffness: 460,
        damping: 28,
        mass: 0.65,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Crisp upward tactile lift & woody tap compression for bamboo plaque tiles.
 */
export function BambooPlaqueSpring({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.012 }}
      whileTap={{ scale: 0.98, y: 1 }}
      transition={{
        type: "spring",
        stiffness: 430,
        damping: 26,
        mass: 0.68,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated perimeter border-beam halo inspired by Magic UI BorderBeam,
 * spotlighting active "Next Step" lesson / PRO scholar plaques without layout shift.
 */
export function MagicBorderBeam({
  className,
  variant = "vermilion",
}: {
  className?: string;
  variant?: "vermilion" | "matcha" | "gold";
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const gradient =
    variant === "matcha"
      ? "conic-gradient(from 0deg, transparent 0deg, rgba(42,84,61,0.78) 45deg, rgba(212,183,118,0.88) 85deg, transparent 130deg)"
      : variant === "gold"
        ? "conic-gradient(from 0deg, transparent 0deg, rgba(212,183,118,0.92) 55deg, rgba(179,48,34,0.74) 95deg, transparent 140deg)"
        : "conic-gradient(from 0deg, transparent 0deg, rgba(179,48,34,0.84) 50deg, rgba(212,183,118,0.95) 90deg, transparent 135deg)";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-[1.5px]",
        className,
      )}
      style={{
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    >
      <div
        className="haru-border-beam-spinner absolute top-1/2 left-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
        style={{ background: gradient }}
      />
    </div>
  );
}
