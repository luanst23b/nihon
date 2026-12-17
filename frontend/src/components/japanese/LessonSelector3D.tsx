"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Layers,
} from "lucide-react";
import { BambooCordPins } from "@/components/japanese/BambooMotifs";
import { BambooPlaqueSpring } from "@/components/japanese/ReactBitsMotion";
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
      "border-[1.5px] border-[#e6dac6] bg-gradient-to-br from-white via-[#fffdf9] to-[#faf4e8] shadow-[0_10px_28px_-12px_rgba(27,34,40,0.10)]",
    headerIcon: "text-[#9f7944]",
    allActive:
      "border border-[#9e261d] border-b-[3px] bg-gradient-to-b from-[#de4b3f] to-[#c9372c] text-white shadow-sm",
    allIdle:
      "border border-[#e5dac5] border-b-[3px] bg-white text-[#5c636a] hover:border-[#cfa96b] hover:bg-[#faf4e8]",
    tileIdle:
      "bamboo-slat border-[#e5dac5] border-b-[#d4c2a1] hover:border-[#cfa96b] hover:border-b-[#9f7944] hover:shadow-[0_10px_20px_-10px_rgba(27,34,40,0.12)]",
    tileActive:
      "bamboo-slat-active border-[#c9372c] border-b-[#9e261d] text-[#1b2228] shadow-[0_10px_20px_-10px_rgba(201,55,44,0.28)] ring-1 ring-[#c9372c]/25",
    numIdle: "bg-[#faf5ea] text-[#5c636a] border border-[#e5dac5]",
    numActive: "bg-[#c9372c] text-white border border-white/40",
    countIdle: "bg-white text-[#5c636a] border border-[#e5dac5]",
    countActive: "bg-[#c9372c]/12 text-[#9e261d] border border-[#c9372c]/25",
    triggerBtn:
      "border-[#e3cfa9] border-b-[#cfa96b] bg-gradient-to-b from-white to-[#faf3e4] text-[#1b2228] hover:border-[#9f7944]",
    popoverBorder: "border-[#e5dac5] bg-white",
    titleTextIdle: "text-[#1b2228]",
    subTextIdle: "text-[#5c636a]",
  },
  vermilion: {
    shell:
      "border-[1.5px] border-[#e6dac6] bg-gradient-to-br from-white via-[#fffdf9] to-[#fff4f3] shadow-[0_10px_28px_-12px_rgba(27,34,40,0.10)]",
    headerIcon: "text-[#c9372c]",
    allActive:
      "border border-[#9e261d] border-b-[3px] bg-gradient-to-b from-[#de4b3f] to-[#c9372c] text-white shadow-sm",
    allIdle:
      "border border-[#e5dac5] border-b-[3px] bg-white text-[#c9372c] hover:border-[#c9372c] hover:bg-[#fff2f0]",
    tileIdle:
      "bamboo-slat border-[#e5dac5] border-b-[#d4c2a1] hover:border-[#c9372c] hover:border-b-[#9e261d] hover:shadow-[0_10px_20px_-10px_rgba(201,55,44,0.18)]",
    tileActive:
      "bamboo-slat-active border-[#c9372c] border-b-[#9e261d] text-[#1b2228] shadow-[0_10px_20px_-10px_rgba(201,55,44,0.28)] ring-1 ring-[#c9372c]/25",
    numIdle: "bg-[#fff2f0] text-[#c9372c] border border-[#f2c4be]",
    numActive: "bg-[#c9372c] text-white border border-white/40",
    countIdle: "bg-white text-[#9e261d] border border-[#f2d6d0]",
    countActive: "bg-[#c9372c]/12 text-[#9e261d] border border-[#c9372c]/25",
    triggerBtn:
      "border-[#e3cfa9] border-b-[#cfa96b] bg-gradient-to-b from-white to-[#fff5f3] text-[#1b2228] hover:border-[#c9372c]",
    popoverBorder: "border-[#e5dac5] bg-white",
    titleTextIdle: "text-[#1b2228]",
    subTextIdle: "text-[#5c636a]",
  },
  indigo: {
    shell:
      "border-[1.5px] border-[#e6dac6] bg-gradient-to-br from-white via-[#fffdf9] to-[#f4faf7] shadow-[0_10px_28px_-12px_rgba(27,34,40,0.10)]",
    headerIcon: "text-[#1e6b52]",
    allActive:
      "border border-[#15523e] border-b-[3px] bg-gradient-to-b from-[#2b8467] to-[#1e6b52] text-white shadow-sm",
    allIdle:
      "border border-[#e5dac5] border-b-[3px] bg-white text-[#1e6b52] hover:border-[#1e6b52] hover:bg-[#e9f5ef]",
    tileIdle:
      "bamboo-slat border-[#e5dac5] border-b-[#d4c2a1] hover:border-[#1e6b52] hover:border-b-[#15523e] hover:shadow-[0_10px_20px_-10px_rgba(30,107,82,0.18)]",
    tileActive:
      "bamboo-slat-active border-[#1e6b52] border-b-[#15523e] text-[#1b2228] shadow-[0_10px_20px_-10px_rgba(30,107,82,0.25)] ring-1 ring-[#1e6b52]/25",
    numIdle: "bg-[#e9f5ef] text-[#1e6b52] border border-[#b5d8c9]",
    numActive: "bg-[#1e6b52] text-white border border-white/40",
    countIdle: "bg-white text-[#1e6b52] border border-[#cfe3d8]",
    countActive: "bg-[#1e6b52]/12 text-[#15523e] border border-[#1e6b52]/25",
    triggerBtn:
      "border-[#e3cfa9] border-b-[#cfa96b] bg-gradient-to-b from-white to-[#f4faf7] text-[#1b2228] hover:border-[#1e6b52]",
    popoverBorder: "border-[#e5dac5] bg-white",
    titleTextIdle: "text-[#1b2228]",
    subTextIdle: "text-[#5c636a]",
  },
  teal: {
    shell:
      "border-[1.5px] border-[#e6dac6] bg-gradient-to-br from-white via-[#fffdf9] to-[#f4faf7] shadow-[0_10px_28px_-12px_rgba(27,34,40,0.10)]",
    headerIcon: "text-[#1e6b52]",
    allActive:
      "border border-[#15523e] border-b-[3px] bg-gradient-to-b from-[#2b8467] to-[#1e6b52] text-white shadow-sm",
    allIdle:
      "border border-[#e5dac5] border-b-[3px] bg-white text-[#1e6b52] hover:border-[#1e6b52] hover:bg-[#e9f5ef]",
    tileIdle:
      "bamboo-slat border-[#e5dac5] border-b-[#d4c2a1] hover:border-[#1e6b52] hover:border-b-[#15523e] hover:shadow-[0_10px_20px_-10px_rgba(30,107,82,0.18)]",
    tileActive:
      "bamboo-slat-active border-[#1e6b52] border-b-[#15523e] text-[#1b2228] shadow-[0_10px_20px_-10px_rgba(30,107,82,0.25)] ring-1 ring-[#1e6b52]/25",
    numIdle: "bg-[#e9f5ef] text-[#1e6b52] border border-[#b5d8c9]",
    numActive: "bg-[#1e6b52] text-white border border-white/40",
    countIdle: "bg-white text-[#1e6b52] border border-[#cfe3d8]",
    countActive: "bg-[#1e6b52]/12 text-[#15523e] border border-[#1e6b52]/25",
    triggerBtn:
      "border-[#e3cfa9] border-b-[#cfa96b] bg-gradient-to-b from-white to-[#f4faf7] text-[#1b2228] hover:border-[#1e6b52]",
    popoverBorder: "border-[#e5dac5] bg-white",
    titleTextIdle: "text-[#1b2228]",
    subTextIdle: "text-[#5c636a]",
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
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#1a0f08]">
            <span className={p.headerIcon}>{icon}</span>
            {title}
          </h2>
          <p className="text-xs font-medium text-[#6b4f39] sm:text-sm">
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
                "min-h-9 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-all active:translate-y-[1px] active:border-b-[2px] cursor-pointer",
                allButton.active ? p.allActive : p.allIdle,
              )}
            >
              {allButton.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] px-3 py-1.5 text-xs font-extrabold text-[#2b1d14] transition-all hover:bg-[#efe3c6] active:translate-y-[1px] cursor-pointer"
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
            "mt-3.5 flex gap-2.5 overflow-x-auto p-1 pb-2 sm:grid sm:max-h-68 sm:overflow-y-auto sm:p-1.5",
            colsClass,
          )}
        >
          {items.map((item) => {
            const cleanTitle = item.title
              ? item.title.replace(/^Bài\s+\d+\s*[·:\-–]\s*/i, "")
              : "";
            return (
              <BambooPlaqueSpring key={item.key} className="min-w-[144px] shrink-0 sm:min-w-0">
                <button
                  type="button"
                  onClick={item.onClick}
                  className={cn(
                    "group relative w-full rounded-2xl border border-b-[4px] px-4 py-2.5 text-left transition-[border-color,box-shadow] duration-150 cursor-pointer",
                    "shadow-[inset_0_1px_0_rgba(255,253,246,0.85),0_6px_14px_-8px_rgba(43,29,20,0.2)]",
                    item.selected ? p.tileActive : p.tileIdle,
                  )}
                >
                  <BambooCordPins variant="sides" active={item.selected} />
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
                          item.selected ? "text-[#1a0f08]" : p.titleTextIdle,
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
                      item.selected ? "text-[#3a2516]" : p.subTextIdle,
                    )}
                  >
                    {cleanTitle || item.countText}
                  </div>
                </button>
              </BambooPlaqueSpring>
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
        className="flex h-9 w-8 items-center justify-center rounded-xl border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] text-[#2b1d14] transition hover:bg-[#f4ebd3] active:translate-y-[1px] disabled:opacity-40 cursor-pointer"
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
        className="flex h-9 w-8 items-center justify-center rounded-xl border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] text-[#2b1d14] transition hover:bg-[#f4ebd3] active:translate-y-[1px] disabled:opacity-40 cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {open && (
        <div
          className={cn(
            "haru-genkou-grid absolute top-full right-0 z-50 mt-2 w-[310px] rounded-3xl border-2 p-3.5 shadow-[0_24px_54px_-16px_rgba(43,29,20,0.34)] backdrop-blur-xl sm:w-[390px]",
            p.popoverBorder,
          )}
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-[#dfd2b5] pb-2">
            <span className="text-xs font-extrabold text-[#1a0f08]">
              Chọn nhanh bài {levelLabel} ({orders.length} bài)
            </span>
            <span className="rounded-md border border-[#cbb78c] bg-[#f4ebd3] px-2 py-0.5 text-[10px] font-extrabold text-[#6b4f39]">
              Trúc Giản 3D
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

