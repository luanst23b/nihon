"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Compact square antique vermilion or gold seal stamp (Triện gỗ cổ).
 */
export function CarvedSealStamp({
  kanji,
  tone = "vermilion",
  size = "sm",
  vertical = false,
  className,
}: {
  kanji: string;
  tone?: "vermilion" | "gold" | "green";
  size?: "xs" | "sm" | "md" | "lg";
  vertical?: boolean;
  className?: string;
}) {
  const toneCls =
    tone === "vermilion"
      ? "border-[#b33022] bg-[#b33022]/10 text-[#b33022] shadow-[inset_0_0_0_0.5px_rgba(179,48,34,0.35)]"
      : tone === "gold"
        ? "border-[#8c6534] bg-[#d4b776]/25 text-[#6b4f39]"
        : "border-[#2a543d] bg-[#2a543d]/10 text-[#2a543d]";

  const sizeCls =
    size === "xs"
      ? "min-w-[18px] h-[18px] px-0.5 text-[10px] rounded-[3px] border"
      : size === "sm"
        ? "min-w-[22px] px-1 py-0.5 text-[11px] rounded-[4px] border-[1.5px]"
        : size === "md"
          ? "min-w-[28px] px-1.5 py-1 text-xs rounded-[5px] border-2"
          : "w-10 h-10 text-xl rounded-md border-2";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-extrabold leading-none tracking-tighter select-none",
        vertical && "[writing-mode:vertical-rl]",
        toneCls,
        sizeCls,
        className,
      )}
    >
      {kanji}
    </span>
  );
}

/**
 * Hemp cord tie stitch piercing through bamboo slip slots (SVG vector).
 */
export function HempCordTie({
  active = false,
  className,
}: {
  active?: boolean;
  className?: string;
}) {
  const strokeMain = active ? "#b33022" : "#7c582b";
  const strokeHi = active ? "#df604e" : "#b88f55";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 28"
      className={cn("h-6 w-3.5 shrink-0 select-none", className)}
      fill="none"
    >
      {/* Vertical cord passing behind/front */}
      <path
        d="M9 0V28"
        stroke={strokeMain}
        strokeWidth="2.4"
        strokeDasharray="3 1.5"
      />
      {/* Cross knot */}
      <ellipse
        cx="9"
        cy="14"
        rx="5.5"
        ry="3.2"
        fill={strokeMain}
        stroke="#4a3115"
        strokeWidth="0.9"
      />
      <path
        d="M5 13.5C7 11.8 11 11.8 13 13.5"
        stroke={strokeHi}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal architectural no-op scroll cap retained for component API compatibility.
 */
export function BambooScrollEndCap({
  side: _side,
  className: _className,
}: {
  side: "left" | "right";
  className?: string;
}) {
  void _side;
  void _className;
  return null;
}

/**
 * Antique bronze hanging scholar bell icon for top header notifications.
 */
export function BronzeBellIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={cn("h-5 w-5", className)}
      fill="none"
    >
      {/* Cord loop */}
      <path d="M14 2V6" stroke="#7c582b" strokeWidth="2" strokeLinecap="round" />
      {/* Bell body */}
      <path
        d="M8.5 11.5C8.5 8.4 10.9 6 14 6C17.1 6 19.5 8.4 19.5 11.5V16.5L21.5 19.5H6.5L8.5 16.5V11.5Z"
        fill="url(#bronzeBellGrad)"
        stroke="#5d3d1b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Highlight */}
      <path
        d="M11 10.5C11 9.1 12.1 8 13.5 8"
        stroke="#fff3cf"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Clapper */}
      <circle cx="14" cy="21.5" r="2" fill="#8c6534" stroke="#4a3115" strokeWidth="1" />
      <defs>
        <linearGradient id="bronzeBellGrad" x1="7" y1="6" x2="21" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e6c477" />
          <stop offset="0.55" stopColor="#b88940" />
          <stop offset="1" stopColor="#7a5321" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Chibi ancient scholar portrait inside round wooden frame.
 */
