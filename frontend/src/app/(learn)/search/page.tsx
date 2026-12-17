"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  BookMarked,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  Loader2,
  Search as SearchIcon,
  Sparkles,
  Split,
  Trash2,
  X,
} from "lucide-react";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Card, CardContent } from "@/components/ui/card";
import { apiGet } from "@/lib/api-client";
import type { Grammar, Kanji, Vocabulary } from "@/types";

type FilterType = "all" | "vocab" | "grammar" | "kanji";

type SearchLessonRef = {
  id: string;
  slug: string;
  title: string;
  order: number;
};

type SearchLessonItem = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  order: number;
  locked?: boolean;
};

type SearchPayload = {
  vocabulary: (Vocabulary & {
    locked?: boolean;
    lesson?: SearchLessonRef | null;
  })[];
  kanji: Kanji[];
  grammar: (Grammar & {
    locked?: boolean;
    lesson?: SearchLessonRef | null;
  })[];
  lessons: SearchLessonItem[];
  analysis?: {
    cleanedQuery: string;
    detectedFormLabelVi: string | null;
    rootGuesses: string[];
  } | null;
};

type UniversalDictionaryEntry = {
  query: string;
  found: boolean;
  source: "ai-gemini" | "rule-curated" | "morphological-analyzer";
  kind: "VOCAB" | "GRAMMAR" | "KANJI" | "PHRASE";
  headword: string;
  reading: string;
  romaji: string;
  sinoVi: string;
  jlptLevel: string;
  posOrCategory: string;
  meaningVi: string;
  structure: string;
  inflectionNote: string;
  explanationVi: string;
  conjugationSeed: string;
  examples: { jp: string; reading: string; vi: string }[];
};

type SearchHistoryItem = {
  query: string;
  type: FilterType;
  label?: string;
  kind?: string;
  timestamp: number;
};

const HISTORY_EVENT = "haru-search-history-updated";
const EMPTY_HISTORY: SearchHistoryItem[] = [];
let cachedRawSnapshot: { key: string; raw: string | null; parsed: SearchHistoryItem[] } = {
  key: "",
  raw: null,
  parsed: EMPTY_HISTORY,
};

function readHistoryForKey(storageKey: string): SearchHistoryItem[] {
  if (typeof window === "undefined") return EMPTY_HISTORY;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (
      cachedRawSnapshot.key === storageKey &&
      cachedRawSnapshot.raw === raw
    ) {
      return cachedRawSnapshot.parsed;
    }
    if (!raw) {
      cachedRawSnapshot = { key: storageKey, raw: null, parsed: EMPTY_HISTORY };
      return EMPTY_HISTORY;
    }
    const parsed = JSON.parse(raw) as unknown;
    const clean = Array.isArray(parsed)
      ? parsed.filter(
          (item): item is SearchHistoryItem =>
            Boolean(item) &&
            typeof item === "object" &&
            typeof (item as SearchHistoryItem).query === "string",
        )
      : EMPTY_HISTORY;
    cachedRawSnapshot = { key: storageKey, raw, parsed: clean };
    return clean;
  } catch {
    return EMPTY_HISTORY;
  }
}

function writeHistoryForKey(storageKey: string, items: SearchHistoryItem[]) {
  if (typeof window === "undefined") return;
  try {
    const sliced = items.slice(0, 30);
    window.localStorage.setItem(storageKey, JSON.stringify(sliced));
    window.dispatchEvent(new Event(HISTORY_EVENT));
  } catch {
    // Bỏ qua nếu private storage bị chặn
  }
}

