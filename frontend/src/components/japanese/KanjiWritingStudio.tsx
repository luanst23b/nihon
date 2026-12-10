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
          "rounded-3xl border-2 border-b-[5px] p-4 shadow-[0_22px_52px_-28px_rgba(24,58,41,0.22)] sm:p-7 lg:col-span-7",
          isVermilion
            ? "border-[#f0c7c1] border-b-[#d99d95] bg-gradient-to-br from-[#fffdfd] via-[#fff8f6] to-[#feebe8]"
            : "border-[#dfd8c8] border-b-[#c2b89f] bg-gradient-to-br from-[#ffffff] via-[#fbfaf7] to-[#f4efe2]",
        )}
      >
        <div
          className={cn(
            "flex flex-wrap items-start justify-between gap-3 border-b pb-4",
            isVermilion ? "border-[#f3d3ce]" : "border-[#e8e2d3]",
          )}
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge
                className={
                  isVermilion
                    ? "border-[#f5c2ba] bg-[#fee2e2] text-[#991b1b]"
                    : undefined
                }
                variant={isVermilion ? undefined : "primary"}
              >
                {active.level}
              </Badge>
              <Badge variant="secondary">{active.strokeCount} nét</Badge>
              {active.radical && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#e4d5b1] bg-[#f8f1e0] px-2 py-0.5 text-[11px] font-bold text-[#8a651d]">
                  Bộ {active.radical.char} · {active.radical.sinoVi}
                </span>
              )}
              {isWritten && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" /> Đã tập xong
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black tracking-tight text-[#18211a]">
                {active.char}
              </span>
              <div>
                <span
                  className={cn(
                    "text-sm font-extrabold tracking-wide uppercase",
                    isVermilion ? "text-[#b91c1c]" : "text-[#26563e]",
                  )}
                >
                  {active.sinoVi}
                </span>
                <span className="mx-1.5 text-[#c7bea9]">·</span>
                <span className="text-sm font-bold text-[#18211a]">
                  {active.meaningVi}
                </span>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "inline-flex rounded-xl border bg-white p-1 shadow-2xs",
              isVermilion ? "border-[#f1c4be]" : "border-[#e4dfd1]",
            )}
          >
            <button
              type="button"
              onClick={() => setPanelView("write")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                panelView === "write"
                  ? isVermilion
                    ? "bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white shadow-xs"
                    : "bg-[#26563e] text-white"
                  : "text-[#626b63] hover:text-[#1a231c]",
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
                    ? "bg-gradient-to-r from-[#dc2626] to-[#b91c1c] text-white shadow-xs"
                    : "bg-[#26563e] text-white"
                  : "text-[#626b63] hover:text-[#1a231c]",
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
                        ? "border-[#991b1b] border-b-[#7f1d1d] bg-gradient-to-br from-[#ef4444] to-[#b91c1c] text-white shadow-xs"
                        : "border-[#26563e] border-b-[#1a3e2c] bg-[#26563e] text-white shadow-xs"
                      : isVermilion
                        ? "border-[#f0c7c1] border-b-[#dba39a] bg-white text-[#1a231c]"
                        : "border-[#e4dfd1] border-b-[#cec6b4] bg-white text-[#1a231c]",
                  )}
                >
                  {k.char}
                  {isItemDone && (
                    <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-[8px] font-bold text-white shadow-2xs">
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
        <div className="flex items-center justify-between gap-1.5 rounded-2xl border border-[#e4dfd1] bg-white px-2.5 py-2 sm:gap-2 sm:px-3.5 sm:py-2.5">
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
          <span className="text-xs font-semibold whitespace-nowrap text-[#626b63]">
            Chữ <strong className="text-[#1a231c]">{activeIndex + 1}</strong> /{" "}
            {items.length}
          </span>
          <Button
            type="button"
            size="sm"
            onClick={goNext}
            disabled={items.length <= 1}
            className={cn(
              "rounded-xl border-b-[3px] px-2.5 whitespace-nowrap text-white active:translate-y-[1px] sm:px-3",
              isVermilion
                ? "border-[#7f1d1d] bg-gradient-to-b from-[#ef4444] to-[#b91c1c] hover:from-[#dc2626] hover:to-[#991b1b]"
                : "border-[#163826] bg-[#26563e] hover:bg-[#1d4430]",
            )}
          >
            Chữ tiếp theo
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Readings + Radical Hint + Example Words */}
        <div
          className={cn(
            "mt-4 space-y-3 rounded-2xl border bg-white/95 p-4",
            isVermilion ? "border-[#f0ceca]" : "border-[#e4dfd1]",
          )}
        >
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div>
              <span className="font-semibold text-[#626b63]">Âm On:</span>
              <div
                className={cn(
                  "mt-0.5 font-extrabold",
                  isVermilion ? "text-[#b91c1c]" : "text-[#26563e]",
                )}
              >
                {active.onyomi || "—"}
              </div>
            </div>
            <div>
              <span className="font-semibold text-[#626b63]">Âm Kun:</span>
              <div className="mt-0.5 font-bold text-[#9b7022]">
                {active.kunyomi || "—"}
              </div>
            </div>
            <div>
              <span className="font-semibold text-[#626b63]">Bộ thủ:</span>
              <div className="mt-0.5 font-bold text-[#1a231c]">
                {active.radical
                  ? `${active.radical.char} (${active.radical.meaningVi})`
                  : "—"}
              </div>
            </div>
          </div>

          {active.mnemonicVi && (
            <div className="rounded-xl border border-[#e7d8b5] bg-[#fbf7eb] px-3 py-2 text-xs leading-relaxed text-[#6b501a]">
              <span className="font-bold text-[#8a651d]">Mẹo nhớ Hán-Việt &amp; Bộ thủ: </span>
              {active.mnemonicVi}
            </div>
          )}

          {active.lessons && active.lessons.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#efede6] pt-2.5 text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#626b63]">
                <BookOpen className="h-3 w-3 text-[#26563e]" />
                Xuất hiện ở:
              </span>
              {active.lessons.slice(0, 6).map((l) => (
                <span
                  key={l.id}
                  className="rounded-md bg-[#eef4ec] px-2 py-0.5 font-semibold text-[#26563e]"
                >
                  Bài {String(l.order).padStart(2, "0")}
                </span>
              ))}
            </div>
          )}

          {active.vocabulary && active.vocabulary.length > 0 && (
            <div className="space-y-1.5 border-t border-[#efede6] pt-2.5">
              <div className="text-[11px] font-bold tracking-wider text-[#626b63] uppercase">
                Từ vựng minh họa
              </div>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {active.vocabulary.slice(0, 4).map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#ece6d8] bg-[#fbfaf7] px-2.5 py-1.5 text-xs"
                  >
                    <div className="min-w-0 truncate">
                      <span className="font-bold text-[#1a231c]">{v.word}</span>{" "}
                      <span className="text-[#626b63]">({v.reading})</span>
                      <div className="truncate text-[11px] text-[#626b63]">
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
      <div
        className={cn(
          "space-y-4 rounded-3xl border-2 border-b-[5px] bg-white p-5 shadow-sm lg:col-span-5",
          isVermilion
            ? "border-[#f0c7c1] border-b-[#d99d95] bg-gradient-to-b from-[#fffdfd] to-[#fff6f5]"
            : "border-[#dfd8c8] border-b-[#c2b89f]",
        )}
      >
        <div
          className={cn(
            "space-y-2 border-b pb-3.5",
            isVermilion ? "border-[#f4dad6]" : "border-[#efede6]",
          )}
        >
          {badgeLabel && (
            <div
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold",
                isVermilion
                  ? "bg-[#fee2e2] text-[#991b1b]"
                  : "bg-[#e9f0e7] text-[#26563e]",
              )}
            >
              <Sparkles className="h-3 w-3" />
              {badgeLabel}
            </div>
          )}
          <h3 className="text-base font-extrabold text-[#18211a]">{title}</h3>
          {subtitle && <p className="text-xs text-[#626b63]">{subtitle}</p>}

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-[#626b63]">Tiến độ tập viết</span>
              <span className={isVermilion ? "text-[#b91c1c]" : "text-[#26563e]"}>
                {doneInList}/{items.length} chữ ({progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#efeae0]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  isVermilion
                    ? "bg-gradient-to-r from-[#dc2626] to-[#f97316]"
                    : "bg-gradient-to-r from-[#26563e] to-[#4a966e]",
                )}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid max-h-[460px] grid-cols-4 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-5 lg:grid-cols-4">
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
                  "shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:-translate-y-0.5 hover:[transform:perspective(600px)_rotateX(5deg)] active:translate-y-[1px] active:border-b-[2px]",
                  isActive
                    ? isVermilion
                      ? "border-[#991b1b] border-b-[#7f1d1d] bg-gradient-to-br from-[#ef4444] to-[#b91c1c] text-white shadow-[0_12px_22px_-10px_rgba(185,28,28,0.55)] ring-2 ring-[#fecaca]/70"
                      : "border-[#26563e] border-b-[#1a3e2c] bg-[#e9f0e7] shadow-sm ring-1 ring-[#26563e]/25"
                    : isVermilion
                      ? "border-[#f0c7c1] border-b-[#dba39a] bg-gradient-to-b from-white to-[#fff5f4] hover:border-[#ef4444]"
                      : "border-[#e4dfd1] border-b-[#cec6b4] bg-[#fbfaf7] hover:border-[#8fb59c] hover:bg-white",
                )}
              >
                {isDone && (
                  <span
                    title="Đã tập viết xong"
                    className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white shadow-xs"
                  >
                    ✓
                  </span>
                )}
                <span
                  className={cn(
                    "text-2xl font-extrabold leading-none",
                    isActive
                      ? isVermilion
                        ? "text-white"
                        : "text-[#183a29]"
                      : "text-[#1a231c]",
                  )}
                >
                  {k.char}
                </span>
                <span
                  className={cn(
                    "mt-1.5 line-clamp-1 text-[10px] font-extrabold tracking-wide uppercase",
                    isActive
                      ? isVermilion
                        ? "text-[#fee2e2]"
                        : "text-[#26563e]"
                      : isVermilion
                        ? "text-[#b91c1c]"
                        : "text-[#26563e]",
                  )}
                >
                  {k.sinoVi}
                </span>
                <span
                  className={cn(
                    "text-[10px]",
                    isActive && isVermilion ? "text-white/80" : "text-[#7a827b]",
                  )}
                >
                  {k.strokeCount} nét
                </span>
              </button>
            );
          })}
        </div>

        {footerAction && (
          <div className="border-t border-[#efede6] pt-3">{footerAction}</div>
        )}
      </div>
    </div>
  );
}

