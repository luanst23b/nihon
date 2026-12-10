"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tilt3DCard } from "@/components/japanese/Interactive3D";
import type { Kanji } from "@/types";
import { PenTool } from "lucide-react";

export function KanjiCard({
  kanji,
  onSelect,
}: {
  kanji: Kanji;
  onSelect?: (kanji: Kanji) => void;
}) {
  return (
    <Tilt3DCard maxTilt={6}>
      <Card
        className="group h-full cursor-pointer border-[1.5px] border-b-[5px] border-[#cbb78c] border-b-[#9a783d] bg-gradient-to-b from-[#fdf9ee] via-[#f9f1dc] to-[#f1e4c2] transition hover:border-[#b33022] hover:border-b-[#7b1f15] hover:shadow-[0_14px_26px_-12px_rgba(43,29,20,0.28)]"
        onClick={() => onSelect?.(kanji)}
      >
        <CardContent className="p-5" style={{ transform: "translateZ(12px)" }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#cbb78c] bg-[#f4e8cd] text-4xl font-bold text-[#1a0f08] shadow-xs transition group-hover:scale-105 group-hover:border-[#b33022] group-hover:bg-[#fae8e3] group-hover:text-[#b33022]">
              {kanji.char}
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1">
                {kanji.lessons?.[0] && (
                  <Badge variant="secondary" className="text-[10px]">
                    Bài {String(kanji.lessons[0].order).padStart(2, "0")}
                  </Badge>
                )}
                <Badge className="border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]">
                  {kanji.level}
                </Badge>
              </div>
              <span className="text-xs font-medium text-[#6b4f39]">
                {kanji.strokeCount} nét
                {kanji.radical ? ` · Bộ ${kanji.radical.char}` : ""}
              </span>
            </div>
          </div>

          <div className="mt-3">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold tracking-wider text-[#b33022] uppercase">
              <span>Hán Việt: {kanji.sinoVi}</span>
              {kanji.radical && (
                <span className="rounded border border-[#decb9f] bg-[#f7ecd0] px-1.5 py-0.5 text-[10px] font-semibold normal-case text-[#7e541c]">
                  Bộ {kanji.radical.char} ({kanji.radical.sinoVi})
                </span>
              )}
            </div>
            <div className="mt-0.5 font-bold text-[#1a0f08]">
              {kanji.meaningVi}
            </div>
            {kanji.mnemonicVi && (
              <p className="mt-1.5 line-clamp-2 rounded-lg border border-[#decb9f]/80 bg-[#fbf4e1] px-2 py-1 text-[11px] leading-snug text-[#6b4f39]">
                {kanji.mnemonicVi}
              </p>
            )}
          </div>

          <div className="mt-3 space-y-1 text-xs text-[#6b4f39]">
            <div>
              <span className="font-semibold text-[#1a0f08]">On:</span>{" "}
              {kanji.onyomi || "—"}
            </div>
            <div>
              <span className="font-semibold text-[#1a0f08]">Kun:</span>{" "}
              {kanji.kunyomi || "—"}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#2a543d] opacity-85 group-hover:opacity-100">
            <PenTool className="h-3.5 w-3.5" />
            Xem nét viết & Khối 3D
          </div>
        </CardContent>
      </Card>
    </Tilt3DCard>
  );
}