function subscribeHistory(onChange: () => void) {
  if (typeof window === "undefined") return () => undefined;
  const handler = () => onChange();
  window.addEventListener(HISTORY_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(HISTORY_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function normalizeFilterType(raw: string | null): FilterType {
  if (raw === "vocab" || raw === "vocabulary") return "vocab";
  if (raw === "grammar") return "grammar";
  if (raw === "kanji") return "kanji";
  return "all";
}

function looksConjugatable(word: string, reading?: string | null): boolean {
  const w = word.trim();
  if (!w) return false;
  if (w.endsWith("する") || w.endsWith("ます") || w.endsWith("いる") || w.endsWith("える")) {
    return true;
  }
  const godanOrAdjEnds = ["う", "く", "ぐ", "す", "つ", "ぬ", "ぶ", "む", "る", "い"];
  return godanOrAdjEnds.some((end) => w.endsWith(end) || (reading ?? "").endsWith(end));
}

function SearchUrlSync({
  onUrlChange,
}: {
  onUrlChange: (q: string, type: FilterType) => (() => void) | void;
}) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const urlQ = searchParams.get("q") || "";
    const urlType = normalizeFilterType(searchParams.get("type"));
    const urlWord = searchParams.get("word") || "";
    return onUrlChange(urlQ || urlWord, urlType);
  }, [searchParams, onUrlChange]);
  return null;
}

