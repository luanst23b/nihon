"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api-client";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Grammar, Kanji, Vocabulary } from "@/types";

interface SearchResults {
  vocabulary: Vocabulary[];
  kanji: Kanji[];
  grammar: Grammar[];
  lessons: { id: string; slug: string; title: string; summary: string | null }[];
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
      <div className="rounded-3xl border border-[#e4dfd1] bg-gradient-to-br from-[#ffffff] via-[#fbfaf7] to-[#f4efe2] p-6 shadow-[0_18px_40px_-24px_rgba(24,58,41,0.18)] sm:p-8">
        <div className="flex flex-col gap-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#26563e]/15 bg-[#e9f0e7] px-3 py-1 text-[11px] font-bold tracking-wide text-[#26563e]">
              <span>辞書</span>
              <span>·</span>
              <span>TỪ ĐIỂN SONG NGỮ NHẬT – VIỆT</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#1a231c] sm:text-3xl">
              Tra cứu tiếng Nhật tức thì
            </h1>
            <p className="mt-1 text-sm text-[#626b63]">
              Tìm theo Kanji, Kana, Romaji (vd: <code className="rounded bg-[#f4efe2] px-1.5 py-0.5 text-xs text-[#26563e]">taberu</code>) hoặc nghĩa tiếng Việt.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4dfd1] bg-white p-3.5 shadow-sm sm:p-4">
            <JapaneseInput
              value={q}
              onChange={setQ}
              placeholder="Nhập từ khóa tìm kiếm (vd: taberu, 学校, nước, です)..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-[#626b63]">Gợi ý nhanh:</span>
            {["食べる", "経験", "挑戦", "ざるを得ない", "極まりない"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setQ(sample)}
                className="rounded-full border border-[#e4dfd1] bg-white px-3 py-1.5 font-medium text-[#1a231c] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#26563e]/50 hover:bg-[#e9f0e7]/60 hover:text-[#26563e]"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>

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
                      <div className="text-sm text-[#586059]">
                        {v.meaningVi}
                      </div>
                    </div>
                    <SpeakButton text={v.reading || v.word} />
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
                    href={`/grammar?level=${g.level}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e4dfd1] bg-[#fbfaf7] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26563e]/50 hover:bg-white hover:shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge variant="primary">{g.level}</Badge>
                        <span className="truncate font-bold text-[#1a231c] group-hover:text-[#26563e]">
                          {g.pattern}
                        </span>
                      </div>
                      <div className="mt-1 line-clamp-1 text-xs text-[#626b63]">
                        {g.meaningVi}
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
                      <div className="truncate font-semibold text-[#1a231c] group-hover:text-[#26563e]">
                        {l.title}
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
