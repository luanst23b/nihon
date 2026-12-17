"use client";

import Link from "next/link";
import { Suspense, useCallback, useMemo, useState } from "react";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Compass,
  Flame,
  Gamepad2,
  Layers,
  RefreshCw,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { SearchParamsSync } from "@/components/common/SearchParamsSync";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  buildCompoundAuxiliaryChains,
  conjugateJapaneseWord,
  detectWordPos,
  getGodanFiveRowBreakdown,
  JAPANESE_COUNTERS,
  KEIGO_MATRIX,
  PARTICLE_COMPARISONS,
  POS_META,
  PRESET_WORDS,
  TRANSITIVE_INTRANSITIVE_PAIRS,
  type ConjugatedForm,
  type WordPos,
} from "@/lib/japanese-conjugator";
import { speakJapanese } from "@/lib/japanese";
import { cn } from "@/lib/utils";

type StudioTab = "table" | "drill" | "handbook";
type PosFilter = "ALL" | WordPos;
type TierFilter = 0 | 1 | 2 | 3;

interface DrillChallenge {
  word: string;
  reading: string;
  meaningVi: string;
  pos: WordPos;
  targetForm: ConjugatedForm;
  options: string[];
}

const DRILL_FORM_FILTERS = [
  { id: "ALL", label: "Tổng hợp các thể" },
  { id: "te", label: "Thể て" },
  { id: "nai", label: "Phủ định (ない)" },
  { id: "ta", label: "Quá khứ (た)" },
  { id: "pot", label: "Khả năng" },
  { id: "pas", label: "Bị động" },
  { id: "cau", label: "Sai khiến" },
  { id: "past", label: "Tính từ Quá khứ" },
] as const;

function buildDrillChallenge(formFilter: string): DrillChallenge {
  const isAdjFilter = formFilter === "past" || formFilter === "neg";
  const pool = PRESET_WORDS.filter((w) =>
    isAdjFilter
      ? w.pos === "adj-i" || w.pos === "adj-na"
      : formFilter === "ALL"
        ? true
        : w.pos.startsWith("verb"),
  );
  const pickedWord = pool[Math.floor(Math.random() * pool.length)] ?? PRESET_WORDS[0];
  const conj = conjugateJapaneseWord({
    word: pickedWord.word,
    reading: pickedWord.reading,
    pos: pickedWord.pos,
  });

  const matchingForms =
    formFilter === "ALL"
      ? conj.forms.filter((f) => f.id !== "dict" && f.id !== "pres")
      : conj.forms.filter((f) => f.id === formFilter);
  const formPool = matchingForms.length > 0 ? matchingForms : conj.forms;
  const targetForm = formPool[Math.floor(Math.random() * formPool.length)];

  // Generate clever distractors from other POS/endings so learners train attentively
  const otherForms = conj.forms
    .filter((f) => f.result !== targetForm.result && f.id !== "dict")
    .map((f) => f.result);
  const wrongPosForms: string[] = [];
  if (pickedWord.pos === "verb-g1" && targetForm.id === "te") {
    const stem = pickedWord.word.slice(0, -1);
    wrongPosForms.push(`${stem}て`, `${stem}いて`, `${stem}んで`);
  } else if (pickedWord.pos === "verb-g2" && targetForm.id === "te") {
    const stem = pickedWord.word.slice(0, -1);
    wrongPosForms.push(`${stem}って`, `${stem}んで`, `${stem}して`);
  }

  const distractors = Array.from(new Set([...wrongPosForms, ...otherForms]))
    .filter((x) => x !== targetForm.result)
    .slice(0, 3);
  while (distractors.length < 3) {
    distractors.push(`${pickedWord.word}られる`.slice(0, 8) + distractors.length);
  }

  const options = [targetForm.result, ...distractors];
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }

  return {
    word: pickedWord.word,
    reading: pickedWord.reading,
    meaningVi: pickedWord.meaningVi,
    pos: pickedWord.pos,
    targetForm,
    options,
  };
}

const HANDBOOK_TRAP_QUIZ = [
  {
    id: 1,
    prompt: "風の強い日に、窓（　）あきました。",
    options: ["が", "を"],
    answer: "が",
    speakJp: "風の強い日に、窓があきました。",
    explanationVi:
      "あきます (開く) là Tự động từ chỉ cửa sổ tự mở ra do gió, nên chủ thể đi với trợ từ が.",
  },
  {
    id: 2,
    prompt: "部屋が暑いので、窓（　）あけます。",
    options: ["が", "を"],
    answer: "を",
    speakJp: "部屋が暑いので、窓をあけます。",
    explanationVi:
      "あけます (開ける) là Tha động từ — người chủ động mở cửa sổ, dùng tân ngữ を.",
  },
  {
    id: 3,
    prompt: "図書館（　）日本語を勉強します。",
    options: ["で", "に"],
    answer: "で",
    speakJp: "図書館で日本語を勉強します。",
    explanationVi:
      "Hành động diễn ra tích cực (học tập, ăn, làm việc) tại một địa điểm luôn dùng trợ từ で.",
  },
  {
    id: 4,
    prompt: "テーブルの上に花が置いて（　）。",
    options: ["あります", "います"],
    answer: "あります",
    speakJp: "テーブルの上に花が置いてあります。",
    explanationVi:
      "Tha động từ chia Vて + あります diễn tả kết quả có chủ đích của con người được giữ nguyên trạng.",
  },
  {
    id: 5,
    prompt: "あ、かぎが落ちて（　）よ。",
    options: ["います", "あります"],
    answer: "います",
    speakJp: "あ、かぎが落ちていますよ。",
    explanationVi:
      "Tự động từ おちます chia Vて + います (với が) chỉ trạng thái tự nhiên đang rơi dưới đất.",
  },
  {
    id: 6,
    prompt: "次の駅で電車（　）降ります。",
    options: ["を", "に"],
    answer: "を",
    speakJp: "次の駅で電車を降ります。",
    explanationVi:
      "Xuống phương tiện (降ります) luôn đi với trợ từ を (ngược với lúc lên dùng 電車に乗ります).",
  },
] as const;

