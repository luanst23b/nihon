"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCw,
  Shuffle,
} from "lucide-react";
import { Tilt3DCard } from "@/components/japanese/Interactive3D";
import { PitchAccentBadge } from "@/components/japanese/PitchAccentBadge";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { celebrateBambooSakura } from "@/lib/celebrate-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Vocabulary } from "@/types";

export function VocabFlashcards({ items }: { items: Vocabulary[] }) {
  const [cards, setCards] = useState<Vocabulary[]>(items);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showReading, setShowReading] = useState(true);
  const [rememberedIds, setRememberedIds] = useState<Set<string>>(new Set());

  // Sync if filtered list changes
  const activeList = cards.length > 0 && cards[0]?.id === items[0]?.id ? cards : items;
  const safeIndex = Math.min(index, Math.max(0, activeList.length - 1));
  const current = activeList[safeIndex];

  const nextCard = useCallback(() => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % Math.max(1, activeList.length));
  }, [activeList.length]);

  const prevCard = useCallback(() => {
    setFlipped(false);
    setIndex(
      (prev) =>
        (prev - 1 + Math.max(1, activeList.length)) %
        Math.max(1, activeList.length),
    );
  }, [activeList.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((p) => !p);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextCard();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevCard();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextCard, prevCard]);

  if (!current) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-[#666e67]">
          Chưa có từ vựng nào trong bộ lọc hiện tại để tạo Flashcard.
        </CardContent>
      </Card>
    );
  }

  const handleShuffle = () => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCards(copy);
    setIndex(0);
    setFlipped(false);
  };

  const markRemembered = () => {
    const alreadyHad = rememberedIds.has(current.id);
    const nextSize = alreadyHad ? rememberedIds.size : rememberedIds.size + 1;
    setRememberedIds((prev) => {
      const next = new Set(prev);
      next.add(current.id);
      return next;
    });
    if (!alreadyHad && nextSize > 0 && nextSize % 5 === 0) {
      void celebrateBambooSakura("soft");
    }
    nextCard();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <Badge variant="primary">
            Thẻ {safeIndex + 1} / {activeList.length}
          </Badge>
          <Badge variant="warning">
            Đã thuộc: {rememberedIds.size} từ
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowReading((p) => !p)}
          >
            {showReading ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            {showReading ? "Ẩn phiên âm" : "Hiện phiên âm"}
          </Button>
          <Button size="sm" variant="outline" onClick={handleShuffle}>
            <Shuffle className="h-3.5 w-3.5" />
            Xáo trộn
          </Button>
        </div>
      </div>

      <Tilt3DCard maxTilt={5} scale={1.01}>
        <div style={{ perspective: "1350px" }} className="rounded-2xl">
          <div
            onClick={() => setFlipped((p) => !p)}
            className="relative min-h-[270px] w-full cursor-pointer transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[300px]"
            style={{
              transformStyle: "preserve-3d",
              transform: flipped
                ? "rotateY(180deg) scale(1.006)"
                : "rotateY(0deg) scale(1)",
            }}
          >
            {/* Mặt trước 3D */}
            <Card
              className="absolute inset-0 min-h-[270px] border-2 border-[#c9b282] border-b-[5px] border-b-[#9d773e] bg-gradient-to-br from-[#fffdf7] via-[#fdf9ee] to-[#f4ead1] shadow-[0_18px_36px_-18px_rgba(43,29,20,0.28)] transition hover:border-[#2a543d] sm:min-h-[300px]"
              style={{ backfaceVisibility: "hidden" }}
            >
            <CardContent className="flex min-h-[270px] flex-col items-center justify-between p-5 text-center sm:min-h-[300px] sm:p-7">
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{current.level}</Badge>
                  {current.lesson?.order && (
                    <span className="text-xs font-semibold text-[#666e67]">
                      Bài {String(current.lesson.order).padStart(2, "0")}
                    </span>
                  )}
                </div>
                <div onClick={(e) => e.stopPropagation()}>
                  <SpeakButton
                    text={current.reading || current.word}
                    size="md"
                  />
                </div>
              </div>

              <div className="my-auto space-y-2.5">
                <div className="text-4xl font-bold break-words text-[#1c241e] sm:text-6xl">
                  {current.word}
                </div>
                {showReading && (
                  <div className="text-lg font-medium text-[#2b5d44]">
                    {current.reading}
                    {current.romaji ? ` · ${current.romaji}` : ""}
                  </div>
                )}
                <div className="flex justify-center">
                  <PitchAccentBadge
                    reading={current.reading}
                    pitchPattern={current.pitchPattern}
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#7a827b]">
                <RotateCw className="h-3.5 w-3.5" />
                Nhấn để lật 3D sang mặt nghĩa
              </div>
            </CardContent>
          </Card>

          {/* Mặt sau 3D */}
          <Card
            className="min-h-[270px] border-2 border-[#2b5d44] bg-gradient-to-br from-[#ffffff] to-[#f4f8f3] shadow-md sm:min-h-[300px]"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <CardContent className="flex min-h-[270px] flex-col items-center justify-between p-5 text-center sm:min-h-[300px] sm:p-7">
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{current.level}</Badge>
                  <Badge variant="warning">Mặt giải nghĩa 3D</Badge>
                </div>
                <div onClick={(e) => e.stopPropagation()}>
                  <SpeakButton
                    text={current.reading || current.word}
                    size="md"
                  />
                </div>
              </div>

              <div className="my-auto space-y-2.5">
                <div className="text-2xl font-bold text-[#1c241e]">
                  {current.word}{" "}
                  <span className="text-base font-normal text-[#2b5d44]">
                    ({current.reading})
                  </span>
                </div>
                {current.sinoVi && (
                  <div className="text-xs font-bold tracking-wider text-[#9b7022] uppercase">
                    Hán-Việt: {current.sinoVi}
                  </div>
                )}
                <div className="text-2xl font-bold text-[#2b5d44]">
                  {current.meaningVi}
                </div>
                {current.exampleJp && (
                  <div className="mt-2 rounded-xl bg-[#f4efe2]/70 p-3 text-xs">
                    <div className="font-semibold text-[#1c241e]">
                      {current.exampleJp}
                    </div>
                    {current.exampleVi && (
                      <div className="mt-0.5 text-[#666e67]">
                        {current.exampleVi}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#7a827b]">
                <RotateCw className="h-3.5 w-3.5" />
                Nhấn thẻ hoặc phím Space để lật 3D về mặt chữ Nhật
              </div>
            </CardContent>
          </Card>
          </div>
        </div>
      </Tilt3DCard>

      <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:justify-between sm:gap-3">
        <Button variant="outline" onClick={prevCard} className="h-10.5 sm:h-10">
          <ChevronLeft className="h-4 w-4" />
          Thẻ trước
        </Button>

        <Button
          onClick={markRemembered}
          className="order-first col-span-2 h-11 sm:order-none sm:col-span-1 sm:h-10"
        >
          <Check className="h-4 w-4" />
          Đã thuộc từ này
        </Button>

        <Button variant="outline" onClick={nextCard} className="h-10.5 sm:h-10">
          Thẻ sau
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

