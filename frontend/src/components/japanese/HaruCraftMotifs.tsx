"use client";

import { cn } from "@/lib/utils";

/**
 * Authentic carved Japanese Hanko / Rakkan seal stamp (朱肉 vermilion ink or kinpaku gold).
 * Pure decorative craft mark that adds stationery character without obstructing taps.
 */
export function HankoSeal({
  kanji,
  label,
  tone = "vermilion",
  size = "md",
  className,
}: {
  kanji: string;
  label?: string;
  tone?: "vermilion" | "matcha" | "gold" | "ivory";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const toneCls =
    tone === "vermilion"
      ? "border-[#c5422d] bg-[#c5422d]/[0.09] text-[#b93520]"
      : tone === "gold"
        ? "border-[#b58939] bg-[#b58939]/[0.12] text-[#8c631a]"
        : tone === "ivory"
          ? "border-[#f3d8a3]/85 bg-[#f3d8a3]/12 text-[#fde6b7]"
          : "border-[#26563e] bg-[#26563e]/[0.09] text-[#1e4a34]";

  const sizeCls =
    size === "sm"
      ? "px-2 py-0.5 text-[11px]"
      : size === "lg"
        ? "px-3.5 py-2 text-base"
        : "px-2.5 py-1 text-xs";

  return (
    <span
      className={cn(
        "inline-flex -rotate-2 items-center gap-1.5 rounded-[7px] border-2 font-extrabold tracking-wider select-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)]",
        toneCls,
        sizeCls,
        className,
      )}
    >
      <span className="leading-none">{kanji}</span>
      {label && (
        <span className="border-l border-current/35 pl-1.5 text-[10px] font-bold tracking-widest uppercase">
          {label}
        </span>
      )}
    </span>
  );
}

/**
 * Lightweight pointer-events-none floating Sakura petal overlay for deep forest hero banners.
 * Pure CSS transform/opacity respecting prefers-reduced-motion.
 */
export function SakuraDriftLayer({ className }: { className?: string }) {
  const petals = [
    { left: "14%", top: "6%", delay: "0s", size: 15 },
    { left: "42%", top: "2%", delay: "2.6s", size: 12 },
    { left: "71%", top: "8%", delay: "4.8s", size: 14 },
    { left: "86%", top: "14%", delay: "1.4s", size: 11 },
  ];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {petals.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
          className="animate-sakura-drift absolute text-[#f8c6d4]/70"
          fill="currentColor"
        >
          <path d="M12 2C9.5 6.5 5 9.5 5 14.5C5 18.2 8 21 12 21C16 21 19 18.2 19 14.5C19 9.5 14.5 6.5 12 2ZM12 6.5L13.5 10.5L12 12L10.5 10.5L12 6.5Z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Japanese wooden Ema / stationery chapter divider with subtle brush-line + Kanji seal.
 */
export function EditorialSectionHeader({
  kanjiNum,
  title,
  subtitle,
  action,
  className,
}: {
  kanjiNum?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-3 border-b border-[#dfd8c7] pb-2.5",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {kanjiNum && (
          <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border-2 border-[#c5422d]/70 bg-[#c5422d]/[0.08] px-2 text-xs font-extrabold tracking-widest text-[#b93520] shadow-2xs">
            {kanjiNum}
          </span>
        )}
        <div>
          <h3 className="text-lg font-extrabold tracking-tight text-[#18211a] sm:text-xl">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs font-medium text-[#5c665d] sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}

