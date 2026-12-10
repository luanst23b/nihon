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
      "border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd] shadow-[0_10px_24px_-12px_rgba(43,29,20,0.22)]",
    headerIcon: "text-[#8c6534]",
    allActive:
      "border border-[#754e24] border-b-[3px] bg-gradient-to-b from-[#6a4e32] to-[#46311d] text-[#fff9eb] shadow-sm",
    allIdle:
      "border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] text-[#6b4f39] hover:border-[#8c6534] hover:bg-[#f4ebd3]",
    tileIdle:
      "border-[#c9b282] border-b-[#9d773e] bg-gradient-to-b from-[#f6e8c3] via-[#ebd7a4] to-[#dec182] hover:border-[#8c6534] hover:border-b-[#6b4f39] hover:shadow-[0_10px_20px_-10px_rgba(43,29,20,0.3)]",
    tileActive:
      "border-[#b33022] border-b-[#7b1f15] bg-gradient-to-br from-[#d89d4e] via-[#c78535] to-[#a86220] text-[#fffdf7] shadow-[0_12px_22px_-10px_rgba(179,48,34,0.45)] ring-2 ring-[#b33022]/35",
    numIdle: "bg-[#fdf6e2] text-[#6b4f39] border border-[#c9b282]",
    numActive: "bg-[#b33022] text-[#fff9eb] border border-[#f5d7a3]/60",
    countIdle: "bg-[#fdf9ee]/85 text-[#6b4f39] border border-[#d6c297]",
    countActive: "bg-black/20 text-[#fff3d6] border border-white/25",
    triggerBtn:
      "border-[#a88548] border-b-[#7d5d2d] bg-gradient-to-b from-[#f5e7c2] to-[#e4cb90] text-[#2b1d14] hover:border-[#8c6534]",
    popoverBorder: "border-[#b99b63] bg-[#fdf9ee]",
    titleTextIdle: "text-[#1a0f08]",
    subTextIdle: "text-[#6b4f39]",
  },
  vermilion: {
    shell:
      "border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd] shadow-[0_10px_24px_-12px_rgba(43,29,20,0.22)]",
    headerIcon: "text-[#b33022]",
    allActive:
      "border border-[#7b1f15] border-b-[3px] bg-gradient-to-b from-[#c93d2d] to-[#9c2519] text-[#fff9eb] shadow-sm",
    allIdle:
      "border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] text-[#b33022] hover:border-[#b33022] hover:bg-[#fae8e3]",
    tileIdle:
      "border-[#c9b282] border-b-[#9d773e] bg-gradient-to-b from-[#f6e8c3] via-[#ebd7a4] to-[#dec182] hover:border-[#b33022] hover:border-b-[#872116] hover:shadow-[0_10px_20px_-10px_rgba(179,48,34,0.3)]",
    tileActive:
      "border-[#7b1f15] border-b-[#59150d] bg-gradient-to-br from-[#c93d2d] via-[#b33022] to-[#8f2116] text-[#fff9eb] shadow-[0_12px_22px_-10px_rgba(179,48,34,0.52)] ring-2 ring-[#f4cf88]/60",
    numIdle: "bg-[#fae8e3] text-[#b33022] border border-[#e2b3aa]",
    numActive: "bg-white/20 text-[#fff4db] border border-white/30",
    countIdle: "bg-[#fdf9ee]/85 text-[#872116] border border-[#dec198]",
    countActive: "bg-black/20 text-[#ffe6df] border border-white/20",
    triggerBtn:
      "border-[#a88548] border-b-[#7d5d2d] bg-gradient-to-b from-[#f5e7c2] to-[#e4cb90] text-[#2b1d14] hover:border-[#b33022]",
    popoverBorder: "border-[#b99b63] bg-[#fdf9ee]",
    titleTextIdle: "text-[#1a0f08]",
    subTextIdle: "text-[#6b4f39]",
  },
  indigo: {
    shell:
      "border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd] shadow-[0_10px_24px_-12px_rgba(43,29,20,0.22)]",
    headerIcon: "text-[#2a543d]",
    allActive:
      "border border-[#1d3a29] border-b-[3px] bg-gradient-to-b from-[#3d6e50] to-[#234833] text-[#fff9eb] shadow-sm",
    allIdle:
      "border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] text-[#2a543d] hover:border-[#2a543d] hover:bg-[#e8efe5]",
    tileIdle:
      "border-[#c9b282] border-b-[#9d773e] bg-gradient-to-b from-[#f6e8c3] via-[#ebd7a4] to-[#dec182] hover:border-[#2a543d] hover:border-b-[#1b3a29] hover:shadow-[0_10px_20px_-10px_rgba(42,84,61,0.3)]",
    tileActive:
      "border-[#1b3a29] border-b-[#12281c] bg-gradient-to-br from-[#3d6e50] via-[#2a543d] to-[#1d3e2b] text-[#fff9eb] shadow-[0_12px_22px_-10px_rgba(42,84,61,0.52)] ring-2 ring-[#b7d3bc]/70",
    numIdle: "bg-[#e6efe5] text-[#2a543d] border border-[#a8c0a8]",
    numActive: "bg-white/20 text-[#fff9eb] border border-white/30",
    countIdle: "bg-[#fdf9ee]/85 text-[#2a543d] border border-[#c9d6be]",
    countActive: "bg-black/20 text-[#e6efe5] border border-white/20",
    triggerBtn:
      "border-[#a88548] border-b-[#7d5d2d] bg-gradient-to-b from-[#f5e7c2] to-[#e4cb90] text-[#2b1d14] hover:border-[#2a543d]",
    popoverBorder: "border-[#b99b63] bg-[#fdf9ee]",
    titleTextIdle: "text-[#1a0f08]",
    subTextIdle: "text-[#6b4f39]",
  },
  teal: {
    shell:
      "border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd] shadow-[0_10px_24px_-12px_rgba(43,29,20,0.22)]",
    headerIcon: "text-[#2a543d]",
    allActive:
      "border border-[#1d3a29] border-b-[3px] bg-gradient-to-b from-[#3d6e50] to-[#234833] text-[#fff9eb] shadow-sm",
    allIdle:
      "border border-[#cbb78c] border-b-[3px] bg-[#fdf9ee] text-[#2a543d] hover:border-[#2a543d] hover:bg-[#e8efe5]",
    tileIdle:
      "border-[#c9b282] border-b-[#9d773e] bg-gradient-to-b from-[#f6e8c3] via-[#ebd7a4] to-[#dec182] hover:border-[#2a543d] hover:border-b-[#1b3a29] hover:shadow-[0_10px_20px_-10px_rgba(42,84,61,0.3)]",
    tileActive:
      "border-[#1b3a29] border-b-[#12281c] bg-gradient-to-br from-[#3d6e50] via-[#2a543d] to-[#1d3e2b] text-[#fff9eb] shadow-[0_12px_22px_-10px_rgba(42,84,61,0.52)] ring-2 ring-[#b7d3bc]/70",
    numIdle: "bg-[#e6efe5] text-[#2a543d] border border-[#a8c0a8]",
    numActive: "bg-white/20 text-[#fff9eb] border border-white/30",
    countIdle: "bg-[#fdf9ee]/85 text-[#2a543d] border border-[#c9d6be]",
    countActive: "bg-black/20 text-[#e6efe5] border border-white/20",
    triggerBtn:
      "border-[#a88548] border-b-[#7d5d2d] bg-gradient-to-b from-[#f5e7c2] to-[#e4cb90] text-[#2b1d14] hover:border-[#2a543d]",
    popoverBorder: "border-[#b99b63] bg-[#fdf9ee]",
    titleTextIdle: "text-[#1a0f08]",
    subTextIdle: "text-[#6b4f39]",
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

