"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import {
  BookOpen,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PenTool,
  Sparkles,
} from "lucide-react";
import { KanjiStroke } from "@/components/japanese/KanjiStroke";

const KanjiCube3D = dynamic(
  () =>
    import("@/components/japanese/Interactive3D").then((m) => m.KanjiCube3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-[140px] w-[140px] animate-pulse rounded-2xl bg-[#f4f1ea]" />
    ),
  },
);
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Kanji } from "@/types";

const STORAGE_KEY = "haru-written-kanji-v1";

function loadWrittenChars(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function KanjiWritingStudio({
  items,
  title = "Bảng luyện viết Kanji",
  subtitle,
  badgeLabel,
  emptyText = "Chưa có chữ Kanji nào trong mục này.",
  footerAction,
  accent = "matcha",
}: {
  items: Kanji[];
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  emptyText?: string;
  footerAction?: ReactNode;
  accent?: "matcha" | "vermilion";
}) {
  const isVermilion = accent === "vermilion";
  const [selectedChar, setSelectedChar] = useState<string>("");
  const [panelView, setPanelView] = useState<"write" | "cube3d">("write");
  const [writtenList, setWrittenList] = useState<string[]>(loadWrittenChars);

  const writtenSet = new Set(writtenList);

  const activeIndex = (() => {
    if (items.length === 0) return -1;
    const found = items.findIndex((k) => k.char === selectedChar);
    return found >= 0 ? found : 0;
  })();

  const active = activeIndex >= 0 ? items[activeIndex] : null;
  const doneInList = items.filter((k) => writtenSet.has(k.char)).length;
  const progressPct =
    items.length > 0 ? Math.round((doneInList / items.length) * 100) : 0;

  const handleMarkWritten = (ch: string) => {
    if (!writtenSet.has(ch)) {
      void celebrateBambooSakura(
        doneInList + 1 >= items.length ? "grand" : "soft",
      );
    }
    setWrittenList((prev) => {
      if (prev.includes(ch)) return prev;
      const next = [...prev, ch];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  if (items.length === 0 || !active) {
    return (
      <div className="rounded-3xl border border-[#e4dfd1] bg-white p-10 text-center text-sm text-[#626b63]">
        {emptyText}
      </div>
    );
  }

  const strokes = Array.isArray(active.strokesSvg) ? active.strokesSvg : [];
  const isWritten = writtenSet.has(active.char);

  const goPrev = () => {
    const prevIdx = (activeIndex - 1 + items.length) % items.length;
    setSelectedChar(items[prevIdx].char);
  };

  const goNext = () => {
    const nextIdx = (activeIndex + 1) % items.length;
    setSelectedChar(items[nextIdx].char);
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      {/* Left: Active Calligraphy Writing Bench */}
      <div
        className={cn(
          "rounded-3xl border-2 border-b-[5px] border-[#b99b63] border-b-[#8c6534] bg-gradient-to-br from-[#fdf9ee] via-[#faf2dd] to-[#f2e4c2] p-4 shadow-[0_22px_48px_-28px_rgba(43,29,20,0.28)] sm:p-7 lg:col-span-7",
        )}
      >
        <div
          className={cn(
            "flex flex-wrap items-start justify-between gap-3 border-b pb-4",
            isVermilion ? "border-[#dec5ad]" : "border-[#d8c7a0]",
          )}
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge
                className={
                  isVermilion
                    ? "border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]"
                    : undefined
                }
                variant={isVermilion ? undefined : "primary"}
              >
                {active.level}
              </Badge>
              <Badge variant="secondary">{active.strokeCount} nét</Badge>
              {active.radical && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#d6be89] bg-[#f7ecd0] px-2 py-0.5 text-[11px] font-bold text-[#7e541c]">
                  Bộ {active.radical.char} · {active.radical.sinoVi}
                </span>
              )}
              {isWritten && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-2 py-0.5 text-[11px] font-bold text-[#234832]">
                  <CheckCircle2 className="h-3 w-3" /> Đã tập xong
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black tracking-tight text-[#1a0f08]">
                {active.char}
              </span>
              <div>
                <span
                  className={cn(
                    "text-sm font-extrabold tracking-wide uppercase",
                    isVermilion ? "text-[#b33022]" : "text-[#2a543d]",
                  )}
                >
                  {active.sinoVi}
                </span>
                <span className="mx-1.5 text-[#a88548]">·</span>
                <span className="text-sm font-bold text-[#2b1d14]">
                  {active.meaningVi}
                </span>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "inline-flex rounded-xl border bg-[#efe3c6] p-1 shadow-2xs",
              isVermilion ? "border-[#d2b494]" : "border-[#cbb78c]",
            )}
          >
            <button
              type="button"
              onClick={() => setPanelView("write")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                panelView === "write"
                  ? isVermilion
                    ? "bg-gradient-to-b from-[#cc4030] to-[#9e2519] text-[#fff9eb] shadow-xs"
                    : "bg-[#2a543d] text-[#fff9eb] shadow-xs"
                  : "text-[#6b4f39] hover:text-[#1a0f08]",
              )}
            >
              <PenTool className="h-3.5 w-3.5" />
              Bảng viết
            </button>
            <button
              type="button"
              onClick={() => setPanelView("cube3d")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                panelView === "cube3d"
                  ? isVermilion
                    ? "bg-gradient-to-b from-[#cc4030] to-[#9e2519] text-[#fff9eb] shadow-xs"
                    : "bg-[#2a543d] text-[#fff9eb] shadow-xs"
                  : "text-[#6b4f39] hover:text-[#1a0f08]",
              )}
            >
              <Box className="h-3.5 w-3.5" />
              Khối 3D
            </button>
          </div>
        </div>

        {/* Mobile Quick Kanji Selector Strip (effortless switching above canvas on phones) */}
        {items.length > 1 && (
          <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 lg:hidden">
            {items.map((k) => {
              const isSelected = k.char === active.char;
              const isItemDone = writtenSet.has(k.char);
              return (
                <button
                  key={`strip-${k.id || k.char}`}
                  type="button"
                  onClick={() => setSelectedChar(k.char)}
                  className={cn(
                    "relative flex h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-b-[3px] px-2.5 text-lg font-extrabold transition cursor-pointer",
                    isSelected
                      ? isVermilion
                        ? "border-[#7b1f15] border-b-[#59150d] bg-gradient-to-b from-[#cc4030] to-[#9e2519] text-[#fff9eb] shadow-xs"
                        : "border-[#1b3a29] border-b-[#12281c] bg-[#2a543d] text-[#fff9eb] shadow-xs"
                      : "border-[#cbb78c] border-b-[#9d7d47] bg-[#fdf9ee] text-[#1a0f08]",
                  )}
                >
                  {k.char}
                  {isItemDone && (
                    <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#2a543d] text-[8px] font-bold text-[#fff9eb] shadow-2xs">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Canvas or 3D Cube */}
        <div className="my-5 flex flex-col items-center">
          {panelView === "write" ? (
            <KanjiStroke
              char={active.char}
              strokes={strokes}
              defaultMode="practice"
              onComplete={handleMarkWritten}
            />
          ) : (
            <KanjiCube3D
              size={172}
              data={{
                char: active.char,
                reading: active.kunyomi || active.onyomi || active.sinoVi,
                sinoVi: active.sinoVi,
                meaningVi: active.meaningVi,
                onyomi: active.onyomi || undefined,
                kunyomi: active.kunyomi || undefined,
                strokeCount: active.strokeCount,
                exampleWord: active.vocabulary?.[0]?.word,
                exampleVi: active.vocabulary?.[0]?.meaningVi,
              }}
            />
          )}
        </div>

        {/* Navigation Between Characters */}
        <div className="flex items-center justify-between gap-1.5 rounded-2xl border border-[#cbb78c] bg-[#fdf9ee] px-2.5 py-2 sm:gap-2 sm:px-3.5 sm:py-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={goPrev}
            disabled={items.length <= 1}
            className="rounded-xl px-2.5 whitespace-nowrap sm:px-3"
          >
            <ChevronLeft className="h-4 w-4" />
            Chữ trước
          </Button>
          <span className="text-xs font-semibold whitespace-nowrap text-[#6b4f39]">
            Chữ <strong className="text-[#1a0f08]">{activeIndex + 1}</strong> /{" "}
            {items.length}
          </span>
          <Button
            type="button"
            variant={isVermilion ? "vermilion" : "default"}
            size="sm"
            onClick={goNext}
            disabled={items.length <= 1}
            className="rounded-xl px-2.5 whitespace-nowrap sm:px-3"
          >
            Chữ tiếp theo
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Readings + Radical Hint + Example Words */}
        <div className="mt-4 space-y-3 rounded-2xl border border-[#cbb78c] bg-[#fdf9ee]/95 p-4">
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div>
              <span className="font-semibold text-[#6b4f39]">Âm On:</span>
              <div
                className={cn(
                  "mt-0.5 font-extrabold",
                  isVermilion ? "text-[#b33022]" : "text-[#2a543d]",
                )}
              >
                {active.onyomi || "—"}
              </div>
            </div>
            <div>
              <span className="font-semibold text-[#6b4f39]">Âm Kun:</span>
              <div className="mt-0.5 font-bold text-[#7e541c]">
                {active.kunyomi || "—"}
              </div>
            </div>
            <div>
              <span className="font-semibold text-[#6b4f39]">Bộ thủ:</span>
              <div className="mt-0.5 font-bold text-[#1a0f08]">
                {active.radical
                  ? `${active.radical.char} (${active.radical.meaningVi})`
                  : "—"}
              </div>
            </div>
          </div>

          {active.mnemonicVi && (
            <div className="rounded-xl border border-[#decb9e] bg-[#f7ecd0] px-3 py-2 text-xs leading-relaxed text-[#5c3e12]">
              <span className="font-bold text-[#7e541c]">Mẹo nhớ Hán-Việt &amp; Bộ thủ: </span>
              {active.mnemonicVi}
            </div>
          )}

          {active.lessons && active.lessons.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#e4d5b1] pt-2.5 text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#6b4f39]">
                <BookOpen className="h-3 w-3 text-[#2a543d]" />
                Xuất hiện ở:
              </span>
              {active.lessons.slice(0, 6).map((l) => (
                <span
                  key={l.id}
                  className="rounded-md border border-[#a8c0a8] bg-[#e6efe5] px-2 py-0.5 font-semibold text-[#234832]"
                >
                  Bài {String(l.order).padStart(2, "0")}
                </span>
              ))}
            </div>
          )}

          {active.vocabulary && active.vocabulary.length > 0 && (
            <div className="space-y-1.5 border-t border-[#e4d5b1] pt-2.5">
              <div className="text-[11px] font-bold tracking-wider text-[#6b4f39] uppercase">
                Từ vựng minh họa
              </div>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {active.vocabulary.slice(0, 4).map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#d6c297] bg-[#f8f0db] px-2.5 py-1.5 text-xs"
                  >
                    <div className="min-w-0 truncate">
                      <span className="font-bold text-[#1a0f08]">{v.word}</span>{" "}
                      <span className="text-[#6b4f39]">({v.reading})</span>
                      <div className="truncate text-[11px] text-[#6b4f39]">
                        {v.meaningVi}
                      </div>
                    </div>
                    <SpeakButton text={v.reading || v.word} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Selectable 3D Kanji Character Queue */}
      <div className="space-y-4 rounded-3xl border-2 border-b-[5px] border-[#b99b63] border-b-[#8c6534] bg-gradient-to-br from-[#fdf9ee] via-[#faf2dd] to-[#f2e4c2] p-5 shadow-[0_14px_30px_-20px_rgba(43,29,20,0.22)] lg:col-span-5">
        <div className="space-y-2 border-b border-[#d8c7a0] pb-3.5">
          {badgeLabel && (
            <div
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold",
                isVermilion
                  ? "border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]"
                  : "border-[#a8c0a8] bg-[#e6efe5] text-[#234832]",
              )}
            >
              <Sparkles className="h-3 w-3" />
              {badgeLabel}
            </div>
          )}
          <h3 className="text-base font-extrabold text-[#1a0f08]">{title}</h3>
          {subtitle && <p className="text-xs text-[#6b4f39]">{subtitle}</p>}

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-[#6b4f39]">Tiến độ tập viết</span>
              <span className={isVermilion ? "text-[#b33022]" : "text-[#2a543d]"}>
                {doneInList}/{items.length} chữ ({progressPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#cbb78c] bg-[#efe3c6]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  isVermilion
                    ? "bg-gradient-to-r from-[#b33022] to-[#d97736]"
                    : "bg-gradient-to-r from-[#2a543d] to-[#568968]",
                )}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid max-h-[460px] grid-cols-4 gap-2.5 overflow-y-auto p-1 pr-1.5 sm:grid-cols-5 lg:grid-cols-4">
          {items.map((k) => {
            const isActive = k.char === active.char;
            const isDone = writtenSet.has(k.char);
            return (
              <button
                key={k.id || k.char}
                type="button"
                onClick={() => setSelectedChar(k.char)}
                className={cn(
                  "relative flex flex-col items-center justify-center rounded-2xl border border-b-[4px] px-2 py-2.5 text-center transition-all duration-150 cursor-pointer",
                  "shadow-[inset_0_1px_0_rgba(255,253,246,0.9)] hover:-translate-y-0.5 hover:[transform:perspective(600px)_rotateX(5deg)] active:translate-y-[1px] active:border-b-[2px]",
                  isActive
                    ? isVermilion
                      ? "border-[#7b1f15] border-b-[#59150d] bg-gradient-to-b from-[#cc4030] via-[#b33022] to-[#8f2116] text-[#fff9eb] shadow-[0_10px_20px_-10px_rgba(179,48,34,0.52)] ring-1 ring-[#f4cf88]/60"
                      : "border-[#1b3a29] border-b-[#12281c] bg-gradient-to-b from-[#3d6e50] via-[#2a543d] to-[#1e3e2c] text-[#fff9eb] shadow-sm ring-1 ring-[#a8c0a8]/60"
                    : "bamboo-slat border-[#c9b282] border-b-[#9d773e] hover:border-[#8c6534] hover:border-b-[#5d3d1b]",
                )}
              >
                {isDone && (
                  <span
                    title="Đã tập viết xong"
                    className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#fdf9ee]/50 bg-[#2a543d] text-[9px] font-bold text-[#fff9eb] shadow-xs"
                  >
                    ✓
                  </span>
                )}
                <span
                  className={cn(
                    "text-2xl font-extrabold leading-none",
                    isActive ? "text-[#fff9eb]" : "text-[#1a0f08]",
                  )}
                >
                  {k.char}
                </span>
                <span
                  className={cn(
                    "mt-1.5 line-clamp-1 text-[10px] font-extrabold tracking-wide uppercase",
                    isActive
                      ? "text-[#fce3d4]"
                      : isVermilion
                        ? "text-[#b33022]"
                        : "text-[#2a543d]",
                  )}
                >
                  {k.sinoVi}
                </span>
                <span
                  className={cn(
                    "text-[10px]",
                    isActive ? "text-[#fff9eb]/80" : "text-[#6b4f39]",
                  )}
                >
                  {k.strokeCount} nét
                </span>
              </button>
            );
          })}
        </div>

        {footerAction && (
          <div className="border-t border-[#d8c7a0] pt-3">{footerAction}</div>
        )}
      </div>
    </div>
  );
}

