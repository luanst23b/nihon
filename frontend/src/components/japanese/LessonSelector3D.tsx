"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type Selector3DPigment = "amber" | "vermilion" | "indigo" | "teal";

interface PigmentStyle {
  shell: string;
  headerIcon: string;
  allActive: string;
  allIdle: string;
  tileIdle: string;
  tileActive: string;
  numIdle: string;
  numActive: string;
  countIdle: string;
  countActive: string;
  triggerBtn: string;
  popoverBorder: string;
  titleTextIdle: string;
  subTextIdle: string;
}

const PIGMENT_MAP: Record<Selector3DPigment, PigmentStyle> = {
  amber: {
    shell:
      "border-2 border-[#ebd5a7] bg-gradient-to-br from-[#fffdf7] via-[#fffaf0] to-[#fdf3dc] shadow-[0_14px_32px_-18px_rgba(180,83,9,0.28)]",
    headerIcon: "text-[#d97706]",
    allActive:
      "border border-[#b45309] border-b-[3px] bg-gradient-to-b from-[#d97706] to-[#b45309] text-white shadow-sm",
    allIdle:
      "border border-[#e6d1a4] border-b-[3px] bg-white text-[#92400e] hover:border-[#f59e0b] hover:bg-[#fffbeb]",
    tileIdle:
      "border-[#ead7b0] border-b-[#d4b679] bg-gradient-to-b from-white to-[#fff9ec] hover:border-[#f59e0b] hover:border-b-[#d97706] hover:shadow-[0_12px_24px_-12px_rgba(217,119,6,0.38)]",
    tileActive:
      "border-[#b45309] border-b-[#78350f] bg-gradient-to-br from-[#f59e0b] via-[#d97706] to-[#b45309] text-white shadow-[0_14px_26px_-10px_rgba(180,83,9,0.58)] ring-2 ring-[#fde68a]/70",
    numIdle: "bg-[#fef3c7] text-[#92400e] border border-[#f6d98e]",
    numActive: "bg-white/22 text-[#fef9c3] border border-white/30",
    countIdle: "bg-[#fffbeb] text-[#b45309] border border-[#f3e1b6]",
    countActive: "bg-black/20 text-[#fef3c7] border border-white/20",
    triggerBtn:
      "border-[#e3cc9b] border-b-[#c9a969] bg-gradient-to-b from-white to-[#fff8e6] text-[#78350f] hover:border-[#f59e0b]",
    popoverBorder: "border-[#ebd5a7] bg-[#fffdf7]",
    titleTextIdle: "text-[#18211a]",
    subTextIdle: "text-[#6e5f48]",
  },
  vermilion: {
    shell:
      "border-2 border-[#f2c6c0] bg-gradient-to-br from-[#fffdfd] via-[#fff7f6] to-[#feece9] shadow-[0_14px_32px_-18px_rgba(185,28,28,0.28)]",
    headerIcon: "text-[#dc2626]",
    allActive:
      "border border-[#b91c1c] border-b-[3px] bg-gradient-to-b from-[#ef4444] to-[#b91c1c] text-white shadow-sm",
    allIdle:
      "border border-[#f1c4be] border-b-[3px] bg-white text-[#991b1b] hover:border-[#ef4444] hover:bg-[#fef2f2]",
    tileIdle:
      "border-[#f0c7c1] border-b-[#dca097] bg-gradient-to-b from-white to-[#fff5f4] hover:border-[#ef4444] hover:border-b-[#b91c1c] hover:shadow-[0_12px_24px_-12px_rgba(220,38,38,0.38)]",
    tileActive:
      "border-[#991b1b] border-b-[#7f1d1d] bg-gradient-to-br from-[#ef4444] via-[#dc2626] to-[#b91c1c] text-white shadow-[0_14px_26px_-10px_rgba(185,28,28,0.58)] ring-2 ring-[#fecaca]/70",
    numIdle: "bg-[#fee2e2] text-[#991b1b] border border-[#fca5a5]",
    numActive: "bg-white/22 text-[#fee2e2] border border-white/30",
    countIdle: "bg-[#fff5f5] text-[#c93822] border border-[#f7cfc9]",
    countActive: "bg-black/20 text-[#ffe4e6] border border-white/20",
    triggerBtn:
      "border-[#ecc1ba] border-b-[#d2988f] bg-gradient-to-b from-white to-[#fff3f1] text-[#7f1d1d] hover:border-[#ef4444]",
    popoverBorder: "border-[#f2c6c0] bg-[#fffdfd]",
    titleTextIdle: "text-[#18211a]",
    subTextIdle: "text-[#6b5552]",
  },
  indigo: {
    shell:
      "border-2 border-[#c3d5f8] bg-gradient-to-br from-[#fdfeff] via-[#f6f9ff] to-[#ebf2ff] shadow-[0_14px_32px_-18px_rgba(29,78,216,0.28)]",
    headerIcon: "text-[#2563eb]",
    allActive:
      "border border-[#1d4ed8] border-b-[3px] bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] text-white shadow-sm",
    allIdle:
      "border border-[#c3d5f8] border-b-[3px] bg-white text-[#1e40af] hover:border-[#3b82f6] hover:bg-[#eff6ff]",
    tileIdle:
      "border-[#cad9f5] border-b-[#9fb9eb] bg-gradient-to-b from-white to-[#f5f8ff] hover:border-[#3b82f6] hover:border-b-[#1d4ed8] hover:shadow-[0_12px_24px_-12px_rgba(37,99,235,0.38)]",
    tileActive:
      "border-[#1e40af] border-b-[#1e3a8a] bg-gradient-to-br from-[#3b82f6] via-[#2563eb] to-[#1d4ed8] text-white shadow-[0_14px_26px_-10px_rgba(29,78,216,0.58)] ring-2 ring-[#bfdbfe]/70",
    numIdle: "bg-[#dbeafe] text-[#1e40af] border border-[#93c5fd]",
    numActive: "bg-white/22 text-[#eff6ff] border border-white/30",
    countIdle: "bg-[#eff6ff] text-[#2563eb] border border-[#c7dcfa]",
    countActive: "bg-black/20 text-[#dbeafe] border border-white/20",
    triggerBtn:
      "border-[#bdd0f5] border-b-[#92b0ea] bg-gradient-to-b from-white to-[#f0f5ff] text-[#1e3a8a] hover:border-[#3b82f6]",
    popoverBorder: "border-[#c3d5f8] bg-[#fdfeff]",
    titleTextIdle: "text-[#18211a]",
    subTextIdle: "text-[#52607a]",
  },
  teal: {
    shell:
      "border-2 border-[#bce3dc] bg-gradient-to-br from-[#fcfffe] via-[#f2fbf9] to-[#e6f7f4] shadow-[0_14px_32px_-18px_rgba(15,118,110,0.28)]",
    headerIcon: "text-[#0d9488]",
    allActive:
      "border border-[#0f766e] border-b-[3px] bg-gradient-to-b from-[#14b8a6] to-[#0f766e] text-white shadow-sm",
    allIdle:
      "border border-[#bce3dc] border-b-[3px] bg-white text-[#0f5952] hover:border-[#14b8a6] hover:bg-[#f0fdfa]",
    tileIdle:
      "border-[#bfe3dc] border-b-[#8cc9be] bg-gradient-to-b from-white to-[#f2fbf9] hover:border-[#14b8a6] hover:border-b-[#0f766e] hover:shadow-[0_12px_24px_-12px_rgba(13,148,136,0.38)]",
    tileActive:
      "border-[#0f766e] border-b-[#115e59] bg-gradient-to-br from-[#14b8a6] via-[#0d9488] to-[#0f766e] text-white shadow-[0_14px_26px_-10px_rgba(15,118,110,0.58)] ring-2 ring-[#99f6e4]/70",
    numIdle: "bg-[#ccfbf1] text-[#0f5952] border border-[#5eead4]",
    numActive: "bg-white/22 text-[#f0fdfa] border border-white/30",
    countIdle: "bg-[#f0fdfa] text-[#0f766e] border border-[#bce7df]",
    countActive: "bg-black/20 text-[#ccfbf1] border border-white/20",
    triggerBtn:
      "border-[#aadad1] border-b-[#76beb1] bg-gradient-to-b from-white to-[#edf9f7] text-[#115e59] hover:border-[#0d9488]",
    popoverBorder: "border-[#bce3dc] bg-[#fcfffe]",
    titleTextIdle: "text-[#18211a]",
    subTextIdle: "text-[#426662]",
  },
};