export function ScholarChibiAvatar({
  initial,
  isPro,
  className,
}: {
  initial?: string;
  isPro?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 shadow-2xs",
        isPro
          ? "border-[#c9372c] bg-gradient-to-b from-[#fdf3da] to-[#eccd8d]"
          : "border-[#cfa96b] bg-[#f7f2e5]",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="h-full w-full"
        fill="none"
      >
        {/* Scholar traditional cap */}
        <path d="M8 13C11 8 25 8 28 13Z" fill="#2b1d14" />
        <rect x="6" y="12.5" width="24" height="2.6" rx="1.2" fill="#3a271c" />
        <circle cx="18" cy="8.5" r="2" fill={isPro ? "#b33022" : "#8c6534"} />
        {/* Face */}
        <circle cx="18" cy="20" r="7" fill="#fce4c6" stroke="#8c6534" strokeWidth="1" />
        {/* Eyes & gentle smile */}
        <circle cx="15.5" cy="19.5" r="1" fill="#2b1d14" />
        <circle cx="20.5" cy="19.5" r="1" fill="#2b1d14" />
        <path d="M16 22.2C17 23.1 19 23.1 20 22.2" stroke="#8c4e32" strokeWidth="1.1" strokeLinecap="round" />
        {/* Scholar robe shoulders */}
        <path d="M8 35C9 29 13 27 18 27C23 27 27 29 28 35H8Z" fill="#2a543d" />
        <path d="M15 27.5L18 32.5L21 27.5" stroke="#f7f2e5" strokeWidth="1.3" />
      </svg>
      {initial && (
        <span className="sr-only">{initial}</span>
      )}
    </span>
  );
}

/**
 * Tied stack of ancient bamboo slips icon (for task cards & learning headers).
 */
export function BambooSlipBundleIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={cn("h-8 w-8 shrink-0", className)}
      fill="none"
    >
      <g transform="rotate(-12 20 20)">
        <rect x="7" y="7" width="6" height="26" rx="1.5" fill="#e6d09a" stroke="#7c582b" strokeWidth="1.2" />
        <rect x="13" y="6" width="6" height="27" rx="1.5" fill="#d4b776" stroke="#7c582b" strokeWidth="1.2" />
        <rect x="19" y="7" width="6" height="26" rx="1.5" fill="#eddcb0" stroke="#7c582b" strokeWidth="1.2" />
        <rect x="25" y="8" width="6" height="25" rx="1.5" fill="#dec284" stroke="#7c582b" strokeWidth="1.2" />
        {/* Binding hemp cords */}
        <path d="M6 14H32" stroke="#6b4f39" strokeWidth="1.8" strokeDasharray="3 1" />
        <path d="M6 26H32" stroke="#b33022" strokeWidth="1.8" strokeDasharray="3 1" />
      </g>
    </svg>
  );
}

/**
 * Natural 6-node horizontal bamboo stalk progress bar with red cord knots and green bamboo shoots.
 */