function SearchContent() {
  const router = useRouter();
  const { data: session } = useSession();

  const [inputValue, setInputValue] = useState("");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [debounced, setDebounced] = useState("");
  const [expandedGrammarId, setExpandedGrammarId] = useState<string | null>(null);
  const [manualUniversalRequested, setManualUniversalRequested] = useState(false);
  const lastSubmittedKeyRef = useRef<string | null>(null);
  const lastSyncedUrlKeyRef = useRef<string | null>(null);

  const accountKey = useMemo(() => {
    const id = session?.user?.id || session?.user?.email;
    return id ? String(id).toLowerCase() : "guest";
  }, [session?.user?.email, session?.user?.id]);

  const storageKey = `haru_search_history_v1:${accountKey}`;

  const history = useSyncExternalStore(
    subscribeHistory,
    () => readHistoryForKey(storageKey),
    () => EMPTY_HISTORY,
  );

  const handleUrlSync = useCallback((urlQ: string, urlType: FilterType) => {
    const urlKey = `${urlQ.trim()}::${urlType}`;
    if (
      lastSubmittedKeyRef.current === urlKey ||
      lastSyncedUrlKeyRef.current === urlKey
    ) {
      return;
    }
    const isInitialEmptyMount =
      lastSyncedUrlKeyRef.current === null &&
      urlQ.trim() === "" &&
      urlType === "all";
    lastSyncedUrlKeyRef.current = urlKey;
    if (isInitialEmptyMount) {
      return;
    }
    const timer = setTimeout(() => {
      setInputValue(urlQ);
      setDebounced(urlQ.trim());
      setFilterType(urlType);
      setManualUniversalRequested(false);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Debounce nhập từ khóa
  useEffect(() => {
    const trimmed = inputValue.trim();
    const t = setTimeout(() => {
      setDebounced(trimmed);
      setManualUniversalRequested(false);
    }, 320);
    return () => clearTimeout(t);
  }, [inputValue]);

  const recordHistoryItem = useCallback(
    (queryText: string, type: FilterType, label?: string, kind?: string) => {
      const clean = queryText.trim();
      if (!clean) return;
      const existing = readHistoryForKey(storageKey);
      const next: SearchHistoryItem[] = [
        {
          query: clean,
          type,
          label,
          kind,
          timestamp: Date.now(),
        },
        ...existing.filter(
          (it) => it.query.toLowerCase() !== clean.toLowerCase(),
        ),
      ];
      writeHistoryForKey(storageKey, next);
    },
    [storageKey],
  );

  const removeHistoryItem = (queryText: string) => {
    const existing = readHistoryForKey(storageKey);
    writeHistoryForKey(
      storageKey,
      existing.filter((it) => it.query.toLowerCase() !== queryText.toLowerCase()),
    );
  };

  const clearHistory = () => {
    writeHistoryForKey(storageKey, []);
  };

  const { data: dbRes, isFetching: dbFetching } = useQuery({
    queryKey: [
      "unified-search",
      debounced,
      filterType,
      session?.accessToken ? "auth" : "guest",
    ],
    queryFn: () =>
      apiGet<SearchPayload>(
        `/search?q=${encodeURIComponent(debounced)}&type=${filterType}`,
        session?.accessToken,
      ),
    enabled: debounced.length >= 1,
    staleTime: 60_000,
  });

  const payload = dbRes?.data;
  const vocabList = useMemo(() => payload?.vocabulary ?? [], [payload]);
  const grammarList = useMemo(() => payload?.grammar ?? [], [payload]);
  const kanjiList = useMemo(() => payload?.kanji ?? [], [payload]);
  const lessonList = useMemo(() => payload?.lessons ?? [], [payload]);
  const totalDbHits = vocabList.length + grammarList.length + kanjiList.length;

  // Tự động kích hoạt Từ điển Toàn năng khi:
  // 1) Kho nội bộ trả 0 kết quả cho truy vấn, hoặc
  // 2) Phát hiện dạng chia thể, hoặc
  // 3) User chủ động bấm nút mở rộng AI
  const shouldFetchUniversal =
    debounced.length >= 1 &&
    !dbFetching &&
    (totalDbHits === 0 ||
      Boolean(payload?.analysis?.detectedFormLabelVi) ||
      manualUniversalRequested);

  const { data: universalRes, isFetching: universalFetching } = useQuery({
    queryKey: ["universal-search", debounced, filterType],
    queryFn: () =>
      apiGet<UniversalDictionaryEntry>(
        `/search/universal?q=${encodeURIComponent(debounced)}&type=${filterType}`,
      ),
    enabled: shouldFetchUniversal,
    staleTime: 1000 * 60 * 30,
  });

  const universal = universalRes?.data;

  // Tự lưu lịch sử sau khi tìm kiếm xong (>= 850ms ổn định & có dữ liệu)
  useEffect(() => {
    if (!debounced || dbFetching) return;
    const timer = setTimeout(() => {
      const topLabel =
        grammarList[0]?.meaningVi ||
        vocabList[0]?.meaningVi ||
        kanjiList[0]?.meaningVi ||
        universal?.meaningVi;
      const topKind =
        grammarList.length > 0 && vocabList.length === 0
          ? "Ngữ pháp"
          : vocabList.length > 0
            ? "Từ vựng"
            : universal?.kind === "GRAMMAR"
              ? "Ngữ pháp"
              : "Tra cứu";
      recordHistoryItem(debounced, filterType, topLabel, topKind);
    }, 650);
    return () => clearTimeout(timer);
  }, [
    debounced,
    dbFetching,
    filterType,
    grammarList,
    kanjiList,
    recordHistoryItem,
    universal?.kind,
    universal?.meaningVi,
    vocabList,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputValue.trim();
    if (!clean) return;
    lastSubmittedKeyRef.current = `${clean}::${filterType}`;
    setDebounced(clean);
    recordHistoryItem(clean, filterType);
    router.replace(
      `/search?q=${encodeURIComponent(clean)}&type=${filterType}`,
      { scroll: false },
    );
  };

  const applyQuickQuery = (nextQ: string, nextType: FilterType = filterType) => {
    const clean = nextQ.trim();
    lastSubmittedKeyRef.current = `${clean}::${nextType}`;
    setInputValue(nextQ);
    setFilterType(nextType);
    setDebounced(clean);
    setManualUniversalRequested(false);
    router.replace(
      `/search?q=${encodeURIComponent(clean)}&type=${nextType}`,
      { scroll: false },
    );
  };

  const hasActiveQuery = debounced.length >= 1;
  const isPureInitialEmpty = !hasActiveQuery && history.length === 0;

  return (
    <div
      className={
        isPureInitialEmpty
          ? "mx-auto flex min-h-[66vh] max-w-3xl flex-col items-center justify-center px-2 py-8"
          : "mx-auto max-w-4xl space-y-6 pb-8"
      }
    >
      <Suspense fallback={null}>
        <SearchUrlSync onUrlChange={handleUrlSync} />
      </Suspense>
      {/* Thanh tra cứu trung tâm */}
      <section className="w-full space-y-4">
        <div className={isPureInitialEmpty ? "text-center space-y-2" : "space-y-1.5"}>
          <div
            className={
              isPureInitialEmpty
                ? "mx-auto inline-flex items-center gap-2 rounded-full border border-[#e5dac5] bg-[#faf5ea] px-3 py-1 text-xs font-extrabold text-[#1e6b52]"
                : "inline-flex items-center gap-2 rounded-full border border-[#e5dac5] bg-[#faf5ea] px-3 py-1 text-xs font-extrabold text-[#1e6b52]"
            }
          >
            <SearchIcon className="h-3.5 w-3.5 text-[#c9372c]" />
            TỪ ĐIỂN NHẬT – VIỆT TOÀN NĂNG
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#1b2228] sm:text-3xl">
            Tra cứu Từ vựng &amp; Ngữ pháp
          </h1>
          <p className="text-sm text-[#5c636a]">
            Gõ tiếng Nhật, dạng đã chia thể (VD: <span className="font-semibold text-[#1b2228]">食べて</span>,{" "}
            <span className="font-semibold text-[#1b2228]">高かった</span>), Romaji hoặc tiếng Việt — mọi từ vựng &amp; mẫu ngữ pháp đều tra được.
          </p>
        </div>

        <Card className="border-[#e5dac5] bg-white/95 shadow-sm">
          <CardContent className="space-y-3 p-4 sm:p-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <JapaneseInput
                  value={inputValue}
                  onChange={setInputValue}
                  placeholder="Nhập từ vựng, câu đã chia thể, Kanji, Romaji hoặc mẫu ngữ pháp..."
                />
              </div>
              <div className="flex items-center gap-2">
                {inputValue && (
                  <button
                    type="button"
                    onClick={() => {
                      setInputValue("");
                      setDebounced("");
                      router.replace("/search", { scroll: false });
                    }}
                    aria-label="Xóa từ khóa"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e5dac5] bg-[#faf5ea] text-[#5c636a] transition hover:border-[#c9372c] hover:text-[#c9372c]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1e6b52] px-5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#175742] sm:flex-none"
                >
                  <SearchIcon className="h-4 w-4" /> Tra cứu
                </button>
              </div>
            </form>

            {/* Bộ lọc phạm vi */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "Tất cả" },
                  { id: "vocab", label: "Từ vựng" },
                  { id: "grammar", label: "Ngữ pháp" },
                  { id: "kanji", label: "Kanji" },
                ] as { id: FilterType; label: string }[]
              ).map((tab) => {
                const active = filterType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterType(tab.id)}
                    className={
                      active
                        ? "min-h-9 rounded-full border border-[#1e6b52] bg-[#1e6b52] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-2xs cursor-pointer"
                        : "min-h-9 rounded-full border border-[#e5dac5] bg-[#faf5ea] px-3.5 py-1.5 text-xs font-bold text-[#5c636a] transition hover:border-[#cfa96b] hover:text-[#1b2228] cursor-pointer"
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* TRẠNG THÁI CHƯA NHẬP TỪ KHÓA NHƯNG ĐÃ CÓ LỊCH SỬ */}
      {!hasActiveQuery && history.length > 0 && (
        <section className="space-y-3" data-testid="search-history-section">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#1b2228]">
              <Clock className="h-4 w-4 text-[#1e6b52]" />
              Lịch sử tra cứu của bạn ({history.length})
            </h2>
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex min-h-8.5 items-center gap-1 rounded-lg border border-[#e5dac5] bg-[#faf5ea] px-2.5 py-1 text-xs font-bold text-[#c9372c] transition hover:bg-[#fff2f0] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Xóa tất cả
            </button>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {history.map((item) => (
              <div
                key={item.query}
                className="group flex items-center justify-between gap-2 rounded-lg border border-[#e2dcd0] bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(23,28,33,0.03)] transition-colors hover:border-[#1e6b52]"
              >
                <button
                  type="button"
                  onClick={() => applyQuickQuery(item.query, item.type)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-extrabold text-[#1b2228] group-hover:text-[#1e6b52]">
                      {item.query}
                    </span>
                    {item.kind && (
                      <span className="shrink-0 rounded-full bg-[#faf5ea] px-2 py-0.5 text-[10px] font-bold text-[#8c6534]">
                        {item.kind}
                      </span>
                    )}
                  </div>
                  {item.label && (
                    <div className="mt-0.5 truncate text-xs text-[#5c636a]">
                      {item.label}
                    </div>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => removeHistoryItem(item.query)}
                  aria-label={`Xóa "${item.query}" khỏi lịch sử`}
                  className="rounded-lg p-1 text-[#8c949c] opacity-75 transition hover:bg-[#fff2f0] hover:text-[#c9372c] hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* KẾT QUẢ TRA CỨU */}
      {hasActiveQuery && (
        <div className="space-y-6">
          {dbFetching && (
            <div className="flex items-center gap-2 text-sm text-[#5c636a]">
              <Loader2 className="h-4 w-4 animate-spin text-[#1e6b52]" />
              Đang quét kho từ vựng, ngữ pháp &amp; tách gốc chia thể cho &ldquo;{debounced}&rdquo;...
            </div>
          )}

          {/* Banner nhận diện dạng đã chia thể */}
          {payload?.analysis?.detectedFormLabelVi && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#b5d8c9] bg-[#eef7f2] px-4 py-3 text-xs sm:text-sm">
              <div className="space-y-0.5">
                <div className="font-extrabold text-[#1e6b52]">
                  Phân tích hình thái: {payload.analysis.detectedFormLabelVi}
                </div>
                {payload.analysis.rootGuesses.length > 0 && (
                  <div className="text-[#2c3e35]">
                    Nguyên thể suy luận:{" "}
                    {payload.analysis.rootGuesses.map((root, i) => (
                      <span key={root}>
                        {i > 0 && " · "}
                        <button
                          type="button"
                          onClick={() => applyQuickQuery(root)}
                          className="font-extrabold underline decoration-[#1e6b52] underline-offset-2 hover:text-[#c9372c]"
                        >
                          {root}
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {payload.analysis.rootGuesses[0] && (
                <Link
                  href={`/conjugation?word=${encodeURIComponent(payload.analysis.rootGuesses[0])}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e6b52] px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#175742]"
                >
                  <Split className="h-3.5 w-3.5" /> Chia 14 thể {payload.analysis.rootGuesses[0]}
                </Link>
              )}
            </div>
          )}

          {/* KẾT QUẢ TỪ ĐIỂN MỞ RỘNG / AI (Hiển thị ưu tiên nếu DB không có, hoặc khi bấm mở rộng) */}
          {(shouldFetchUniversal || universal) && (
            <section className="space-y-2.5" data-testid="universal-dictionary-card">
              {universalFetching ? (
                <Card className="border-[#d6e2d3] bg-[#f8fbf9]">
                  <CardContent className="flex items-center gap-2.5 p-4 text-sm text-[#1e6b52]">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Haru Sensei đang tra cứu &amp; giải thích sâu cho &ldquo;{debounced}&rdquo;...
                  </CardContent>
                </Card>
              ) : universal && (universal.found || totalDbHits === 0) ? (
                <Card className="border-[#b5d8c9] bg-gradient-to-br from-[#ffffff] to-[#f2faf5] shadow-sm">
                  <CardContent className="space-y-3.5 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#1e6b52] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                            <Sparkles className="h-3 w-3" />
                            {universal.kind === "GRAMMAR"
                              ? "NGỮ PHÁP MỞ RỘNG"
                              : universal.kind === "KANJI"
                                ? "CHỮ HÁN KANJI"
                                : "TỪ ĐIỂN TOÀN NĂNG"}
                          </span>
                          <span className="rounded-full border border-[#e5dac5] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#5c636a]">
                            {universal.jlptLevel}
                          </span>
                          {universal.posOrCategory && (
                            <span className="text-xs font-semibold text-[#5c636a]">
                              {universal.posOrCategory}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                          <h2 className="font-jp text-2xl font-extrabold text-[#1b2228]">
                            {universal.headword}
                          </h2>
                          {universal.reading && (
                            <span className="font-jp text-sm font-semibold text-[#1e6b52]">
                              [{universal.reading}]
                            </span>
                          )}
                          {universal.romaji && (
                            <span className="text-xs text-[#5c636a]">
                              ({universal.romaji})
                            </span>
                          )}
                          {universal.sinoVi && (
                            <span className="rounded bg-[#fff3d1] px-2 py-0.5 text-[11px] font-extrabold text-[#9f6a16]">
                              {universal.sinoVi}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <SpeakButton text={universal.headword} size="sm" />
                        {universal.conjugationSeed && (
                          <Link
                            href={`/conjugation?word=${encodeURIComponent(universal.conjugationSeed)}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#1e6b52] bg-white px-3 py-1.5 text-xs font-extrabold text-[#1e6b52] transition hover:bg-[#eef7f2]"
                          >
                            <Split className="h-3.5 w-3.5" /> Chia thể
                          </Link>
                        )}
                      </div>
                    </div>

                    {universal.meaningVi && (
                      <div className="text-base font-bold text-[#1b2228]">
                        Nghĩa: <span className="text-[#c9372c]">{universal.meaningVi}</span>
                      </div>
                    )}

                    {universal.structure && (
                      <div className="rounded-xl border border-[#e5dac5] bg-white px-3.5 py-2.5 text-xs sm:text-sm">
                        <span className="font-extrabold text-[#1e6b52]">Cấu trúc / Biến thể: </span>
                        <span className="font-jp font-semibold text-[#1b2228]">
                          {universal.structure}
                        </span>
                      </div>
                    )}

                    {universal.inflectionNote && (
                      <div className="rounded-xl bg-[#faf5ea] px-3.5 py-2 text-xs text-[#6b4f39]">
                        <span className="font-bold">Ghi chú chia thể: </span>
                        {universal.inflectionNote}
                      </div>
                    )}

                    {universal.explanationVi && (
                      <p className="text-sm leading-relaxed text-[#374151]">
                        {universal.explanationVi}
                      </p>
                    )}

                    {universal.examples.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <div className="text-xs font-extrabold tracking-wide text-[#5c636a] uppercase">
                          Ví dụ minh họa
                        </div>
                        <div className="grid gap-2">
                          {universal.examples.map((ex, i) => (
                            <div
                              key={i}
                              className="flex items-start justify-between gap-2 rounded-xl border border-[#e5dac5] bg-white px-3.5 py-2.5"
                            >
                              <div className="space-y-0.5 text-xs sm:text-sm">
                                <div className="font-jp font-bold text-[#1b2228]">
                                  {ex.jp}
                                </div>
                                {ex.reading && (
                                  <div className="font-jp text-xs text-[#1e6b52]">
                                    {ex.reading}
                                  </div>
                                )}
                                <div className="text-xs text-[#5c636a]">{ex.vi}</div>
                              </div>
                              <SpeakButton text={ex.jp} size="sm" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : null}
            </section>
          )}

          {/* Nút bật giải thích mở rộng AI khi DB đã tìm thấy nhưng user muốn tra thêm */}
          {!dbFetching && totalDbHits > 0 && !shouldFetchUniversal && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setManualUniversalRequested(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#b5d8c9] bg-[#eef7f2] px-3.5 py-1.5 text-xs font-extrabold text-[#1e6b52] transition hover:bg-[#dff2e8]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Giải thích sâu &amp; Từ điển mở rộng AI cho &ldquo;{debounced}&rdquo;
              </button>
            </div>
          )}

          {/* KẾT QUẢ TỪ VỰNG TRONG HỆ THỐNG */}
          {vocabList.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-extrabold tracking-wide text-[#1b2228] uppercase">
                Từ vựng ({vocabList.length})
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {vocabList.map((v) => (
                  <Card key={v.id} className="border-[#e5dac5] bg-white/95">
                    <CardContent className="space-y-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-jp text-xl font-extrabold text-[#1b2228]">
                              {v.word}
                            </span>
                            {v.reading && (
                              <span className="font-jp text-sm font-semibold text-[#1e6b52]">
                                [{v.reading}]
                              </span>
                            )}
                            {v.sinoVi && (
                              <span className="rounded bg-[#fff3d1] px-1.5 py-0.5 text-[10px] font-extrabold text-[#9f6a16]">
                                {v.sinoVi}
                              </span>
                            )}
                          </div>
                          {v.romaji && (
                            <div className="text-xs text-[#5c636a]">{v.romaji}</div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="rounded-full bg-[#faf5ea] px-2 py-0.5 text-[10px] font-bold text-[#5c636a]">
                            {v.level}
                          </span>
                          <SpeakButton text={v.word} size="sm" />
                        </div>
                      </div>

                      {v.locked ? (
                        <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-800">
                          <div className="flex items-center gap-1.5 font-bold">
                            <Crown className="h-3.5 w-3.5 text-amber-600" /> {v.meaningVi}
                          </div>
                          <Link
                            href="/pricing"
                            className="mt-1 inline-block font-extrabold text-[#c9372c] underline"
                          >
                            Mở khóa Pro để xem nghĩa &amp; ví dụ →
                          </Link>
                        </div>
                      ) : (
                        <>
                          <div className="text-sm font-bold text-[#1b2228]">
                            {v.meaningVi}
                          </div>
                          {v.exampleJp && (
                            <div className="rounded-xl bg-[#faf5ea] px-3 py-2 text-xs">
                              <div className="font-jp font-semibold text-[#1b2228]">
                                {v.exampleJp}
                              </div>
                              {v.exampleVi && (
                                <div className="mt-0.5 text-[#5c636a]">{v.exampleVi}</div>
                              )}
                            </div>
                          )}
                        </>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                        {v.lesson ? (
                          <Link
                            href={`/lessons/${v.lesson.slug}`}
                            className="inline-flex items-center gap-1 font-bold text-[#1e6b52] hover:underline"
                          >
                            <BookMarked className="h-3 w-3" /> {v.lesson.title}
                          </Link>
                        ) : (
                          <span className="text-[#8c949c]">Kho từ JLPT {v.level}</span>
                        )}
                        {looksConjugatable(v.word, v.reading) && (
                          <Link
                            href={`/conjugation?word=${encodeURIComponent(v.word)}`}
                            className="inline-flex items-center gap-1 font-extrabold text-[#5b3b9c] hover:underline"
                          >
                            <Split className="h-3 w-3" /> Chia 14 thể →
                          </Link>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* KẾT QUẢ NGỮ PHÁP (MỞ RỘNG TRỰC TIẾP TRONG TRANG) */}
          {grammarList.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-extrabold tracking-wide text-[#1b2228] uppercase">
                Ngữ pháp ({grammarList.length})
              </h2>
              <div className="space-y-2.5">
                {grammarList.map((g) => {
                  const isOpen = expandedGrammarId === g.id;
                  const examples = Array.isArray(g.examples)
                    ? (g.examples as Array<{ jp?: string; vi?: string }>)
                    : [];
                  return (
                    <Card key={g.id} className="border-[#e5dac5] bg-white/95">
                      <CardContent className="space-y-2.5 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedGrammarId(isOpen ? null : g.id)
                            }
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-jp text-base font-extrabold text-[#1e6b52]">
                                {g.pattern}
                              </span>
                              <span className="rounded-full bg-[#faf5ea] px-2 py-0.5 text-[10px] font-bold text-[#5c636a]">
                                {g.level}
                              </span>
                            </div>
                            <div className="mt-0.5 text-sm font-semibold text-[#1b2228]">
                              {g.meaningVi}
                            </div>
                          </button>

                          <div className="flex shrink-0 items-center gap-2">
                            {g.lesson && (
                              <Link
                                href={`/lessons/${g.lesson.slug}`}
                                className="hidden rounded-lg border border-[#e5dac5] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-bold text-[#1e6b52] hover:border-[#1e6b52] sm:inline-block"
                              >
                                {g.lesson.title}
                              </Link>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedGrammarId(isOpen ? null : g.id)
                              }
                              aria-label={isOpen ? "Thu gọn ngữ pháp" : "Xem chi tiết ngữ pháp"}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#e5dac5] bg-[#faf5ea] px-2.5 py-1 text-xs font-bold text-[#1b2228] hover:border-[#1e6b52]"
                            >
                              {isOpen ? (
                                <>
                                  Thu gọn <ChevronUp className="h-3.5 w-3.5" />
                                </>
                              ) : (
                                <>
                                  Chi tiết <ChevronDown className="h-3.5 w-3.5" />
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="space-y-2.5 border-t border-[#efe6d6] pt-3">
                            {g.locked ? (
                              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                                <span className="flex items-center gap-1.5 font-semibold">
                                  <Crown className="h-3.5 w-3.5 text-amber-600" /> {g.explanation}
                                </span>
                                <Link
                                  href="/pricing"
                                  className="font-extrabold text-[#c9372c] underline"
                                >
                                  Nâng cấp Pro →
                                </Link>
                              </div>
                            ) : (
                              <>
                                {g.structure && (
                                  <div className="rounded-xl bg-[#faf5ea] px-3 py-2 text-xs">
                                    <span className="font-extrabold text-[#1e6b52]">
                                      Cấu trúc:{" "}
                                    </span>
                                    <span className="font-jp font-semibold text-[#1b2228]">
                                      {g.structure}
                                    </span>
                                  </div>
                                )}
                                <p className="text-xs leading-relaxed text-[#374151] sm:text-sm">
                                  {g.explanation}
                                </p>
                                {examples.length > 0 && (
                                  <div className="space-y-1.5">
                                    {examples.map((ex, i) => (
                                      <div
                                        key={i}
                                        className="flex items-center justify-between gap-2 rounded-xl border border-[#e5dac5] bg-[#fffdf9] px-3 py-2 text-xs"
                                      >
                                        <div>
                                          <div className="font-jp font-bold text-[#1b2228]">
                                            {ex.jp}
                                          </div>
                                          <div className="text-[#5c636a]">{ex.vi}</div>
                                        </div>
                                        {ex.jp && <SpeakButton text={ex.jp} size="sm" />}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>
          )}

          {/* KẾT QUẢ KANJI */}
          {kanjiList.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold tracking-wide text-[#1b2228] uppercase">
                  Chữ Hán Kanji ({kanjiList.length})
                </h2>
                <Link
                  href="/kanji"
                  className="text-xs font-extrabold text-[#1e6b52] hover:underline"
                >
                  Luyện viết 3D →
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {kanjiList.map((k) => (
                  <Card key={k.id} className="border-[#e5dac5] bg-white/95">
                    <CardContent className="flex items-center gap-3.5 p-3.5">
                      <span className="font-jp flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e5dac5] bg-[#faf5ea] text-2xl font-extrabold text-[#c9372c]">
                        {k.char}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-extrabold text-[#1b2228]">
                            {k.sinoVi}
                          </span>
                          <span className="rounded bg-[#f3ece0] px-1.5 py-0.5 text-[10px] font-bold text-[#5c636a]">
                            {k.level} · {k.strokeCount} nét
                          </span>
                        </div>
                        <div className="truncate text-xs text-[#5c636a]">
                          {k.meaningVi}
                        </div>
                        <div className="font-jp truncate text-[11px] text-[#1e6b52]">
                          {k.onyomi || k.kunyomi}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* BÀI HỌC LIÊN QUAN */}
          {lessonList.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-sm font-extrabold tracking-wide text-[#1b2228] uppercase">
                Bài học liên quan ({lessonList.length})
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {lessonList.map((l) => (
                  <Link
                    key={l.id}
                    href={l.locked ? "/pricing" : `/lessons/${l.slug}`}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#e2dcd0] bg-white px-4 py-3 text-sm transition-colors hover:border-[#1e6b52]"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-extrabold text-[#1b2228]">
                        {l.title}
                      </div>
                      <div className="truncate text-xs text-[#5c636a]">
                        {l.summary}
                      </div>
                    </div>
                    {l.locked && (
                      <Crown className="h-4 w-4 shrink-0 text-amber-600" />
                    )}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return <SearchContent />;
}