export interface Lesson3DItem {
  key: string;
  order: number;
  title?: string;
  countText: string;
  selected: boolean;
  onClick: () => void;
}

/**
 * Tactile 3D ceramic keycap grid for picking lessons cleanly without flat 2D boxes.
 */
export function LessonDeck3DGrid({
  pigment,
  icon,
  title,
  subtitle,
  items,
  rightBadge,
  allButton,
  colsClass = "sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
}: {
  pigment: Selector3DPigment;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  items: Lesson3DItem[];
  rightBadge?: React.ReactNode;
  allButton?: { label: string; active: boolean; onClick: () => void };
  colsClass?: string;
}) {
  const [expanded, setExpanded] = useState(true);
  const p = PIGMENT_MAP[pigment];
  const activeItem = items.find((it) => it.selected);

  return (
    <div
      className={cn(
        "haru-genkou-grid rounded-3xl p-4 sm:p-5 transition-all",
        p.shell,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#18211a]">
            <span className={p.headerIcon}>{icon}</span>
            {title}
          </h2>
          <p className="text-xs font-medium text-[#5c665d] sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {rightBadge}
          {allButton && (
            <button
              type="button"
              onClick={allButton.onClick}
              className={cn(
                "rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-[2px] cursor-pointer",
                allButton.active ? p.allActive : p.allIdle,
              )}
            >
              {allButton.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#dfd8c8] border-b-[3px] bg-white px-3 py-1.5 text-xs font-extrabold text-[#384239] transition-all hover:bg-[#faf7ef] active:translate-y-[1px] cursor-pointer"
          >
            {expanded ? (
              <>
                Thu gọn <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                {activeItem
                  ? `Bài ${String(activeItem.order).padStart(2, "0")}`
                  : "Mở bảng bài"}{" "}
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div
          className={cn(
            "mt-3.5 flex gap-2.5 overflow-x-auto pb-2 sm:grid sm:max-h-64 sm:overflow-y-auto sm:pr-1",
            colsClass,
          )}
        >
          {items.map((item) => {
            const cleanTitle = item.title
              ? item.title.replace(/^Bài\s+\d+\s*[·:\-–]\s*/i, "")
              : "";
            return (
              <button
                key={item.key}
                type="button"
                onClick={item.onClick}
                className={cn(
                  "group relative min-w-[172px] shrink-0 rounded-2xl border border-b-[4px] px-3 py-2.5 text-left transition-all duration-150 cursor-pointer sm:min-w-0",
                  "shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_14px_-8px_rgba(24,58,41,0.18)]",
                  "hover:-translate-y-1 hover:[transform:perspective(750px)_rotateX(5deg)_rotateY(-3deg)] active:translate-y-[2px] active:border-b-[2px]",
                  item.selected ? p.tileActive : p.tileIdle,
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "flex h-6 min-w-6 items-center justify-center rounded-lg px-1.5 text-[11px] font-black shadow-2xs",
                        item.selected ? p.numActive : p.numIdle,
                      )}
                    >
                      {String(item.order).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-extrabold",
                        item.selected ? "text-white" : p.titleTextIdle,
                      )}
                    >
                      Bài {String(item.order).padStart(2, "0")}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 text-[10px] font-extrabold",
                      item.selected ? p.countActive : p.countIdle,
                    )}
                  >
                    {item.countText}
                  </span>
                </div>
                <div
                  className={cn(
                    "mt-1.5 line-clamp-1 text-xs font-medium",
                    item.selected ? "text-white/90" : p.subTextIdle,
                  )}
                >
                  {cleanTitle || item.countText}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * 3D Tactile Popover Lesson Picker replacing plain browser <select> dropdowns.
 */
export function LessonDropdown3D({
  pigment = "teal",
  orders,
  selectedOrder,
  levelLabel,
  onSelectOrder,
}: {
  pigment?: Selector3DPigment;
  orders: number[];
  selectedOrder: number;
  levelLabel: string;
  onSelectOrder: (order: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const p = PIGMENT_MAP[pigment];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onDocClick);
    return () => window.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const idx = orders.indexOf(selectedOrder);
  const prevOrder = idx > 0 ? orders[idx - 1] : null;
  const nextOrder =
    idx >= 0 && idx < orders.length - 1 ? orders[idx + 1] : null;

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1.5">
      <button
        type="button"
        disabled={!prevOrder}
        onClick={() => prevOrder && onSelectOrder(prevOrder)}
        aria-label="Bài trước"
        className="flex h-9 w-8 items-center justify-center rounded-xl border border-[#cde6e1] border-b-[3px] bg-white text-[#0f5952] transition hover:bg-[#f0fdfa] active:translate-y-[1px] disabled:opacity-40 cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-xl border border-b-[3px] px-3.5 text-xs font-extrabold shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all active:translate-y-[1px] active:border-b-[2px] cursor-pointer",
          p.triggerBtn,
        )}
      >
        <Layers className="h-3.5 w-3.5 shrink-0" />
        <span>
          Bài {String(selectedOrder).padStart(2, "0")} ({levelLabel})
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-150",
            open && "rotate-180",
          )}
        />
      </button>

      <button
        type="button"
        disabled={!nextOrder}
        onClick={() => nextOrder && onSelectOrder(nextOrder)}
        aria-label="Bài tiếp theo"
        className="flex h-9 w-8 items-center justify-center rounded-xl border border-[#cde6e1] border-b-[3px] bg-white text-[#0f5952] transition hover:bg-[#f0fdfa] active:translate-y-[1px] disabled:opacity-40 cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {open && (
        <div
          className={cn(
            "haru-genkou-grid absolute top-full right-0 z-50 mt-2 w-[310px] rounded-3xl border-2 p-3.5 shadow-[0_24px_54px_-16px_rgba(10,54,60,0.38)] backdrop-blur-xl sm:w-[390px]",
            p.popoverBorder,
          )}
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-[#d9ece8] pb-2">
            <span className="text-xs font-extrabold text-[#0f5952]">
              Chọn nhanh bài {levelLabel} ({orders.length} bài)
            </span>
            <span className="rounded-md bg-[#e6f7f4] px-2 py-0.5 text-[10px] font-extrabold text-[#0f766e]">
              3D Deck
            </span>
          </div>
          <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">
            {orders.map((num) => {
              const active = num === selectedOrder;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    onSelectOrder(num);
                    setOpen(false);
                  }}
                  className={cn(
                    "rounded-xl border border-b-[3px] px-2.5 py-2 text-center text-xs font-extrabold transition-all duration-150 cursor-pointer",
                    "hover:-translate-y-0.5 hover:[transform:perspective(600px)_rotateX(6deg)] active:translate-y-[1px] active:border-b-[2px]",
                    active ? p.tileActive : p.tileIdle,
                  )}
                >
                  <div>Bài {String(num).padStart(2, "0")}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