export function BambooStalkProgress({
  completedSegments,
  totalSegments = 6,
  progressPct,
  completedMinutes,
  dailyTargetMinutes,
  remainingMinutes,
}: {
  completedSegments: number;
  totalSegments?: number;
  progressPct: number;
  completedMinutes: number;
  dailyTargetMinutes: number;
  remainingMinutes: number;
}) {
  const safeTotal = Math.max(2, totalSegments);
  const clampedCompleted = Math.max(0, Math.min(safeTotal, completedSegments));
  const segmentIndices = Array.from({ length: safeTotal }, (_, i) => i);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-extrabold text-[#2b1d14]">
          {clampedCompleted}/{safeTotal} chặng xong
        </span>
        <span className="font-bold text-[#6b4f39]">{progressPct}%</span>
      </div>

      {/* Bamboo 6-segment natural culm */}
      <div className="relative py-2">
        <div className="relative flex w-full items-center">
          {segmentIndices.map((idx) => {
            // Segment fills based on completed chặng or proportional overall %
            const isFilled =
              idx < clampedCompleted ||
              progressPct >= Math.round(((idx + 1) / safeTotal) * 100);
            const showLeafAbove = idx % 2 === 1;
            const showLeafBelow = idx % 2 === 0 && idx > 0;

            return (
              <div key={idx} className="relative flex flex-1 items-center">
                {/* Bamboo internode segment */}
                <div
                  className={cn(
                    "relative h-3.5 w-full border-y transition-all duration-300 sm:h-4",
                    idx === 0 && "rounded-l-full border-l",
                    idx === safeTotal - 1 && "rounded-r-full border-r",
                    isFilled
                      ? "border-[#2a543d] bg-gradient-to-b from-[#6ca068] via-[#3d6e50] to-[#274b35] shadow-[inset_0_1.5px_0_rgba(220,245,215,0.45),0_2px_4px_rgba(42,84,61,0.2)]"
                      : "border-[#b59c6b] bg-gradient-to-b from-[#f8f0dc] via-[#eadab4] to-[#d6be86] shadow-[inset_0_1.5px_0_rgba(255,252,240,0.85)]",
                  )}
                >
                  {/* Subtle bamboo shine streak */}
                  <span
                    className={cn(
                      "pointer-events-none absolute inset-x-1 top-[2px] h-[2px] rounded-full",
                      isFilled ? "bg-white/25" : "bg-white/60",
                    )}
                  />
                </div>

                {/* Crimson knotted joint between internodes */}
                {idx < safeTotal - 1 && (
                  <div className="relative z-10 -mx-[5px] flex shrink-0 items-center justify-center">
                    {/* Sprouting bamboo leaves SVG */}
                    {(showLeafAbove || showLeafBelow) && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 36 28"
                        className={cn(
                          "pointer-events-none absolute h-6 w-8",
                          showLeafAbove ? "-top-5 -left-1" : "-bottom-4 -left-1 scale-y-[-1]",
                        )}
                        fill="none"
                      >
                        <path
                          d="M12 25C15 17 22 10 33 5C27 12 20 19 14 25Z"
                          fill={isFilled ? "#2a543d" : "#56835c"}
                          opacity={isFilled ? "0.95" : "0.78"}
                        />
                        <path
                          d="M11 24C9 15 11 8 17 2C15 9 13 17 12 24Z"
                          fill={isFilled ? "#3d6e50" : "#6c996f"}
                          opacity={isFilled ? "0.9" : "0.72"}
                        />
                      </svg>
                    )}

                    {/* Node ring + red vermilion cord knot */}
                    <div className="flex h-5 w-2.5 flex-col items-center justify-center rounded-[3px] border border-[#6e241b] bg-gradient-to-b from-[#d44230] via-[#b33022] to-[#872116] shadow-xs">
                      <span className="h-[1.5px] w-full bg-[#f5c0a8]/55" />
                      <span className="mt-1 h-[1.5px] w-full bg-[#4a120c]/55" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-medium text-[#6b4f39]">
        <span>
          Đã học {completedMinutes}/{dailyTargetMinutes} phút
        </span>
        <span className="font-bold text-[#2a543d]">
          {remainingMinutes > 0
            ? `Còn ${remainingMinutes} phút`
            : "Tròn 2 tiếng! Đạt mục tiêu 🎉"}
        </span>
      </div>
    </div>
  );
}

/**
 * Sumi-ink brush sweep backdrop strip behind roadmap headings.
 */
export function CalligraphyBrushRibbon({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const strokePathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const pathEl = strokePathRef.current;
    if (!pathEl || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      return;
    }

    let cancelled = false;
    let revertAnim: (() => void) | undefined;

    (async () => {
      try {
        const [{ animate }, { createDrawable }] = await Promise.all([
          import("animejs"),
          import("animejs/svg"),
        ]);
        if (cancelled || !strokePathRef.current) return;
        const drawables = createDrawable(strokePathRef.current, 0, 0);
        const anim = animate(drawables, {
          draw: ["0 0", "0 1"],
          duration: 820,
          ease: "outCubic",
        });
        revertAnim = () => anim.revert(false);
      } catch {
        // fallback leaves underline visible
      }
    })();

    return () => {
      cancelled = true;
      revertAnim?.();
    };
  }, []);

  return (
    <div
      className={cn(
        "relative inline-flex max-w-full flex-col items-start",
        className,
      )}
    >
      <div
        className={cn(
          "relative inline-flex max-w-full items-center bg-gradient-to-r from-[#2b1d14] via-[#3a281d] to-[#6b4f39] px-4 py-1.5 text-[11px] font-extrabold tracking-wider text-[#fdf7e7] uppercase shadow-[0_3px_8px_-3px_rgba(26,15,8,0.45)]",
          "rounded-l-sm rounded-r-xl border-l-4 border-l-[#b33022]",
        )}
      >
        <span className="truncate">{children}</span>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 8"
        preserveAspectRatio="none"
        className="pointer-events-none mt-0.5 h-1.5 w-48 text-[#b33022]/85"
      >
        <path
          ref={strokePathRef}
          d="M2 5 C 48 1.5, 138 6.5, 218 3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Full-viewport sunlit Japanese Kyoto Pagoda, Sakura & Mt. Fuji Washi wallpaper backdrop.
 */
export function ScholarStudyInkWashBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-92"
        style={{ backgroundImage: "url('/images/japan-fullweb-bg.webp')" }}
      />
      {/* Gentle bright Washi veil keeps central content crisp while edges show blossoms & Fuji */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_56%_45%,rgba(250,247,240,0.68)_0%,rgba(250,247,240,0.34)_62%,rgba(250,247,240,0.16)_100%)]" />
    </div>
  );
}

/**
 * Reusable Architectural Japanese Washi Editorial Hero Banner.
 */
export function ScholarHeroScroll({
  sealKanji,
  eyebrow,
  title,
  description,
  badges,
  actions,
  rightPanel,
  children,
  className,
}: {
  sealKanji: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  badges?: React.ReactNode;
  actions?: React.ReactNode;
  rightPanel?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="scholar-scroll-bg relative overflow-hidden rounded-xl px-5 py-5 sm:px-7 sm:py-6">
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 90% 18%, var(--haru-route-tint-a, rgba(232,125,146,0.14)) 0%, transparent 52%), radial-gradient(circle at 12% 92%, var(--haru-route-tint-b, rgba(30,107,82,0.12)) 0%, transparent 48%)",
          }}
          className="pointer-events-none absolute inset-0 transition-all duration-500"
        />
        <div
          aria-hidden="true"
          className="haru-seigaiha-ink pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, var(--haru-route-accent, #c9372c) 0%, #e6b84c 42%, var(--haru-route-secondary, #1e6b52) 78%, transparent 100%)",
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] opacity-65 transition-all duration-500"
        />
        <span
          aria-hidden="true"
          className="font-jp pointer-events-none absolute right-5 -bottom-4 text-[104px] leading-none font-bold text-[#171c21]/[0.035] select-none"
        >
          {sealKanji}
        </span>

        <div className="relative z-10 grid items-center gap-5 lg:grid-cols-12">
          <div className={cn("space-y-3", rightPanel ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-12")}>
            <div className="flex items-start gap-3 sm:gap-4">
              <CarvedSealStamp
                kanji={sealKanji}
                vertical
                size="md"
                tone="vermilion"
                className="mt-1 shrink-0 py-1.5"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                {(eyebrow || badges) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {eyebrow && (
                      <span
                        style={{ color: "var(--haru-route-accent, #c9372c)" }}
                        className="text-[11px] font-bold tracking-widest uppercase transition-colors duration-300"
                      >
                        {eyebrow}
                      </span>
                    )}
                    {badges}
                  </div>
                )}
                <h1 className="text-xl font-bold tracking-tight text-[#171c21] sm:text-2xl md:text-[28px] leading-tight">
                  {title}
                </h1>
                {description && (
                  <div className="max-w-2xl text-xs leading-relaxed text-[#5c636a] sm:text-sm">
                    {description}
                  </div>
                )}
              </div>
            </div>

            {actions && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:pl-11">
                {actions}
              </div>
            )}
          </div>

          {rightPanel && (
            <div className="lg:col-span-5 xl:col-span-4">{rightPanel}</div>
          )}
        </div>

        {children && <div className="relative z-10 mt-4 border-t border-[#e2dcd0] pt-4">{children}</div>}
      </div>
    </div>
  );
}

/**
 * Clean architectural no-op stud helper retained for backwards compatibility.
 */
export function BambooCordPins({
  variant: _variant = "corners",
  active: _active = false,
}: {
  variant?: "corners" | "sides";
  active?: boolean;
}) {
  void _variant;
  void _active;
  return null;
}

