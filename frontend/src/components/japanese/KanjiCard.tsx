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
        className="group h-full cursor-pointer transition hover:border-[#8fb59c] hover:shadow-md"
        onClick={() => onSelect?.(kanji)}
      >
        <CardContent className="p-5" style={{ transform: "translateZ(12px)" }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e6e4db] bg-[#f4efe2]/60 text-4xl font-bold text-[#2b5d44] shadow-xs transition group-hover:scale-105 group-hover:bg-[#e9f0e7]">
              {kanji.char}
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1">
                {kanji.lessons?.[0] && (
                  <Badge variant="secondary" className="text-[10px]">
                    Bài {String(kanji.lessons[0].order).padStart(2, "0")}
                  </Badge>
                )}
                <Badge variant="primary">{kanji.level}</Badge>
              </div>
              <span className="text-xs text-[#7a827b]">
                {kanji.strokeCount} nét
                {kanji.radical ? ` · Bộ ${kanji.radical.char}` : ""}
              </span>
            </div>
          </div>

          <div className="mt-3">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold tracking-wider text-[#2b5d44] uppercase">
              <span>Hán Việt: {kanji.sinoVi}</span>
              {kanji.radical && (
                <span className="rounded bg-[#f4efe2] px-1.5 py-0.5 text-[10px] font-semibold normal-case text-[#8a651d]">
                  Bộ {kanji.radical.char} ({kanji.radical.sinoVi})
                </span>
              )}
            </div>
            <div className="mt-0.5 font-semibold text-[#1c241e]">
              {kanji.meaningVi}
            </div>
            {kanji.mnemonicVi && (
              <p className="mt-1.5 line-clamp-2 rounded-lg bg-[#fbf8ee] px-2 py-1 text-[11px] leading-snug text-[#6c5522]">
                {kanji.mnemonicVi}
              </p>
            )}
          </div>

          <div className="mt-3 space-y-1 text-xs text-[#666e67]">
            <div>
              <span className="font-semibold text-[#1c241e]">On:</span>{" "}
              {kanji.onyomi || "—"}
            </div>
            <div>
              <span className="font-semibold text-[#1c241e]">Kun:</span>{" "}
              {kanji.kunyomi || "—"}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#2b5d44] opacity-80 group-hover:opacity-100">
            <PenTool className="h-3.5 w-3.5" />
            Xem nét viết & Khối 3D
          </div>
        </CardContent>
      </Card>
    </Tilt3DCard>
  );
}