export function ConjugationStudioClient() {
  const [tab, setTab] = useState<StudioTab>("table");
  const [posFilter, setPosFilter] = useState<PosFilter>("ALL");
  const [tierFilter, setTierFilter] = useState<TierFilter>(0);
  const [tableViewMode, setTableViewMode] = useState<"grid" | "flip3d">("grid");
  const [flippedCardIds, setFlippedCardIds] = useState<Record<string, boolean>>({});
  const [showGroupCheat, setShowGroupCheat] = useState(false);
  const [wordSearch, setWordSearch] = useState("");

  // Selected or custom word state
  const [selectedPreset, setSelectedPreset] = useState(PRESET_WORDS[0]);
  const [customWord, setCustomWord] = useState("");
  const [customPosOverride, setCustomPosOverride] = useState<WordPos | "AUTO">("AUTO");

  // Drill state
  const [drillFilter, setDrillFilter] = useState<string>("ALL");
  const [drillInputMode, setDrillInputMode] = useState<"choice" | "type">("choice");
  const [drill, setDrill] = useState<DrillChallenge>(() => buildDrillChallenge("ALL"));
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [typeResult, setTypeResult] = useState<boolean | null>(null);
  const [drillStreak, setDrillStreak] = useState(0);
  const [drillTotal, setDrillTotal] = useState(0);
  const [trapAnswers, setTrapAnswers] = useState<Record<number, string>>({});

  const syncParams = useCallback((params: URLSearchParams) => {
    const t = params.get("tab");
    if (t === "table" || t === "drill" || t === "handbook") setTab(t);
    const w = params.get("word");
    if (w) {
      const found = PRESET_WORDS.find((p) => p.word === w || p.reading === w);
      if (found) {
        setSelectedPreset(found);
        setCustomWord("");
      } else {
        setCustomWord(w);
      }
    }
  }, []);

  const filteredPresets = useMemo(() => {
    const q = wordSearch.trim().toLowerCase();
    return PRESET_WORDS.filter((p) => {
      if (posFilter !== "ALL" && p.pos !== posFilter) return false;
      if (!q) return true;
      return (
        p.word.includes(q) ||
        p.reading.includes(q) ||
        p.romaji.includes(q) ||
        p.meaningVi.toLowerCase().includes(q)
      );
    });
  }, [posFilter, wordSearch]);

  const activeInputWord = customWord.trim() ? customWord.trim() : selectedPreset.word;
  const activeInputReading = customWord.trim() ? customWord.trim() : selectedPreset.reading;
  const activePos =
    customWord.trim() && customPosOverride !== "AUTO"
      ? customPosOverride
      : customWord.trim()
        ? detectWordPos(activeInputWord, activeInputReading)
        : selectedPreset.pos;

  const conjugated = useMemo(
    () =>
      conjugateJapaneseWord({
        word: activeInputWord,
        reading: activeInputReading,
        pos: activePos,
      }),
    [activeInputWord, activeInputReading, activePos],
  );

  const godanRows = useMemo(
    () => getGodanFiveRowBreakdown(conjugated.word, conjugated.pos),
    [conjugated.word, conjugated.pos],
  );

  const visibleForms = useMemo(
    () =>
      tierFilter === 0
        ? conjugated.forms
        : conjugated.forms.filter((f) => f.tier === tierFilter),
    [conjugated.forms, tierFilter],
  );

  const loadNextDrill = useCallback(
    (nextFilter = drillFilter) => {
      setDrill(buildDrillChallenge(nextFilter));
      setPickedOption(null);
      setTypedAnswer("");
      setTypeResult(null);
    },
    [drillFilter],
  );

  const handleChooseOption = (opt: string) => {
    if (pickedOption) return;
    setPickedOption(opt);
    setDrillTotal((t) => t + 1);
    const ok = opt === drill.targetForm.result;
    if (ok) {
      setDrillStreak((s) => s + 1);
      void speakJapanese(drill.targetForm.reading);
    } else {
      setDrillStreak(0);
    }
  };

  const handleCheckTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedAnswer.trim() || typeResult !== null) return;
    const norm = typedAnswer.trim().replace(/\s+/g, "");
    const ok =
      norm === drill.targetForm.result || norm === drill.targetForm.reading;
    setTypeResult(ok);
    setDrillTotal((t) => t + 1);
    if (ok) {
      setDrillStreak((s) => s + 1);
      void speakJapanese(drill.targetForm.reading);
    } else {
      setDrillStreak(0);
    }
  };

  const activePosMeta = POS_META[conjugated.pos];

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <SearchParamsSync onSync={syncParams} />
      </Suspense>

      <ScholarHeroScroll
        sealKanji="変"
        eyebrow="PHÒNG THỰC HÀNH CHIA THỂ & NGỮ PHÁP CHUYÊN SÂU"
        title="Chia thể Động từ, Tính từ & Cẩm nang Trợ từ · Kính ngữ"
        description="Tách gốc + đuôi biến âm trực quan 14 thể (Nhóm I, II, III, Tính từ い/な, Danh từ), gõ thử bất kỳ từ nào, luyện chia thể có bẫy JLPT và tra cứu trợ từ / số đếm / kính ngữ."
        rightPanel={
          <div className="flex flex-col gap-2 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: "14 thể", label: "Động từ N5–N1" },
                { val: "9 dạng", label: "Tính từ い / な" },
                { val: `${PRESET_WORDS.length} từ`, label: "Mẫu & Ngoại lệ" },
              ].map((s) => (
                <div key={s.label} className="bamboo-slat rounded-xl px-2.5 py-2 text-center">
                  <div className="text-sm font-extrabold text-[#1b2228]">{s.val}</div>
                  <div className="text-[10px] font-semibold text-[#5c636a]">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/video"
                className="inline-flex items-center gap-1 rounded-xl border border-[#f2c4be] bg-[#fff2f0] px-3 py-1.5 text-xs font-extrabold text-[#c9372c] transition hover:bg-[#fde4e0]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Xem Video phân tích câu →
              </Link>
              <Link
                href="/games?mode=sentence"
                className="inline-flex items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#1e6b52] transition hover:border-[#1e6b52]"
              >
                <Gamepad2 className="h-3.5 w-3.5" /> Ghép câu Trợ từ
              </Link>
            </div>
          </div>
        }
      />

      {/* 3 Studio Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "table", label: "Bảng chia tự động 14 thể", icon: Layers },
            { id: "drill", label: "Phòng luyện chia thể", icon: Flame },
            { id: "handbook", label: "Trợ từ · Số đếm · Kính ngữ", icon: BookMarked },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition cursor-pointer sm:text-sm",
              tab === item.id
                ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c] shadow-xs ring-1 ring-[#c9372c]/25"
                : "border-[#e5dac5] bg-white text-[#5c636a] hover:border-[#cfa96b] hover:text-[#1b2228]",
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CONJUGATION TABLE */}
      {tab === "table" && (
        <div className="space-y-5">
          {/* Picker + Custom Input Card */}
          <Card>
            <CardContent className="space-y-4 p-5">
              <div className="grid gap-4 lg:grid-cols-12">
                {/* Custom Word Lab */}
                <div className="space-y-2 lg:col-span-5">
                  <label className="block text-xs font-extrabold tracking-wide text-[#1b2228] uppercase">
                    Nhập từ bất kỳ (Romaji / Hiragana / Kanji)
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <JapaneseInput
                        value={customWord}
                        onChange={setCustomWord}
                        placeholder="Gõ thử: nomu, shizuka, taberu..."
                      />
                    </div>
                    {customWord && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setCustomWord("")}
                      >
                        Xóa
                      </Button>
                    )}
                  </div>
                  {customWord.trim() && (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      <span className="text-[11px] font-bold text-[#5c636a]">Loại từ:</span>
                      {(
                        [
                          { id: "AUTO", label: "Tự nhận" },
                          { id: "verb-g1", label: "Động từ I" },
                          { id: "verb-g2", label: "Động từ II" },
                          { id: "verb-g3", label: "Động từ III" },
                          { id: "adj-i", label: "Tính từ い" },
                          { id: "adj-na", label: "Tính từ な" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCustomPosOverride(opt.id)}
                          className={cn(
                            "rounded-lg border px-2 py-0.5 text-[11px] font-bold cursor-pointer",
                            customPosOverride === opt.id
                              ? "border-[#1e6b52] bg-[#e9f5ef] text-[#1e6b52]"
                              : "border-[#e5dac5] bg-white text-[#5c636a]",
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Preset Filter Bank */}
                <div className="space-y-2 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-wide text-[#1b2228] uppercase">
                      Hoặc chọn nhanh {PRESET_WORDS.length} từ cốt lõi (có ngoại lệ JLPT)
                    </span>
                    <div className="relative w-full sm:w-48">
                      <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5c636a]" />
                      <input
                        value={wordSearch}
                        onChange={(e) => setWordSearch(e.target.value)}
                        placeholder="Lọc từ..."
                        className="h-8 w-full rounded-xl border border-[#e5dac5] bg-[#fffdf9] pr-2 pl-8 text-xs text-[#1b2228] focus:border-[#1e6b52] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {(
                      [
                        { id: "ALL", label: "Tất cả" },
                        { id: "verb-g1", label: "Động từ I" },
                        { id: "verb-g2", label: "Động từ II" },
                        { id: "verb-g3", label: "Động từ III" },
                        { id: "adj-i", label: "Tính từ い" },
                        { id: "adj-na", label: "Tính từ な" },
                        { id: "noun", label: "Danh từ" },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setPosFilter(f.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                          posFilter === f.id
                            ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                            : "border-[#e5dac5] bg-[#faf5ea] text-[#5c636a] hover:text-[#1b2228]",
                        )}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Word Chips */}
              <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto rounded-2xl border border-[#e5dac5] bg-[#fffdf9] p-3">
                {filteredPresets.map((p) => {
                  const active = !customWord.trim() && selectedPreset.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setCustomWord("");
                        setSelectedPreset(p);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs transition cursor-pointer",
                        active
                          ? "border-[#1e6b52] bg-[#e9f5ef] font-extrabold text-[#15523e] shadow-2xs"
                          : "border-[#e5dac5] bg-white font-semibold text-[#1b2228] hover:border-[#cfa96b]",
                      )}
                    >
                      <span>{p.word}</span>
                      <span className="text-[10.5px] font-normal text-[#5c636a]">
                        {p.meaningVi}
                      </span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Active Word Banner + Rule Summary */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#e2dcd0] border-l-[3px] border-l-[#c9372c] bg-white p-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "rounded-lg border px-2.5 py-0.5 text-xs font-extrabold",
                    activePosMeta.badgeCls,
                  )}
                >
                  {activePosMeta.label} · {activePosMeta.jp}
                </span>
                {!customWord.trim() && (
                  <Badge variant="warning">{selectedPreset.level}</Badge>
                )}
                {!customWord.trim() && selectedPreset.sinoVi && (
                  <Badge variant="default">Hán Việt: {selectedPreset.sinoVi}</Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-black text-[#1b2228] sm:text-4xl">
                  {conjugated.word}
                </span>
                <span className="text-base font-bold text-[#1e6b52]">
                  （{conjugated.reading}）
                </span>
                {!customWord.trim() && (
                  <span className="text-sm font-bold text-[#5c636a]">
                    — {selectedPreset.meaningVi}
                  </span>
                )}
                <SpeakButton text={conjugated.reading} size="sm" />
              </div>

              <p className="text-xs leading-relaxed text-[#5c636a]">
                {conjugated.noteVi || activePosMeta.desc}
              </p>
            </div>

            {/* Tier Filter + 3D View Toggle */}
            <div className="flex flex-col gap-2 sm:items-end">
              <div className="flex flex-wrap gap-1 rounded-2xl border border-[#e5dac5] bg-white p-1">
                {(
                  [
                    { id: 0, label: `Tất cả (${conjugated.forms.length})` },
                    { id: 1, label: "Cơ bản N5" },
                    { id: 2, label: "Ứng dụng N4" },
                    { id: 3, label: "Nâng cao N3+" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTierFilter(t.id)}
                    className={cn(
                      "rounded-xl px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                      tierFilter === t.id
                        ? "bg-[#c9372c] text-white"
                        : "text-[#5c636a] hover:text-[#1b2228]",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setTableViewMode((m) => (m === "grid" ? "flip3d" : "grid"));
                    setFlippedCardIds({});
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                    tableViewMode === "flip3d"
                      ? "border-[#5b3b9c] bg-[#f2effb] text-[#5b3b9c] shadow-2xs"
                      : "border-[#e5dac5] bg-white text-[#1b2228] hover:border-[#5b3b9c]",
                  )}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  {tableViewMode === "flip3d" ? "Đang bật Lật Thẻ 3D" : "Chế độ Lật Thẻ 3D"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGroupCheat((s) => !s)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#e5dac5] bg-[#faf5ea] px-3 py-1.5 text-xs font-bold text-[#1e6b52] transition hover:border-[#1e6b52] cursor-pointer"
                >
                  {showGroupCheat ? "Ẩn mẹo chia nhóm" : "Mẹo Nhóm I / II / III"}
                </button>
              </div>
            </div>
          </div>

          {/* Mẹo phân biệt Nhóm I / II / III khi cần */}
          {showGroupCheat && (
            <div className="grid gap-3 rounded-2xl border border-[#d6e2d3] bg-[#f6faf7] p-4 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border border-[#b5d8c9] bg-white p-3 space-y-1">
                <div className="font-extrabold text-[#1e6b52]">Nhóm I (Godan · 五段)</div>
                <p className="text-[#5c636a]">
                  Đuôi kết thúc ở hàng <b>う</b> (う・く・ぐ・す・つ・ぬ・ぶ・む) hoặc <b>〜る</b> có nguyên âm trước là a / u / o. Nhớ thêm 12 từ &ldquo;-iru/-eru giả&rdquo; (帰る・走る・切る・知る・入る・要る...).
                </p>
              </div>
              <div className="rounded-xl border border-[#c4d5e8] bg-white p-3 space-y-1">
                <div className="font-extrabold text-[#1f3a5f]">Nhóm II (Ichidan · 一段)</div>
                <p className="text-[#5c636a]">
                  Kết thúc bằng <b>〜いる</b> hoặc <b>〜える</b> (食べる・見る・起きる・教える). Dễ nhất: <b>chỉ cần bỏ る</b> rồi gắn trực tiếp ます / て / た / ない / られる!
                </p>
              </div>
              <div className="rounded-xl border border-[#f2c4be] bg-white p-3 space-y-1">
                <div className="font-extrabold text-[#c9372c]">Nhóm III (Bất quy tắc · 不規則)</div>
                <p className="text-[#5c636a]">
                  Chỉ gồm 2 gốc: <b>する</b> (làm → して・しない・できる) và <b>来る（くる）</b> (đến → きて・こない・こられる), cùng tất cả danh-động từ ghép <b>〜する</b>!
                </p>
              </div>
            </div>
          )}

          {/* Sơ đồ 5 Hàng Ngũ Âm Động từ (あ・い・う・え・お) */}
          {godanRows && (
            <Card className="border-[#e5dac5] bg-white/95">
              <CardContent className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#1b2228]">
                      Sơ đồ Trục Biến Âm 5 Hàng Ngũ Âm (五十音 · あ い う え お)
                    </h3>
                    <p className="text-xs text-[#5c636a]">
                      Nhìn 1 lần biết ngay gốc từ trượt qua âm nào cho từng thể chia của{" "}
                      <strong className="text-[#1b2228]">{conjugated.word}</strong>.
                    </p>
                  </div>
                  <Badge variant="primary">{activePosMeta.label}</Badge>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  {godanRows.map((slot) => (
                    <button
                      key={slot.dan}
                      type="button"
                      onClick={() => void speakJapanese(slot.fullResult.split("/")[0].trim())}
                      className="group flex flex-col justify-between rounded-2xl border border-[#e5dac5] bg-[#fffdf9] p-3 text-left transition hover:-translate-y-0.5 hover:border-[#1e6b52] hover:shadow-sm cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-xs font-black text-white"
                          style={{ backgroundColor: slot.highlightColor }}
                        >
                          {slot.dan}
                        </span>
                        <span className="text-[10px] font-bold text-[#5c636a]">
                          {slot.danLabel}
                        </span>
                      </div>
                      <div className="my-2 font-jp text-base font-black text-[#1b2228] truncate">
                        <span>{slot.stem}</span>
                        <span style={{ color: slot.highlightColor }}>{slot.pivotKana}</span>
                        <span className="text-xs font-semibold text-[#5c636a]">{slot.suffix}</span>
                      </div>
                      <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold text-[#5c636a]">
                        <span className="truncate">{slot.roleVi}</span>
                        <Volume2 className="h-3 w-3 shrink-0 text-[#1e6b52] opacity-70 group-hover:opacity-100" />
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Conjugated Forms Grid (Standard vs 3D Flip Mode) */}
          {tableViewMode === "flip3d" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5c636a]">
                <span>
                  Bấm vào từng thẻ để lật 3D tự kiểm tra cách chia trước khi xem đáp án ({visibleForms.length} thẻ).
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const allOpen: Record<string, boolean> = {};
                      visibleForms.forEach((f) => {
                        allOpen[f.id] = true;
                      });
                      setFlippedCardIds(allOpen);
                    }}
                    className="rounded-lg border border-[#e5dac5] bg-white px-2.5 py-1 font-bold text-[#1b2228] hover:border-[#1e6b52] cursor-pointer"
                  >
                    Lật tất cả
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlippedCardIds({})}
                    className="rounded-lg border border-[#e5dac5] bg-[#faf5ea] px-2.5 py-1 font-bold text-[#5c636a] hover:text-[#1b2228] cursor-pointer"
                  >
                    Úp lại tất cả
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleForms.map((f) => {
                  const flipped = Boolean(flippedCardIds[f.id]);
                  return (
                    <div
                      key={f.id}
                      role="button"
                      tabIndex={0}
                      onClick={() =>
                        setFlippedCardIds((prev) => ({
                          ...prev,
                          [f.id]: !prev[f.id],
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setFlippedCardIds((prev) => ({
                            ...prev,
                            [f.id]: !prev[f.id],
                          }));
                        }
                      }}
                      className="group h-56 cursor-pointer [perspective:1200px] focus:outline-none"
                    >
                      <div
                        className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
                        style={{
                          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                        }}
                      >
                        {/* Front: Prompt Challenge */}
                        <div className="absolute inset-0 flex flex-col justify-between rounded-lg border border-[#e2dcd0] bg-white p-5 shadow-xs [backface-visibility:hidden] group-hover:border-[#cfa96b]">
                          <div className="flex items-center justify-between gap-2">
                            <Badge
                              variant={
                                f.tier === 1 ? "primary" : f.tier === 2 ? "warning" : "default"
                              }
                            >
                              {f.labelJp} · {f.level}
                            </Badge>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9f7944]">
                              <RotateCw className="h-3 w-3" /> Bấm để lật 3D
                            </span>
                          </div>
                          <div className="text-center space-y-1.5">
                            <div className="text-xs font-bold tracking-wide text-[#5c636a] uppercase">
                              Hãy chia sang: <span className="text-[#c9372c]">{f.labelVi}</span>
                            </div>
                            <div className="font-jp text-3xl font-black text-[#1b2228]">
                              {conjugated.word}
                            </div>
                            <div className="font-jp text-xs text-[#1e6b52]">
                              ({conjugated.reading})
                            </div>
                          </div>
                          <div className="text-center text-[11px] text-[#5c636a] truncate">
                            Dùng khi: {f.usageVi}
                          </div>
                        </div>

                        {/* Back: Revealed Conjugation + Audio */}
                        <div
                          className="absolute inset-0 flex flex-col justify-between rounded-lg border border-[#1e6b52] bg-[#f8fbf9] p-5 shadow-xs [backface-visibility:hidden]"
                          style={{ transform: "rotateY(180deg)" }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-lg bg-[#1e6b52] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                              {f.labelVi}
                            </span>
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1"
                            >
                              <SpeakButton text={f.reading} size="sm" />
                            </div>
                          </div>
                          <div className="text-center space-y-1">
                            <div className="font-jp text-3xl font-black tracking-tight">
                              <span className="text-[#1b2228]">{f.stem}</span>
                              <span className="text-[#c9372c] underline decoration-[#c9372c]/40 decoration-2 underline-offset-4">
                                {f.ending}
                              </span>
                            </div>
                            <div className="font-jp text-xs font-bold text-[#1e6b52]">
                              Đọc: {f.reading}
                            </div>
                          </div>
                          <div className="rounded-xl bg-white/90 border border-[#d6e2d3] px-3 py-2 text-[11px] leading-snug text-[#2c3e35] line-clamp-2">
                            {f.ruleStepVi}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {visibleForms.map((f) => (
                <Card key={f.id} className="overflow-hidden border-[#e5dac5] bg-white/95">
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-[#faf5ea] px-2 py-0.5 text-[11px] font-black text-[#9f7944]">
                            {f.labelJp}
                          </span>
                          <span className="text-xs font-bold text-[#1b2228]">
                            {f.labelVi}
                          </span>
                        </div>
                      </div>
                      <Badge
                        variant={
                          f.tier === 1
                            ? "primary"
                            : f.tier === 2
                              ? "warning"
                              : "default"
                        }
                      >
                        {f.tierLabel} · {f.level}
                      </Badge>
                    </div>

                    {/* Result with Stem + Highlighted Ending */}
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#e5dac5] bg-[#fffdf9] px-4 py-3">
                      <div>
                        <div className="text-2xl font-black tracking-tight sm:text-[26px]">
                          <span className="text-[#1b2228]">{f.stem}</span>
                          <span className="text-[#c9372c] underline decoration-[#c9372c]/35 decoration-2 underline-offset-4">
                            {f.ending}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-[#1e6b52]">
                          Đọc: {f.reading}
                        </div>
                      </div>
                      <SpeakButton text={f.reading} size="sm" />
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="rounded-xl bg-[#faf5ea]/80 px-3 py-2 text-[#1b2228]">
                        <strong className="text-[#9f7944]">Cách chia:</strong>{" "}
                        {f.ruleStepVi}
                      </div>
                      <p className="text-[#5c636a]">
                        <strong>Dùng khi:</strong> {f.usageVi}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#e5dac5]/80 pt-2.5 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-[#1b2228]">{f.exampleJp}</div>
                        <div className="text-[#5c636a]">{f.exampleVi}</div>
                      </div>
                      <SpeakButton text={f.exampleJp} size="sm" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Situational Context Transformer */}
          {(() => {
            const byId = Object.fromEntries(conjugated.forms.map((f) => [f.id, f]));
            const isVerb = conjugated.pos.startsWith("verb");
            const meanVi =
              selectedPreset.word === conjugated.word
                ? selectedPreset.meaningVi
                : conjugated.word;
            const scenarios = isVerb
              ? [
                  {
                    tone: "Thân mật (Bạn bè)",
                    formula: "Thể từ điển / Thông thường",
                    jp: `よく${byId.dict?.result ?? conjugated.word}？`,
                    vi: `Cậu có hay ${meanVi} không?`,
                  },
                  {
                    tone: "Lịch sự (Công sở)",
                    formula: "Thể ます",
                    jp: `これから${byId.masu?.result ?? conjugated.word}。`,
                    vi: `Bây giờ tôi sẽ ${meanVi} ạ.`,
                  },
                  {
                    tone: "Xin phép (Nhờ vả)",
                    formula: "Thể て + もいいですか",
                    jp: `すみません、${byId.te?.result ?? conjugated.word}もいいですか。`,
                    vi: `Xin lỗi, tôi ${meanVi} một chút có được không ạ?`,
                  },
                  {
                    tone: "Rủ rê / Đề xuất",
                    formula: "Thể Ý chí / ましょう",
                    jp: `いっしょに${byId.vol?.result ?? byId.dict?.result ?? conjugated.word}！`,
                    vi: `Cùng nhau ${meanVi} nhé!`,
                  },
                ]
              : [
                  {
                    tone: "Thân mật (Bạn bè)",
                    formula: "Thể thường",
                    jp: `これ、とても${byId.pres?.result ?? conjugated.word}ね！`,
                    vi: `Cái này thật sự rất ${meanVi} nhỉ!`,
                  },
                  {
                    tone: "Phủ định nhẹ",
                    formula: "Thể Phủ định",
                    jp: `あまり${byId.neg?.result ?? conjugated.word}。`,
                    vi: `Không ${meanVi} lắm đâu.`,
                  },
                  {
                    tone: "Nhận xét quá khứ",
                    formula: "Thể Quá khứ",
                    jp: `きのうは${byId.past?.result ?? conjugated.word}です。`,
                    vi: `Hôm qua đã rất ${meanVi} ạ.`,
                  },
                  {
                    tone: "Phó từ bổ nghĩa",
                    formula: "Thể Phó từ (く / に)",
                    jp: `${byId.adv?.result ?? conjugated.word}なります。`,
                    vi: `Trở nên ${meanVi} hơn.`,
                  },
                ];

            return (
              <Card>
                <CardContent className="space-y-3.5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[#171c21]">
                        Chuyển Sắc thái Giao tiếp Thực tế của 「{conjugated.word}」
                      </h3>
                      <p className="text-xs text-[#5c636a]">
                        Xem ngay từ đang tra đi vào câu thân mật, lịch sự, xin phép hay đề xuất như người Nhật.
                      </p>
                    </div>
                    <Badge variant="warning">4 tình huống giao tiếp</Badge>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {scenarios.map((sc) => (
                      <div
                        key={sc.tone}
                        className="flex items-start justify-between gap-3 rounded-xl border border-[#e2dcd0] bg-[#faf8f4] p-3.5"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded bg-white px-2 py-0.5 text-[10.5px] font-extrabold text-[#c9372c] border border-[#f0d0cb]">
                              {sc.tone}
                            </span>
                            <span className="text-[11px] font-semibold text-[#1e6b52]">
                              {sc.formula}
                            </span>
                          </div>
                          <div className="font-jp text-base font-bold text-[#171c21]">
                            {sc.jp}
                          </div>
                          <div className="text-xs text-[#5c636a]">{sc.vi}</div>
                        </div>
                        <SpeakButton text={sc.jp} size="sm" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })()}

          {/* Compound Auxiliary Chains for Selected Verb */}
          {(() => {
            const chains = buildCompoundAuxiliaryChains(conjugated);
            if (chains.length === 0) return null;
            return (
              <Card>
                <CardContent className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[#171c21]">
                        Chuỗi Kết hợp Đa thể Thực chiến của 「{conjugated.word}」
                      </h3>
                      <p className="text-xs text-[#5c636a]">
                        Cách người Nhật ghép động từ đã chia với trợ động từ (～てみる · ～てしまう · ～ておく · ～やすい · ～すぎる) để tạo sắc thái giao tiếp chuẩn JLPT.
                      </p>
                    </div>
                    <Badge variant="primary">8 cấu trúc ghép sống</Badge>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {chains.map((ch) => (
                      <div
                        key={ch.id}
                        className="flex items-start justify-between gap-3 rounded-lg border border-[#e2dcd0] bg-[#faf8f4] p-3.5"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-[4px] border border-[#e2dcd0] bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#c9372c]">
                              {ch.level}
                            </span>
                            <span className="text-[11px] font-semibold text-[#1e6b52]">
                              {ch.patternLabel}
                            </span>
                          </div>
                          <div className="font-jp text-lg font-bold text-[#171c21]">
                            {ch.builtJp}
                          </div>
                          <div className="text-xs font-semibold text-[#171c21]">
                            {ch.titleVi}
                          </div>
                          <p className="text-[11.5px] leading-relaxed text-[#5c636a]">
                            {ch.nuanceVi}
                          </p>
                        </div>
                        <SpeakButton text={ch.builtReading} size="sm" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })()}
        </div>
      )}

      {/* TAB 2: CONJUGATION DRILL */}
      {tab === "drill" && (
        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-[#1b2228]">
                  Phòng Luyện Chia Thể Chống Bẫy JLPT
                </h2>
                <p className="text-xs text-[#5c636a]">
                  Thực hành chuyển đổi Nhóm I/II/III và Tính từ い/な với các đáp án bẫy sát đề thi.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="warning">Chuỗi đúng: {drillStreak}</Badge>
                <Badge variant="primary">Đã luyện: {drillTotal} câu</Badge>
                <button
                  type="button"
                  onClick={() =>
                    setDrillInputMode((m) => (m === "choice" ? "type" : "choice"))
                  }
                  className="rounded-xl border border-[#e5dac5] bg-[#faf5ea] px-3 py-1.5 text-xs font-extrabold text-[#1b2228] hover:border-[#cfa96b] cursor-pointer"
                >
                  Kiểu: {drillInputMode === "choice" ? "Trắc nghiệm 4 lựa chọn" : "Tự gõ tiếng Nhật"}
                </button>
              </div>
            </div>

            {/* Target Form Filter */}
            <div className="flex flex-wrap gap-1.5">
              {DRILL_FORM_FILTERS.map((df) => (
                <button
                  key={df.id}
                  type="button"
                  onClick={() => {
                    setDrillFilter(df.id);
                    loadNextDrill(df.id);
                  }}
                  className={cn(
                    "rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                    drillFilter === df.id
                      ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                      : "border-[#e5dac5] bg-white text-[#5c636a]",
                  )}
                >
                  {df.label}
                </button>
              ))}
            </div>

            {/* Drill Card */}
            <div className="rounded-lg border border-[#e2dcd0] bg-white p-6 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5dac5] bg-white px-3 py-1 text-xs font-bold text-[#5c636a]">
                <span>{POS_META[drill.pos].label}</span>
                <span>→</span>
                <span className="font-black text-[#c9372c]">
                  Chia sang: {drill.targetForm.labelVi} ({drill.targetForm.labelJp})
                </span>
              </div>

              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="text-4xl font-black text-[#1b2228] sm:text-5xl">
                  {drill.word}
                </span>
                <SpeakButton text={drill.reading} size="sm" />
              </div>
              <div className="mt-1 text-sm font-semibold text-[#1e6b52]">
                {drill.reading} · “{drill.meaningVi}”
              </div>
            </div>

            {drillInputMode === "choice" ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {drill.options.map((opt) => {
                  const isCorrect =
                    pickedOption && opt === drill.targetForm.result;
                  const isWrong =
                    pickedOption === opt && opt !== drill.targetForm.result;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(pickedOption)}
                      onClick={() => handleChooseOption(opt)}
                      className={cn(
                        "rounded-2xl border px-4 py-4 text-center text-lg font-black transition cursor-pointer shadow-[0_3px_0_#e8dfd0] active:translate-y-0.5 active:shadow-none",
                        isCorrect
                          ? "border-[#1e6b52] bg-[#e9f5ef] text-[#15523e] shadow-[0_3px_0_#a7d4bf]"
                          : isWrong
                            ? "border-[#c9372c] bg-[#fff2f0] text-[#9e261d] shadow-[0_3px_0_#f2c4be]"
                            : "border-[#e5dac5] bg-white text-[#1b2228] hover:border-[#cfa96b]",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form onSubmit={handleCheckTyped} className="space-y-3">
                <JapaneseInput
                  value={typedAnswer}
                  onChange={setTypedAnswer}
                  placeholder="Gõ dạng đã chia (bằng Romaji hoặc Kana)..."
                />
                {typeResult === null && (
                  <Button type="submit" disabled={!typedAnswer.trim()}>
                    Kiểm tra đáp án
                  </Button>
                )}
              </form>
            )}

            {(pickedOption || typeResult !== null) && (
              <div
                className={cn(
                  "space-y-2 rounded-2xl border p-4 text-xs",
                  (pickedOption === drill.targetForm.result || typeResult === true)
                    ? "border-[#a7d4bf] bg-[#e9f5ef] text-[#15523e]"
                    : "border-[#f2c4be] bg-[#fff2f0] text-[#9e261d]",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold">
                  <span className="flex items-center gap-1.5 text-sm">
                    {pickedOption === drill.targetForm.result || typeResult === true ? (
                      <>
                        <CheckCircle2 className="h-4.5 w-4.5" /> Chính xác! Đáp án:{" "}
                        {drill.targetForm.result} ({drill.targetForm.reading})
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4.5 w-4.5" /> Chưa đúng — Đáp án đúng là:{" "}
                        {drill.targetForm.result} ({drill.targetForm.reading})
                      </>
                    )}
                  </span>
                  <SpeakButton text={drill.targetForm.reading} size="sm" />
                </div>
                <p>
                  <strong>Giải thích quy tắc:</strong> {drill.targetForm.ruleStepVi}
                </p>
                <div className="pt-1">
                  <Button size="sm" onClick={() => loadNextDrill()}>
                    <RefreshCw className="h-3.5 w-3.5" /> Câu chia tiếp theo →
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* TAB 3: PARTICLES, COUNTERS & KEIGO HANDBOOK */}
      {tab === "handbook" && (
        <div className="space-y-6">
          {/* Particles */}
          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#1b2228]">
              <Compass className="h-5 w-5 text-[#c9372c]" />
              Phân biệt Trợ từ hay nhầm trong tiếng Nhật
            </h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {PARTICLE_COMPARISONS.map((item) => (
                <Card key={item.pair}>
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-base font-black text-[#1b2228]">
                        {item.pair}
                      </div>
                      <Badge variant="primary">{item.level}</Badge>
                    </div>
                    <p className="text-xs text-[#5c636a]">{item.summaryVi}</p>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {[item.left, item.right].map((side, idx) => (
                        <div
                          key={side.tag}
                          className={cn(
                            "space-y-1.5 rounded-2xl border p-3 text-xs",
                            idx === 0
                              ? "border-[#b5d8c9] bg-[#f4faf7]"
                              : "border-[#f2c4be] bg-[#fff7f6]",
                          )}
                        >
                          <div className="font-extrabold text-[#1b2228]">
                            {side.tag}
                          </div>
                          <p className="text-[#5c636a]">{side.ruleVi}</p>
                          <div className="flex items-center justify-between gap-1 border-t border-black/10 pt-1.5 font-bold text-[#1b2228]">
                            <span>{side.exJp}</span>
                            <SpeakButton text={side.exJp} size="sm" />
                          </div>
                          <div className="text-[11px] text-[#5c636a]">
                            {side.exVi}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Counters */}
          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#1b2228]">
              <Volume2 className="h-5 w-5 text-[#1e6b52]" />
              Bảng Biến Âm Số Đếm Nhật Bản (Chạm để nghe)
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {JAPANESE_COUNTERS.map((cnt) => (
                <Card key={cnt.unit}>
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-black text-[#1b2228]">
                          {cnt.unit}
                        </span>
                        <span className="ml-2 text-xs font-bold text-[#1e6b52]">
                          {cnt.reading}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[#5c636a]">{cnt.usageVi}</p>
                    <div className="flex flex-wrap gap-2">
                      {cnt.examples.map((ex) => (
                        <button
                          key={ex.jp}
                          type="button"
                          onClick={() => void speakJapanese(ex.jp)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition hover:-translate-y-0.5 cursor-pointer",
                            ex.irregular
                              ? "border-[#f2c4be] bg-[#fff2f0] text-[#c9372c]"
                              : "border-[#e5dac5] bg-[#faf5ea] text-[#1b2228]",
                          )}
                          title={ex.irregular ? "Biến âm đặc biệt!" : "Bấm nghe"}
                        >
                          <span className="opacity-65">{ex.num}:</span>
                          <span>{ex.jp}</span>
                          <Volume2 className="h-3 w-3 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Transitive vs Intransitive Verb Pairs */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#171c21]">
                  <Layers className="h-5 w-5 text-[#c9372c]" />
                  Cặp Tự động từ (自動詞 · が) ↔ Tha động từ (他動詞 · を)
                </h2>
                <p className="text-xs text-[#5c636a]">
                  Điểm phân biệt kinh điển hay ra trong JLPT N4–N2: một bên trạng thái tự nhiên đi với が, một bên do người chủ động tác động đi với を.
                </p>
              </div>
              <Badge variant="warning">Bấm vào từng từ để ghép chia thể ngay</Badge>
            </div>
            <div className="grid gap-3.5 lg:grid-cols-2">
              {TRANSITIVE_INTRANSITIVE_PAIRS.map((item) => (
                <Card key={item.meaningVi}>
                  <CardContent className="space-y-3 p-4.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-bold text-[#171c21]">
                        {item.meaningVi}
                      </div>
                      <Badge variant="primary">{item.level}</Badge>
                    </div>
                    <div className="rounded-md border border-[#e5d5b3] bg-[#faf6ea] px-2.5 py-1.5 text-[11px] font-medium text-[#7a5019]">
                      Mẹo nhớ: {item.ruleHintVi}
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div className="space-y-1.5 rounded-md border border-[#c4d5e8] bg-[#f4f8fc] p-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#1f3a5f]">
                            Tự động từ (が)
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const found = PRESET_WORDS.find((p) => p.word === item.intransitive.word);
                              if (found) {
                                setSelectedPreset(found);
                                setCustomWord("");
                              } else {
                                setCustomWord(item.intransitive.word);
                                setCustomPosOverride("AUTO");
                              }
                              setTab("table");
                            }}
                            className="font-semibold text-[#1f3a5f] underline cursor-pointer"
                          >
                            {item.intransitive.word} ({item.intransitive.reading})
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-1 font-semibold text-[#171c21]">
                          <span>{item.intransitive.exampleJp}</span>
                          <SpeakButton text={item.intransitive.exampleJp} size="sm" />
                        </div>
                        <div className="text-[11px] text-[#5c636a]">
                          {item.intransitive.exampleVi}
                        </div>
                      </div>

                      <div className="space-y-1.5 rounded-md border border-[#f0d0cb] bg-[#fdf7f6] p-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#c9372c]">
                            Tha động từ (を)
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const found = PRESET_WORDS.find((p) => p.word === item.transitive.word);
                              if (found) {
                                setSelectedPreset(found);
                                setCustomWord("");
                              } else {
                                setCustomWord(item.transitive.word);
                                setCustomPosOverride("AUTO");
                              }
                              setTab("table");
                            }}
                            className="font-semibold text-[#c9372c] underline cursor-pointer"
                          >
                            {item.transitive.word} ({item.transitive.reading})
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-1 font-semibold text-[#171c21]">
                          <span>{item.transitive.exampleJp}</span>
                          <SpeakButton text={item.transitive.exampleJp} size="sm" />
                        </div>
                        <div className="text-[11px] text-[#5c636a]">
                          {item.transitive.exampleVi}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Interactive 6-Question Particle & Transitive Trap Quiz */}
          {(() => {
            const answeredTrapCount = Object.keys(trapAnswers).length;
            const correctTrapCount = HANDBOOK_TRAP_QUIZ.filter(
              (q) => trapAnswers[q.id] === q.answer,
            ).length;
            return (
              <Card className="border border-[#e2dcd0] bg-white">
                <CardContent className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2dcd0] pb-3">
                    <div>
                      <h2 className="text-base font-extrabold text-[#171c21] sm:text-lg">
                        Bài Luyện Phản Xạ 6 Bẫy Tự–Tha Động từ &amp; Trợ từ JLPT
                      </h2>
                      <p className="text-xs text-[#5c636a]">
                        Chọn trợ từ đúng ngay để xem giải thích sắc thái và nghe câu hoàn chỉnh.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="primary">
                        Đúng: {correctTrapCount}/{answeredTrapCount} câu
                      </Badge>
                      {answeredTrapCount > 0 && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setTrapAnswers({})}
                        >
                          Làm lại
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {HANDBOOK_TRAP_QUIZ.map((q) => {
                      const picked = trapAnswers[q.id];
                      const isRight = picked === q.answer;
                      return (
                        <div
                          key={q.id}
                          className="space-y-2.5 rounded-xl border border-[#e2dcd0] bg-[#faf8f4] p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="font-jp text-sm font-bold text-[#171c21]">
                              {q.id}. {q.prompt}
                            </div>
                            <SpeakButton text={q.speakJp} size="sm" />
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {q.options.map((opt) => {
                              const selected = picked === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() =>
                                    setTrapAnswers((prev) => ({ ...prev, [q.id]: opt }))
                                  }
                                  className={cn(
                                    "min-h-9 rounded-lg border px-4 py-1 text-xs font-extrabold transition cursor-pointer",
                                    !picked
                                      ? "border-[#e2dcd0] bg-white text-[#171c21] hover:border-[#1e6b52]"
                                      : opt === q.answer
                                        ? "border-[#1e6b52] bg-[#edf6f1] text-[#16533f]"
                                        : selected
                                          ? "border-[#c9372c] bg-[#fdf2f0] text-[#c9372c]"
                                          : "border-[#e2dcd0] bg-white/70 text-[#5c636a]",
                                  )}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {picked && (
                            <div
                              className={cn(
                                "rounded-lg border px-2.5 py-2 text-xs leading-relaxed",
                                isRight
                                  ? "border-[#b5d8c9] bg-white text-[#16533f]"
                                  : "border-[#f0d0cb] bg-white text-[#9e261d]",
                              )}
                            >
                              <strong>{isRight ? "Chính xác:" : `Đáp án đúng là「${q.answer}」:`}</strong>{" "}
                              {q.explanationVi}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })()}

          {/* Keigo */}
          <Card>
            <CardContent className="space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#1b2228]">
                  Bảng Đối Chiếu Kính Ngữ (尊敬語 · 謙譲語) — Trọng tâm N4–N2
                </h2>
                <Link
                  href="/search?type=grammar&q=%E6%95%AC%E8%AA%9E"
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1e6b52] hover:underline"
                >
                  Tra cứu ngữ pháp kính ngữ <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-[#e5dac5]">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-[#faf5ea] text-[#1b2228]">
                    <tr>
                      <th className="border-b border-[#e5dac5] px-4 py-2.5 font-extrabold">
                        Động từ gốc (Thường)
                      </th>
                      <th className="border-b border-[#e5dac5] px-4 py-2.5 font-extrabold text-[#c9372c]">
                        Tôn kính ngữ (Nâng đối phương)
                      </th>
                      <th className="border-b border-[#e5dac5] px-4 py-2.5 font-extrabold text-[#1e6b52]">
                        Khiêm nhường ngữ (Hạ mình)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5dac5] bg-white">
                    {KEIGO_MATRIX.map((row) => (
                      <tr key={row.plain} className="hover:bg-[#fffdf8]">
                        <td className="px-4 py-2.5 font-bold text-[#1b2228]">
                          {row.plain}
                        </td>
                        <td className="px-4 py-2.5 font-bold text-[#c9372c]">
                          {row.respect}
                        </td>
                        <td className="px-4 py-2.5 font-bold text-[#1e6b52]">
                          {row.humble}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

