"use client";

import { cn } from "@/lib/utils";

/**
 * Authentic carved Japanese Hanko / Rakkan seal stamp (vermilion / bamboo ink).
 * Pure decorative craft mark harmonized with Bamboo Scholar aesthetic.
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
      ? "border-[#b33022] bg-[#b33022]/[0.09] text-[#b33022]"
      : tone === "gold"
        ? "border-[#8c6534] bg-[#d4b776]/25 text-[#6b4f39]"
        : tone === "ivory"
          ? "border-[#b33022] bg-[#fdf7e7]/90 text-[#b33022]"
          : "border-[#2a543d] bg-[#2a543d]/[0.1] text-[#2a543d]";

  const sizeCls =
    size === "sm"
      ? "px-2 py-0.5 text-[11px]"
      : size === "lg"
        ? "px-3.5 py-2 text-base"
        : "px-2.5 py-1 text-xs";

  return (
    <span
      className={cn(
        "inline-flex -rotate-2 items-center gap-1.5 rounded-[7px] border-2 font-extrabold tracking-wider select-none shadow-[inset_0_0_0_1px_rgba(255,250,234,0.5)]",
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
 * Lightweight pointer-events-none floating Sakura petal overlay.
 */
export function SakuraDriftLayer({ className }: { className?: string }) {
  const petals = [
    { left: "14%", top: "6%", delay: "0s", size: 14 },
    { left: "42%", top: "2%", delay: "2.6s", size: 11 },
    { left: "71%", top: "8%", delay: "4.8s", size: 13 },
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
          className="animate-sakura-drift absolute text-[#e87996]/40"
          fill="currentColor"
        >
          <path d="M12 2C9.5 6.5 5 9.5 5 14.5C5 18.2 8 21 12 21C16 21 19 18.2 19 14.5C19 9.5 14.5 6.5 12 2ZM12 6.5L13.5 10.5L12 12L10.5 10.5L12 6.5Z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Classical Bamboo & Sumi-ink section divider with carved numeral stamp.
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
        "relative flex flex-wrap items-end justify-between gap-3 border-b border-[#e2dcd0] pb-3",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {kanjiNum && (
          <span className="font-jp inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-[#e8beb9] bg-gradient-to-b from-[#fff5f4] to-[#fdeae7] px-2 text-xs font-bold tracking-widest text-[#c9372c] shadow-[0_1px_2px_rgba(201,55,44,0.1)]">
            {kanjiNum}
          </span>
        )}
        <div>
          <h3 className="text-lg font-bold tracking-tight text-[#171c21] sm:text-xl">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs font-medium text-[#5c636a] sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-1px] left-0 h-[2px] w-20 bg-gradient-to-r from-[#c9372c] via-[#d99b38] to-transparent"
      />
    </div>
  );
}
