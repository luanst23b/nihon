"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api-client";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock } from "lucide-react";
import type { Grammar, Kanji, Vocabulary } from "@/types";

interface SearchResults {
  vocabulary: (Vocabulary & { locked?: boolean })[];
  kanji: Kanji[];
  grammar: (Grammar & { locked?: boolean })[];
  lessons: {
    id: string;
    slug: string;
    title: string;
    summary: string | null;
    locked?: boolean;
  }[];
}

function SearchInner({ initialQ }: { initialQ: string }) {
  const [q, setQ] = useState(initialQ);

  const { data, isFetching } = useQuery({
    queryKey: ["search", q],
    queryFn: () =>
      apiGet<SearchResults>(`/search?q=${encodeURIComponent(q.trim())}`),
    enabled: q.trim().length > 0,
  });

  const results = data?.data;

  return (
    <div className="space-y-7">
      <ScholarHeroScroll
        sealKanji="探"
        eyebrow="辞書 · TỪ ĐIỂN SONG NGỮ NHẬT – VIỆT"
        title="Tra cứu tiếng Nhật tức thì"
        description={
          <>
            Tìm theo Kanji, Kana, Romaji (vd:{" "}
            <code className="rounded border border-[#cbb78c] bg-[#f4ebd3] px-1.5 py-0.5 text-xs font-bold text-[#2a543d]">
              taberu
            </code>
            ) hoặc nghĩa tiếng Việt.
          </>
        }
      >
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#cbb78c] bg-[#fffdf7] p-3 shadow-xs sm:p-4">
            <JapaneseInput
              value={q}
              onChange={setQ}
              placeholder="Nhập từ khóa tìm kiếm (vd: taberu, 学校, nước, です)..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#6b4f39]">Gợi ý nhanh:</span>
            {["食べる", "経験", "挑戦", "ざるを得ない", "極まりない"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setQ(sample)}
                className="bamboo-slat rounded-full px-3 py-1 font-bold text-[#2b1d14] transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </ScholarHeroScroll>

      {isFetching && (
        <p className="text-sm text-[#666e67]">Đang tìm kiếm...</p>
      )}

      {results && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Từ vựng ({results.vocabulary.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {results.vocabulary.length === 0 ? (
                <p className="text-xs text-[#666e67]">Không có kết quả.</p>
              ) : (
                results.vocabulary.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between rounded-xl border border-[#e6e4db] bg-[#fbfaf7] px-4 py-3"
                  >
                    <div>
                      <span className="text-base font-bold text-[#1c241e]">
                        {v.word}
                      </span>{" "}
                      <span className="text-sm text-[#2b5d44]">
                        ({v.reading})
                      </span>{" "}
                      {v.sinoVi && (
                        <Badge variant="primary" className="ml-1">
                          {v.sinoVi}
                        </Badge>
                      )}
                      {v.locked && (
                        <Badge variant="warning" className="ml-1 gap-0.5 text-[10px]">
                          <Lock className="h-2.5 w-2.5" /> PRO
                        </Badge>
                      )}
                      <div className="text-sm text-[#586059]">
                        {v.meaningVi}
                      </div>
                    </div>
                    {v.locked ? (
                      <Link
                        href="/pricing"
                        className="shrink-0 rounded-lg border border-[#d1b479] bg-[#f6ebd0] px-2.5 py-1 text-[11px] font-extrabold text-[#7e541c] hover:bg-[#efe0bb]"
                      >
                        Mở Pro
                      </Link>
                    ) : (
                      <SpeakButton text={v.reading || v.word} />
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {results.kanji.length > 0 && (
            <Card className="rounded-2xl border-[#e4dfd1] bg-[#ffffff]/95 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-bold text-[#1a231c]">
                  <span className="rounded-md bg-[#f4efe2] px-2 py-0.5 text-xs font-bold text-[#b58939]">
                    漢字
                  </span>
                  Kanji ({results.kanji.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {results.kanji.map((k) => (
                  <Link
                    key={k.id}
                    href={`/kanji?mode=browse&level=${k.level}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#e4dfd1] bg-[#fbfaf7] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26563e]/45 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-[#d6e2d3] bg-gradient-to-br from-[#e9f0e7] to-[#f4efe2] text-2xl font-bold text-[#26563e]">
                      {k.char}
                    </div>
                    <div className="min-w-0 text-sm">
                      <div className="truncate font-bold text-[#1a231c]">
                        {k.sinoVi} — {k.meaningVi}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-[#626b63]">
                        {k.level} · On: {k.onyomi || "—"} | Kun: {k.kunyomi || "—"}
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}

          {results.grammar && results.grammar.length > 0 && (
            <Card className="rounded-2xl border-[#e4dfd1] bg-[#ffffff]/95 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-bold text-[#1a231c]">
                  <span className="rounded-md bg-[#e9f0e7] px-2 py-0.5 text-xs font-bold text-[#26563e]">
                    文法
                  </span>
                  Ngữ pháp ({results.grammar.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2.5 sm:grid-cols-2">
                {results.grammar.map((g) => (
                  <Link
                    key={g.id}
                    href={g.locked ? "/pricing" : `/grammar?level=${g.level}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e4dfd1] bg-[#fbfaf7] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26563e]/50 hover:bg-white hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge variant="primary">{g.level}</Badge>
                        {g.locked && (
                          <Badge variant="warning" className="gap-0.5 text-[10px]">
                            <Lock className="h-2.5 w-2.5" /> PRO
                          </Badge>
                        )}
                        <span className="truncate font-bold text-[#1a231c] group-hover:text-[#26563e]">
                          {g.pattern}
                        </span>
                      </div>
                      <div className="mt-1 line-clamp-1 text-xs text-[#626b63]">
                        {g.locked ? "Giải thích chi tiết dành cho Haru Pro" : g.meaningVi}
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#26563e] transition-transform duration-150 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}

          {results.lessons.length > 0 && (
            <Card className="rounded-2xl border-[#e4dfd1] bg-[#ffffff]/95 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base font-bold text-[#1a231c]">
                  <span className="rounded-md bg-[#e9f0e7] px-2 py-0.5 text-xs font-bold text-[#26563e]">
                    課
                  </span>
                  Bài học liên quan ({results.lessons.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2.5 sm:grid-cols-2">
                {results.lessons.map((l) => (
                  <Link
                    key={l.id}
                    href={`/lessons/${l.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e4dfd1] bg-[#fbfaf7] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26563e]/50 hover:bg-white hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-semibold text-[#1a231c] group-hover:text-[#26563e]">
                          {l.title}
                        </span>
                        {l.locked && (
                          <Badge variant="warning" className="shrink-0 gap-0.5 text-[10px]">
                            <Lock className="h-2.5 w-2.5" /> PRO
                          </Badge>
                        )}
                      </div>
                      {l.summary && (
                        <div className="mt-0.5 line-clamp-1 text-xs text-[#626b63]">
                          {l.summary}
                        </div>
                      )}
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#26563e] transition-transform duration-150 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const urlQ = searchParams.get("q") || "";
  return <SearchInner key={urlQ} initialQ={urlQ} />;
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-[#666e67]">Đang tải tìm kiếm...</div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
