"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenText,
  BrainCircuit,
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  Flame,
  Gauge,
  Headphones,
  Keyboard,
  Layers,
  Lock,
  MessageCircle,
  PlusCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import {
  ALL_JLPT_LEVELS,
  JLPT_LEVEL_FIRST_LESSON,
} from "@/lib/curriculum-meta";
import {
  convertToHiragana,
  prefetchJapaneseSpeech,
  speakJapanese,
  unlockAudioPlayback,
} from "@/lib/japanese";
import {
  formatIntervalLabel,
  previewFsrsIntervalDays,
  type Sm2Quality,
} from "@/lib/srs";
import {
  enqueueSrsReview,
  loadSrsCardsSnapshot,
  saveSrsCardsSnapshot,
} from "@/lib/offline-sync";
import { useFlashcardStore } from "@/stores/flashcard-store";
import { AiListeningStudio } from "@/components/japanese/AiListeningStudio";
import { HankoSeal } from "@/components/japanese/HaruCraftMotifs";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { LessonAudioStudio } from "@/components/japanese/LessonAudioStudio";
import { LessonDropdown3D } from "@/components/japanese/LessonSelector3D";
import { PitchAccentBadge } from "@/components/japanese/PitchAccentBadge";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Course, JlptLevel, LessonDetail, SrsCard, Vocabulary } from "@/types";
import { cn } from "@/lib/utils";

const RATINGS: {
  quality: Sm2Quality;
  label: string;
  keyHint: string;
  color: string;
}[] = [
  {
    quality: 0,
    label: "Quên",
    keyHint: "1",
    color: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100",
  },
  {
    quality: 3,
    label: "Khó",
    keyHint: "2",
    color: "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100",
  },
  {
    quality: 4,
    label: "Tốt",
    keyHint: "3",
    color: "bg-[#e9f0e7] text-[#2b5d44] border-[#cfe0cb] hover:bg-[#dce8d9]",
  },
  {
    quality: 5,
    label: "Dễ",
    keyHint: "4",
    color: "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100",
  },
];

export default function ListeningAndSrsPage() {
  const { data: session, status } = useSession();
  const isPro =
    session?.user?.plan === "PRO" || session?.user?.role === "ADMIN";
  const queryClient = useQueryClient();

  const [mode, setMode] = useState<
    "listen" | "dialogue" | "passage" | "srs" | "ai-listen"
  >("listen");
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const urlMode = new URLSearchParams(window.location.search).get("mode");
    const allowed = ["listen", "dialogue", "passage", "srs", "ai-listen"];
    if (!urlMode || !allowed.includes(urlMode)) return;
    const t = setTimeout(() => {
      setMode(urlMode as "listen" | "dialogue" | "passage" | "srs" | "ai-listen");
    }, 0);
    return () => clearTimeout(t);
  }, []);
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel>("N5");
  const [selectedLessonOrder, setSelectedLessonOrder] = useState<number>(1);

  // Listening Quiz states
  const [listenDrill, setListenDrill] = useState<
    "vocab" | "sentence" | "dictation"
  >("vocab");
  const [listenIdx, setListenIdx] = useState(0);
  const [listenSelected, setListenSelected] = useState<string | null>(null);
  const [listenScore, setListenScore] = useState({ correct: 0, total: 0 });
  const [listenStreak, setListenStreak] = useState(0);
  const [bestListenStreak, setBestListenStreak] = useState(0);
  const [listenSpeed, setListenSpeed] = useState(0.95);
  const [autoPlayNext, setAutoPlayNext] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [hidePromptText, setHidePromptText] = useState(true);
  const [dictationText, setDictationText] = useState("");
  const [dictationResult, setDictationResult] = useState<
    "correct" | "wrong" | null
  >(null);
  const [showDictationHint, setShowDictationHint] = useState(false);

  // SRS states
  const {
    isFlipped,
    setFlipped,
    reviewedToday,
    correctToday,
    recordReview,
    showFurigana,
    toggleFurigana,
  } = useFlashcardStore();
  const [queueIndex, setQueueIndex] = useState(0);
  const [enrollMsg, setEnrollMsg] = useState<string | null>(null);

  // Load courses (to map lessonOrder -> lessonId & slug)
  const { data: coursesRes } = useQuery({
    queryKey: ["courses-for-listening"],
    queryFn: () => apiGet<Course[]>("/courses"),
  });

  const allLessons = useMemo(() => {
    const courses = coursesRes?.data ?? [];
    return courses.flatMap((c) =>
      c.lessons.map((l) => ({ ...l, level: c.level })),
    );
  }, [coursesRes]);

  const levelLessons = useMemo(
    () => allLessons.filter((l) => l.level === selectedLevel),
    [allLessons, selectedLevel],
  );

  const activeLessonMeta = useMemo(
    () =>
      allLessons.find((l) => l.order === selectedLessonOrder) ??
      levelLessons[0],
    [allLessons, levelLessons, selectedLessonOrder],
  );

  // Load vocabulary for the selected lesson
  const hasPro =
    session?.user?.plan === "PRO" || session?.user?.role === "ADMIN";
  const isLessonProLocked = selectedLessonOrder > 3 && !hasPro;

  const { data: vocabRes, isLoading: vocabLoading } = useQuery({
    queryKey: ["listening-vocab", selectedLessonOrder, session?.accessToken],
    queryFn: () =>
      apiGet<Vocabulary[]>(
        `/vocabulary?lessonOrder=${selectedLessonOrder}&limit=50`,
        session?.accessToken,
      ),
  });

  const vocabItems = useMemo(() => vocabRes?.data ?? [], [vocabRes?.data]);
  const sentencePool = useMemo(
    () => vocabItems.filter((v) => Boolean(v.exampleJp && v.exampleVi)),
    [vocabItems],
  );
  const activeListenPool =
    listenDrill === "sentence" && sentencePool.length >= 4
      ? sentencePool
      : vocabItems;
  const currentListenItem =
    activeListenPool[listenIdx % Math.max(1, activeListenPool.length)];
  const nextListenItem =
    activeListenPool[(listenIdx + 1) % Math.max(1, activeListenPool.length)];

  const playListenPrompt = useCallback(
    async (item: Vocabulary | undefined, customRate?: number) => {
      if (!item) return;
      unlockAudioPlayback();
      const targetText =
        listenDrill === "sentence" && item.exampleJp
          ? item.exampleJp
          : item.reading || item.word;
      setAudioPlaying(true);
      try {
        await speakJapanese(targetText, customRate ?? listenSpeed);
      } finally {
        setAudioPlaying(false);
      }
    },
    [listenDrill, listenSpeed],
  );

  const listenOptions = useMemo(() => {
    if (!currentListenItem || activeListenPool.length < 4) return [];
    const targetMeaning =
      listenDrill === "sentence"
        ? currentListenItem.exampleVi ?? currentListenItem.meaningVi
        : currentListenItem.meaningVi;
    const distractors: string[] = [];
    for (
      let k = 1;
      k < activeListenPool.length && distractors.length < 3;
      k++
    ) {
      const candItem =
        activeListenPool[(listenIdx + k * 3) % activeListenPool.length];
      const candidate =
        listenDrill === "sentence"
          ? candItem.exampleVi ?? candItem.meaningVi
          : candItem.meaningVi;
      if (candidate !== targetMeaning && !distractors.includes(candidate)) {
        distractors.push(candidate);
      }
    }
    const raw = [targetMeaning, ...distractors];
    const shift = listenIdx % raw.length;
    return [...raw.slice(shift), ...raw.slice(0, shift)];
  }, [activeListenPool, currentListenItem, listenDrill, listenIdx]);

  const handleAdvanceListen = () => {
    if (activeListenPool.length === 0) return;
    const nextIdx = (listenIdx + 1) % activeListenPool.length;
    const upcomingItem = activeListenPool[nextIdx];
    const afterNext =
      activeListenPool[(nextIdx + 1) % activeListenPool.length];

    setListenIdx(nextIdx);
    setListenSelected(null);
    setDictationText("");
    setDictationResult(null);
    setShowDictationHint(false);

    if (afterNext) {
      const prefetchTxt =
        listenDrill === "sentence" && afterNext.exampleJp
          ? afterNext.exampleJp
          : afterNext.reading || afterNext.word;
      void prefetchJapaneseSpeech(prefetchTxt);
    }

    if (autoPlayNext && upcomingItem) {
      void playListenPrompt(upcomingItem);
    }
  };

  const handleCheckDictation = () => {
    if (!currentListenItem || dictationResult) return;
    const norm = (s: string) =>
      s
        .trim()
        .toLowerCase()
        .replace(/[「」\s・。、！？\-~]/g, "");
    const userRaw = norm(dictationText);
    const userKana = norm(convertToHiragana(dictationText));
    const ansWord = norm(currentListenItem.word);
    const ansReading = norm(currentListenItem.reading);
    const ansRomaji = norm(currentListenItem.romaji ?? "");

    const ok =
      Boolean(userRaw) &&
      (userRaw === ansReading ||
        userRaw === ansWord ||
        (ansRomaji && userRaw === ansRomaji) ||
        userKana === ansReading ||
        userKana === ansWord);

    setDictationResult(ok ? "correct" : "wrong");
    setListenScore((s) => ({
      correct: s.correct + (ok ? 1 : 0),
      total: s.total + 1,
    }));
    setListenStreak((prev) => {
      const next = ok ? prev + 1 : 0;
      setBestListenStreak((b) => Math.max(b, next));
      return next;
    });
  };

  // Load dialogues & reading passage for active lesson
  const { data: lessonDetailRes, isLoading: dialogueLoading } = useQuery({
    queryKey: ["listening-dialogue", activeLessonMeta?.slug, session?.accessToken],
    queryFn: () =>
      apiGet<LessonDetail>(
        `/lessons/${activeLessonMeta!.slug}`,
        session?.accessToken,
      ),
    enabled:
      Boolean(activeLessonMeta?.slug) &&
      (mode === "dialogue" || mode === "passage"),
  });

  const dialogueLines = lessonDetailRes?.data?.content?.dialogue ?? [];
  const dialogueScenes = lessonDetailRes?.data?.content?.dialogues;
  const lessonPassage = lessonDetailRes?.data?.content?.passage;

  // Load due SRS cards + keep offline snapshot synced cleanly
  const { data: srsRes, isLoading: srsLoading } = useQuery({
    queryKey: ["srs-due", session?.accessToken],
    queryFn: () =>
      apiGet<{
        cards: SrsCard[];
        stats: { dueCount: number; totalCards: number };
      }>("/srs/due?limit=30", session?.accessToken),
    enabled: Boolean(session?.accessToken) && mode === "srs",
  });

  useEffect(() => {
    if (srsRes?.data?.cards?.length) {
      saveSrsCardsSnapshot(srsRes.data.cards);
    }
  }, [srsRes?.data?.cards]);

  const offlineSnapshot = !srsRes?.data?.cards ? loadSrsCardsSnapshot() : null;
  const cards = srsRes?.data?.cards ?? offlineSnapshot?.cards ?? [];
  const srsStats = srsRes?.data?.stats;
  const currentCard = cards[queueIndex];

  const advanceAfterReview = useCallback(
    (quality: Sm2Quality, offlineSaved: boolean) => {
      recordReview(quality >= 3);
      if (offlineSaved) {
        setOfflineNotice(
          "Đang ngoại tuyến: kết quả ôn FSRS đã lưu tạm và sẽ tự đồng bộ khi có mạng!",
        );
      } else {
        setOfflineNotice(null);
      }
      if (queueIndex + 1 < cards.length) {
        setQueueIndex((i) => i + 1);
      } else {
        setQueueIndex(0);
        if (!offlineSaved) {
          queryClient.invalidateQueries({ queryKey: ["srs-due"] });
        }
      }
    },
    [cards.length, queryClient, queueIndex, recordReview],
  );

  const reviewMutation = useMutation({
    mutationFn: ({
      vocabId,
      quality,
    }: {
      vocabId: string;
      quality: Sm2Quality;
    }) => apiPost("/srs/review", { vocabId, quality }, session?.accessToken),
    onSuccess: (_res, variables) => {
      advanceAfterReview(variables.quality, false);
    },
    onError: (_err, variables) => {
      enqueueSrsReview(variables.vocabId, variables.quality);
      advanceAfterReview(variables.quality, true);
    },
  });

  const enrollMutation = useMutation({
    mutationFn: (lessonId: string) =>
      apiPost<{ enrolled: number }>(
        `/srs/enroll/${lessonId}`,
        {},
        session?.accessToken,
      ),
    onSuccess: (res) => {
      setEnrollMsg(
        `Đã nạp ${res.data.enrolled} từ vựng của Bài ${String(selectedLessonOrder).padStart(2, "0")} vào lịch ôn tập SRS!`,
      );
      setQueueIndex(0);
      queryClient.invalidateQueries({ queryKey: ["srs-due"] });
    },
  });

  const handleRate = useCallback(
    (quality: Sm2Quality) => {
      if (!currentCard || reviewMutation.isPending) return;
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        enqueueSrsReview(currentCard.vocabId, quality);
        advanceAfterReview(quality, true);
        return;
      }
      reviewMutation.mutate({ vocabId: currentCard.vocabId, quality });
    },
    [advanceAfterReview, currentCard, reviewMutation],
  );

  useEffect(() => {
    if (mode !== "srs") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentCard) return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped(!isFlipped);
      } else if (isFlipped) {
        if (e.key === "1") handleRate(0);
        if (e.key === "2") handleRate(3);
        if (e.key === "3") handleRate(4);
        if (e.key === "4") handleRate(5);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, currentCard, isFlipped, setFlipped, handleRate]);

  const handleSelectLesson = (orderNum: number) => {
    setSelectedLessonOrder(orderNum);
    setListenIdx(0);
    setListenSelected(null);
    setDictationText("");
    setDictationResult(null);
    setShowDictationHint(false);
    setEnrollMsg(null);
  };

  const handleLevelSwitch = (lvl: JlptLevel) => {
    setSelectedLevel(lvl);
    const firstOrder = JLPT_LEVEL_FIRST_LESSON[lvl] ?? 1;
    handleSelectLesson(firstOrder);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Asagi Peacock Teal Acoustic & SRS Studio Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-[#0f766e]/40 bg-gradient-to-br from-[#0a363c] via-[#0e5a61] to-[#0f7e82] p-5 text-white shadow-[0_22px_50px_rgba(10,54,60,0.34)] sm:p-7">
        <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-14 h-52 w-52 rounded-full bg-[#5eead4]/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-10 h-44 w-44 rounded-full bg-[#2dd4bf]/15 blur-2xl"
        />

        <div className="relative z-10 grid items-center gap-5 lg:grid-cols-12">
          <div className="flex items-start gap-3.5 sm:items-center lg:col-span-7">
            <div className="hidden shrink-0 rounded-2xl border border-white/25 bg-white/12 p-1.5 backdrop-blur-xs sm:block">
              <HaruSticker id="shiba" size="md" />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <HankoSeal kanji="聴" label="ÂM THANH & FSRS" tone="ivory" size="sm" />
                <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/12 px-3 py-1 text-xs font-bold text-[#ccfbf1]">
                  <Headphones className="h-3.5 w-3.5 text-[#5eead4]" />
                  80 BÀI N5 → N1
                </span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Luyện nghe tiếng Nhật &amp; Flashcard SRS
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#dafbf6]">
                Luyện phản xạ nghe từ vựng – hội thoại trọn bộ 80 bài N5 → N1 và
                ôn tập trí nhớ thông minh FSRS.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: "5 phòng", label: "Nghe · Đọc · SRS" },
                { val: "Neural", label: "Giọng bản xứ" },
                { val: "FSRS", label: "Nhắc ôn thông minh" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/20 bg-white/10 px-3 py-2.5 text-center backdrop-blur-xs"
                >
                  <div className="text-sm font-extrabold text-[#ccfbf1] sm:text-base">
                    {stat.val}
                  </div>
                  <div className="text-[11px] font-medium text-white/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="inline-flex flex-wrap rounded-2xl border border-white/25 bg-black/15 p-1 backdrop-blur-xs">
              {ALL_JLPT_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleLevelSwitch(lvl)}
                  className={cn(
                    "rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition cursor-pointer",
                    selectedLevel === lvl
                      ? "bg-[#f0fdfa] text-[#115e59] shadow-sm"
                      : "text-[#ccfbf1] hover:bg-white/10 hover:text-white",
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Multi-color Mode Switcher + Lesson Picker */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#cbe8e3] bg-[#f4fbfa] p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
          {[
            {
              id: "listen",
              label: "Luyện nghe phản xạ",
              icon: Headphones,
              proOnly: false,
              activeCls: "bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white shadow-sm",
              iconCls: "text-[#0d9488]",
            },
            {
              id: "ai-listen",
              label: "AI Sinh Bài Nghe (100% 日本語)",
              icon: Sparkles,
              proOnly: true,
              activeCls: "bg-gradient-to-r from-[#d97706] to-[#b45309] text-white shadow-sm",
              iconCls: "text-[#d97706]",
            },
            {
              id: "dialogue",
              label: "Nghe Hội thoại",
              icon: MessageCircle,
              proOnly: false,
              activeCls: "bg-gradient-to-r from-[#e11d48] to-[#be185d] text-white shadow-sm",
              iconCls: "text-[#e11d48]",
            },
            {
              id: "passage",
              label: "Nghe Bài văn (読解)",
              icon: BookOpenText,
              proOnly: false,
              activeCls: "bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white shadow-sm",
              iconCls: "text-[#2563eb]",
            },
            {
              id: "srs",
              label: "Flashcard FSRS",
              icon: Layers,
              proOnly: false,
              activeCls: "bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-sm",
              iconCls: "text-[#7c3aed]",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as typeof mode)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold whitespace-nowrap transition cursor-pointer",
                mode === tab.id
                  ? tab.activeCls
                  : tab.proOnly
                    ? "border border-[#e7d09c] bg-[#fffaf0] text-[#4d3c16] hover:bg-[#fef3d6]"
                    : "border border-[#cfe5e1] bg-white text-[#2e4441] hover:border-[#14b8a6]/55 hover:bg-white",
              )}
            >
              <tab.icon
                className={cn(
                  "h-4 w-4",
                  mode === tab.id ? "text-white" : tab.iconCls,
                )}
              />
              {tab.label}
              {tab.proOnly && (
                <span
                  className={cn(
                    "ml-0.5 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase",
                    mode === tab.id
                      ? "bg-white/20 text-[#fef3c7]"
                      : "bg-[#b58939]/15 text-[#8a6219]",
                  )}
                >
                  {isPro ? (
                    <Crown className="h-3 w-3" />
                  ) : (
                    <Lock className="h-3 w-3" />
                  )}
                  PRO
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
          <span className="text-xs font-extrabold text-[#0f5952]">Chọn bài:</span>
          <LessonDropdown3D
            pigment="teal"
            orders={
              levelLessons.length > 0
                ? levelLessons.map((l) => l.order)
                : selectedLevel === "N5"
                  ? Array.from({ length: 25 }, (_, i) => i + 1)
                  : selectedLevel === "N4"
                    ? Array.from({ length: 25 }, (_, i) => i + 26)
                    : selectedLevel === "N3"
                      ? Array.from({ length: 10 }, (_, i) => i + 51)
                      : selectedLevel === "N2"
                        ? Array.from({ length: 10 }, (_, i) => i + 61)
                        : Array.from({ length: 10 }, (_, i) => i + 71)
            }
            selectedOrder={selectedLessonOrder}
            levelLabel={selectedLevel}
            onSelectOrder={handleSelectLesson}
          />
        </div>
      </div>

      {/* MODE 1: LISTENING QUIZ */}
      {mode === "ai-listen" && <AiListeningStudio />}

      {mode === "listen" && (
        <div className="space-y-4">
          {/* Listening Drill Type & Speed Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#c6e7e1] bg-[#f4fbfa] p-3">
            <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto">
              {[
                { id: "vocab", label: "Nghe Từ vựng", icon: Headphones },
                {
                  id: "sentence",
                  label: `Nghe Câu ví dụ (${sentencePool.length})`,
                  icon: MessageCircle,
                },
                { id: "dictation", label: "Nghe & Chép lại", icon: Keyboard },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setListenDrill(d.id as typeof listenDrill);
                    setListenIdx(0);
                    setListenSelected(null);
                    setDictationText("");
                    setDictationResult(null);
                    setShowDictationHint(false);
                  }}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold whitespace-nowrap transition cursor-pointer",
                    listenDrill === d.id
                      ? "border-b-[3px] border-[#0f5952] bg-gradient-to-b from-[#14b8a6] to-[#0d9488] text-white shadow-xs"
                      : "border border-[#cbe8e3] bg-white text-[#0f5952] hover:bg-[#e6f7f4]",
                  )}
                >
                  <d.icon className="h-3.5 w-3.5" />
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0f5952]">
                <Gauge className="h-3.5 w-3.5 text-[#0d9488]" />
              </span>
              {[
                { v: 0.72, l: "0.7x" },
                { v: 0.95, l: "1.0x" },
                { v: 1.15, l: "1.15x" },
              ].map((sp) => (
                <button
                  key={sp.v}
                  type="button"
                  onClick={() => setListenSpeed(sp.v)}
                  className={cn(
                    "rounded-lg px-2 py-1 text-[11px] font-extrabold transition cursor-pointer",
                    listenSpeed === sp.v
                      ? "bg-[#0d9488] text-white"
                      : "border border-[#cbe8e3] bg-white text-[#3c605c]",
                  )}
                >
                  {sp.l}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAutoPlayNext((p) => !p)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-[11px] font-extrabold transition cursor-pointer",
                  autoPlayNext
                    ? "border-[#5eead4] bg-[#ccfbf1] text-[#0f5952]"
                    : "border-[#d8e6e3] bg-white text-[#7a827b]",
                )}
              >
                {autoPlayNext ? "Tự phát: Bật" : "Tự phát: Tắt"}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-[#99f6e4] bg-[#ccfbf1] text-[#0f5952]">
                Bài {String(selectedLessonOrder).padStart(2, "0")} ·{" "}
                {activeListenPool.length} câu
              </Badge>
              <Badge variant="secondary">
                Đúng: {listenScore.correct} / {listenScore.total}
              </Badge>
              {listenStreak > 0 && (
                <Badge variant="warning" className="gap-1">
                  <Flame className="h-3 w-3" /> Chuỗi {listenStreak} (Kỷ lục{" "}
                  {bestListenStreak})
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setHidePromptText((p) => !p)}
              >
                {hidePromptText ? (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Hiện chữ Nhật
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Ẩn chữ (Nghe thuần)
                  </>
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setListenIdx(0);
                  setListenSelected(null);
                  setDictationText("");
                  setDictationResult(null);
                  setListenScore({ correct: 0, total: 0 });
                  setListenStreak(0);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" /> Làm lại
              </Button>
            </div>
          </div>

          {isLessonProLocked ? (
            <Card className="border-[#e2dac8] bg-[#f4efe2]/65">
              <CardContent className="space-y-3 p-8 text-center">
                <Badge variant="warning">HARU PRO</Badge>
                <h2 className="text-lg font-bold text-[#1c241e]">
                  Luyện nghe Bài {String(selectedLessonOrder).padStart(2, "0")} thuộc gói Haru Pro
                </h2>
                <p className="text-xs text-[#586059]">
                  Tài khoản Miễn phí học đầy đủ Bài 01–03. Nâng cấp Haru Pro để mở khóa luyện nghe toàn bộ 80 bài N5 → N1!
                </p>
                <Link href="/pricing">
                  <Button>Nâng cấp Haru Pro →</Button>
                </Link>
              </CardContent>
            </Card>
          ) : vocabLoading ? (
            <Card>
              <CardContent className="p-10 text-center text-sm text-[#666e67]">
                Đang tải audio &amp; từ vựng Bài {String(selectedLessonOrder).padStart(2, "0")}...
              </CardContent>
            </Card>
          ) : !currentListenItem ? (
            <Card>
              <CardContent className="p-10 text-center text-sm text-[#666e67]">
                Chưa có dữ liệu từ vựng cho bài này.
              </CardContent>
            </Card>
          ) : (
            <Card className="rounded-3xl border-2 border-b-[5px] border-[#bce3dc] border-b-[#7ec4b7] bg-gradient-to-b from-[#fcfffe] to-[#f2fbf9] shadow-[0_18px_40px_-20px_rgba(15,118,110,0.28)]">
              <CardContent className="space-y-5 p-5 sm:p-8">
                {/* Progress Strip */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-extrabold tracking-wider text-[#0f5952] uppercase">
                    <span>
                      Câu {listenIdx + 1} / {activeListenPool.length} ·{" "}
                      {listenDrill === "dictation"
                        ? "Nghe và gõ lại Kana / Romaji"
                        : listenDrill === "sentence"
                          ? "Nghe cả câu và chọn nghĩa"
                          : "Nghe từ và chọn nghĩa đúng"}
                    </span>
                    {nextListenItem && <span>Tự tải trước câu kế</span>}
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#daf2ee]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0d9488] to-[#06b6d4] transition-all duration-300"
                      style={{
                        width: `${((listenIdx + 1) / Math.max(1, activeListenPool.length)) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-4 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button
                      size="lg"
                      onClick={() => {
                        void playListenPrompt(currentListenItem);
                        if (nextListenItem) {
                          const prefetchTxt =
                            listenDrill === "sentence" && nextListenItem.exampleJp
                              ? nextListenItem.exampleJp
                              : nextListenItem.reading || nextListenItem.word;
                          void prefetchJapaneseSpeech(prefetchTxt);
                        }
                      }}
                      className="rounded-2xl border-0 border-b-[4px] border-[#0f5952] bg-gradient-to-b from-[#14b8a6] to-[#0d9488] px-6 text-white shadow-[0_12px_24px_-10px_rgba(13,148,136,0.55)] transition hover:-translate-y-0.5 hover:from-[#0d9488] hover:to-[#0f766e] active:translate-y-[2px] active:border-b-[2px]"
                    >
                      <Volume2
                        className={cn(
                          "h-5 w-5",
                          audioPlaying && "animate-pulse text-[#ccfbf1]",
                        )}
                      />
                      {audioPlaying ? "Đang phát..." : "Phát âm thanh"}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => void playListenPrompt(currentListenItem, 0.68)}
                      className="rounded-2xl border-2 border-b-[4px] border-[#bce3dc] border-b-[#8cc9be] bg-white text-[#0f5952] hover:bg-[#f0fdfa] active:translate-y-[2px] active:border-b-[2px]"
                    >
                      Nghe chậm (0.7x)
                    </Button>
                  </div>

                  {!hidePromptText ||
                  listenSelected ||
                  dictationResult ? (
                    <div className="w-full max-w-lg rounded-2xl bg-[#fbfaf7] px-5 py-3.5">
                      <div className="text-2xl font-bold text-[#1c241e] sm:text-3xl">
                        {listenDrill === "sentence" && currentListenItem.exampleJp
                          ? currentListenItem.exampleJp
                          : currentListenItem.word}
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#2b5d44]">
                        {currentListenItem.reading}
                        {currentListenItem.romaji
                          ? ` · ${currentListenItem.romaji}`
                          : ""}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-[#d6e2d3] bg-[#fbfaf7] px-6 py-4 text-xs text-[#666e67]">
                      Đang bật chế độ Nghe thuần — Tập trung lắng nghe âm thanh để rèn phản xạ tai!
                    </div>
                  )}
                </div>

                {/* Either 4-choice quiz OR Interactive Kana/Romaji Dictation */}
                {listenDrill === "dictation" ? (
                  <div className="mx-auto max-w-md space-y-3">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (dictationResult) {
                          handleAdvanceListen();
                        } else {
                          handleCheckDictation();
                        }
                      }}
                      className="space-y-2.5"
                    >
                      <input
                        type="text"
                        value={dictationText}
                        onChange={(e) => setDictationText(e.target.value)}
                        disabled={Boolean(dictationResult)}
                        placeholder="Gõ tiếng Nhật hoặc gõ Romaji (vd: watashi)..."
                        className="h-12 w-full rounded-2xl border-2 border-[#d6e2d3] bg-[#fbfaf7] px-4 text-center text-base font-bold text-[#1c241e] focus:border-[#2b5d44] focus:bg-white focus:outline-none"
                      />
                      {dictationText.trim() && !dictationResult && (
                        <div className="text-center text-xs text-[#526053]">
                          Kana tương ứng:{" "}
                          <strong className="text-[#2b5d44]">
                            {convertToHiragana(dictationText)}
                          </strong>
                        </div>
                      )}
                      {showDictationHint && !dictationResult && (
                        <div className="rounded-xl bg-[#f4efe2] px-3 py-2 text-center text-xs font-medium text-[#6e521b]">
                          💡 Gợi ý: Nghĩa là &ldquo;{currentListenItem.meaningVi}&rdquo; · Bắt đầu bằng 「
                          {(currentListenItem.reading || currentListenItem.word).slice(0, 1)}」 (
                          {(currentListenItem.reading || currentListenItem.word).length} ký tự)
                        </div>
                      )}
                      {!dictationResult && (
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setShowDictationHint(true)}
                            className="shrink-0"
                          >
                            Gợi ý
                          </Button>
                          <Button
                            type="submit"
                            disabled={!dictationText.trim()}
                            className="flex-1"
                          >
                            Kiểm tra chính tả
                          </Button>
                        </div>
                      )}
                    </form>

                    {dictationResult && (
                      <div className="space-y-3 rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/60 p-4 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 font-bold">
                            {dictationResult === "correct" ? (
                              <span className="inline-flex items-center gap-1 text-[#2b5d44]">
                                <CheckCircle2 className="h-4 w-4" /> Viết chuẩn xác!
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-red-600">
                                <XCircle className="h-4 w-4" /> Đáp án đúng:{" "}
                                {currentListenItem.reading} ({currentListenItem.word})
                              </span>
                            )}
                          </div>
                          <Button size="sm" onClick={handleAdvanceListen}>
                            Tiếp theo →
                          </Button>
                        </div>
                        <div className="text-[#526053]">
                          Nghĩa: <strong>{currentListenItem.meaningVi}</strong>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      {listenOptions.map((opt, optIdx) => {
                        const targetMeaning =
                          listenDrill === "sentence"
                            ? currentListenItem.exampleVi ??
                              currentListenItem.meaningVi
                            : currentListenItem.meaningVi;
                        const isChosen = listenSelected === opt;
                        const isRight = opt === targetMeaning;
                        const letter = ["A", "B", "C", "D"][optIdx] ?? String(optIdx + 1);
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(listenSelected)}
                            onClick={() => {
                              setListenSelected(opt);
                              setListenScore((s) => ({
                                correct: s.correct + (isRight ? 1 : 0),
                                total: s.total + 1,
                              }));
                              setListenStreak((prev) => {
                                const next = isRight ? prev + 1 : 0;
                                setBestListenStreak((b) => Math.max(b, next));
                                return next;
                              });
                            }}
                            className={cn(
                              "group flex items-center gap-3 rounded-2xl border-2 border-b-[4px] p-4 text-left text-sm font-bold transition-all duration-150 cursor-pointer",
                              "shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]",
                              !listenSelected &&
                                "hover:-translate-y-0.5 hover:[transform:perspective(750px)_rotateX(3deg)] active:translate-y-[2px] active:border-b-[2px]",
                              listenSelected
                                ? isRight
                                  ? "border-[#0d9488] border-b-[#0f5952] bg-[#ccfbf1] text-[#0f5952]"
                                  : isChosen
                                    ? "border-red-400 border-b-red-600 bg-red-50 text-red-700"
                                    : "border-[#d8e6e3] bg-white opacity-60"
                                : "border-[#bfe3dc] border-b-[#8cc9be] bg-white text-[#18211a] hover:border-[#14b8a6] hover:bg-[#f0fdfa]",
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-xs font-black transition",
                                listenSelected
                                  ? isRight
                                    ? "border-[#0f766e] bg-[#0d9488] text-white"
                                    : isChosen
                                      ? "border-red-500 bg-red-500 text-white"
                                      : "border-[#d8e6e3] bg-[#f4f7f6] text-[#7a827b]"
                                  : "border-[#99f6e4] bg-[#e6faf6] text-[#0f766e] group-hover:bg-[#0d9488] group-hover:text-white",
                              )}
                            >
                              {letter}
                            </span>
                            <span className="flex-1">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {listenSelected && (
                      <div className="space-y-3 rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/60 p-4 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 font-bold">
                            {listenSelected ===
                            (listenDrill === "sentence"
                              ? currentListenItem.exampleVi ??
                                currentListenItem.meaningVi
                              : currentListenItem.meaningVi) ? (
                              <span className="inline-flex items-center gap-1 text-[#2b5d44]">
                                <CheckCircle2 className="h-4 w-4" /> Chính xác!
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-red-600">
                                <XCircle className="h-4 w-4" /> Chưa đúng · Đáp
                                án:{" "}
                                {listenDrill === "sentence"
                                  ? currentListenItem.exampleVi ??
                                    currentListenItem.meaningVi
                                  : currentListenItem.meaningVi}
                              </span>
                            )}
                          </div>
                          <Button size="sm" onClick={handleAdvanceListen}>
                            Từ tiếp theo →
                          </Button>
                        </div>
                        {currentListenItem.exampleJp && (
                          <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-3">
                            <div>
                              <div className="font-bold text-[#1c241e]">
                                {currentListenItem.exampleJp}
                              </div>
                              <div className="text-[#666e67]">
                                {currentListenItem.exampleVi}
                              </div>
                            </div>
                            <SpeakButton text={currentListenItem.exampleJp} />
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* MODE 2 & 3: DIALOGUE SHADOWING (MULTI-SCENE) & FULL PASSAGE */}
      {(mode === "dialogue" || mode === "passage") && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-[#526053]">
              {mode === "dialogue"
                ? `Bài ${String(selectedLessonOrder).padStart(2, "0")} · 3 tình huống hội thoại thực tế với giọng đọc tự nhiên`
                : `Bài ${String(selectedLessonOrder).padStart(2, "0")} · Nghe trọn vẹn cả bài văn đọc hiểu tiếng Nhật`}
            </div>
            {activeLessonMeta && (
              <Link
                href={`/lessons/${activeLessonMeta.slug}`}
                className="text-xs font-semibold text-[#2b5d44] hover:underline"
              >
                Mở Bài {String(selectedLessonOrder).padStart(2, "0")} →
              </Link>
            )}
          </div>

          {dialogueLoading ? (
            <Card>
              <CardContent className="p-10 text-center text-sm text-[#666e67]">
                Đang tải hội thoại & bài văn nghe hiểu...
              </CardContent>
            </Card>
          ) : lessonDetailRes?.data?.locked ? (
            <Card className="border-[#e2dac8] bg-[#f4efe2]/65">
              <CardContent className="space-y-3 p-8 text-center">
                <Badge variant="warning">HARU PRO</Badge>
                <h2 className="text-lg font-bold text-[#1c241e]">
                  Nội dung nghe Bài {String(selectedLessonOrder).padStart(2, "0")} thuộc gói Pro
                </h2>
                <p className="text-xs text-[#586059]">
                  Nâng cấp Haru Pro để luyện nghe 3 đoạn hội thoại &amp; bài văn đọc hiểu cho toàn bộ 80 bài N5 → N1.
                </p>
                <Link href="/pricing">
                  <Button>Nâng cấp Haru Pro →</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <LessonAudioStudio
              dialogue={dialogueLines}
              dialogues={dialogueScenes}
              passage={lessonPassage}
              mode={mode === "passage" ? "passage" : "dialogue"}
            />
          )}
        </div>
      )}

      {/* MODE 3: SRS SM-2 FLASHCARD */}
      {mode === "srs" && (
        <div className="space-y-5">
          {status === "unauthenticated" ? (
            <Card>
              <CardContent className="space-y-4 p-8 text-center">
                <BrainCircuit className="mx-auto h-12 w-12 text-[#2b5d44]" />
                <h2 className="text-xl font-bold text-[#1c241e]">
                  Đăng nhập để lưu lịch ôn tập Flashcard SRS
                </h2>
                <p className="mx-auto max-w-md text-sm text-[#666e67]">
                  Thuật toán SM-2 cá nhân hóa thời điểm lặp lại (1 ngày, 3 ngày, 7 ngày...) và tính chuỗi streak cho riêng bạn. Bạn vẫn có thể luyện nghe không giới hạn ở 2 tab bên cạnh!
                </p>
                <div className="flex justify-center gap-3">
                  <Link href="/login">
                    <Button>Đăng nhập ngay</Button>
                  </Link>
                  <Button variant="outline" onClick={() => setMode("listen")}>
                    Quay lại Luyện nghe
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6e2d3] bg-[#e9f0e7]/65 p-4">
                <div className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#2b5d44]">
                    Nạp thêm từ vựng vào bộ thẻ SRS cá nhân
                  </div>
                  <div className="text-[#526053]">
                    Đang chọn: Bài {String(selectedLessonOrder).padStart(2, "0")} · Tổng{" "}
                    {srsStats?.totalCards ?? 0} thẻ trong kho ({srsStats?.dueCount ?? 0} thẻ đến hạn)
                  </div>
                </div>
                {isLessonProLocked ? (
                  <Link href="/pricing">
                    <Button size="sm" variant="outline">
                      Mở khóa Pro để nạp Bài{" "}
                      {String(selectedLessonOrder).padStart(2, "0")}
                    </Button>
                  </Link>
                ) : (
                  <Button
                    size="sm"
                    disabled={!activeLessonMeta || enrollMutation.isPending}
                    onClick={() =>
                      activeLessonMeta && enrollMutation.mutate(activeLessonMeta.id)
                    }
                  >
                    <PlusCircle className="h-4 w-4" />
                    {enrollMutation.isPending
                      ? "Đang nạp..."
                      : `Nạp Bài ${String(selectedLessonOrder).padStart(2, "0")} vào SRS`}
                  </Button>
                )}
              </div>

              {enrollMsg && (
                <div className="rounded-xl border border-[#cfe0cb] bg-[#e9f0e7] px-4 py-2.5 text-xs font-semibold text-[#2b5d44]">
                  {enrollMsg}
                </div>
              )}

              {offlineNotice && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
                  {offlineNotice}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    Cần ôn: {Math.max(0, cards.length - queueIndex)} thẻ
                  </Badge>
                  <Badge variant="primary">
                    Phiên này: {reviewedToday} ({correctToday} đúng)
                  </Badge>
                </div>
                <Button variant="outline" size="sm" onClick={toggleFurigana}>
                  {showFurigana ? "Ẩn Furigana" : "Hiện Furigana"}
                </Button>
              </div>

              {srsLoading ? (
                <Card>
                  <CardContent className="p-12 text-center text-sm text-[#666e67]">
                    Đang tải thẻ đến hạn ôn tập...
                  </CardContent>
                </Card>
              ) : !currentCard ? (
                <Card>
                  <CardContent className="space-y-4 p-12 text-center">
                    <Sparkles className="mx-auto h-12 w-12 text-[#2b5d44]" />
                    <h2 className="text-xl font-bold text-[#1c241e]">
                      Bạn đã hoàn thành hết thẻ đến hạn hôm nay!
                    </h2>
                    <p className="text-sm text-[#666e67]">
                      Hãy chọn bài ở menu phía trên và bấm &ldquo;Nạp vào SRS&rdquo; để thêm từ mới, hoặc chuyển sang tab Nghe & Chọn nghĩa.
                    </p>
                    <Button onClick={() => setMode("listen")}>
                      Luyện nghe từ vựng ngay
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${currentCard.id}-${isFlipped ? "back" : "front"}`}
                      initial={{ rotateY: 85, opacity: 0.4 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: -85, opacity: 0.4 }}
                      transition={{ duration: 0.22 }}
                    >
                      <Card
                        className="min-h-[300px] cursor-pointer border-2 border-[#e6e4db] bg-white transition hover:border-[#2b5d44]/40"
                        onClick={() => setFlipped(!isFlipped)}
                      >
                        <CardContent className="flex min-h-[265px] flex-col items-center justify-between p-5 text-center sm:min-h-[300px] sm:p-8">
                          <div className="flex w-full items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Badge variant="primary">
                                {currentCard.vocabulary.level}
                              </Badge>
                              <Badge variant="secondary" className="text-[10px]">
                                FSRS · Ổn định{" "}
                                {Number(currentCard.stability ?? 1).toFixed(1)}d · Khó{" "}
                                {Number(currentCard.difficulty ?? 5).toFixed(1)}/10
                              </Badge>
                            </div>
                            <SpeakButton
                              text={
                                currentCard.vocabulary.reading ||
                                currentCard.vocabulary.word
                              }
                              size="md"
                            />
                          </div>

                          {!isFlipped ? (
                            <div className="my-auto space-y-3">
                              <div className="text-4xl font-bold tracking-wide break-words text-[#1c241e] sm:text-6xl">
                                {currentCard.vocabulary.word}
                              </div>
                              {showFurigana && (
                                <div className="flex flex-col items-center gap-2">
                                  <div className="text-xl font-medium text-[#2b5d44]">
                                    {currentCard.vocabulary.reading}
                                  </div>
                                  <PitchAccentBadge
                                    reading={currentCard.vocabulary.reading}
                                    pitchPattern={currentCard.vocabulary.pitchPattern}
                                    compact
                                  />
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="my-auto space-y-3">
                              <div className="text-3xl font-bold text-[#1c241e]">
                                {currentCard.vocabulary.word}{" "}
                                <span className="text-xl font-normal text-[#2b5d44]">
                                  ({currentCard.vocabulary.reading})
                                </span>
                              </div>
                              <div className="flex justify-center">
                                <PitchAccentBadge
                                  reading={currentCard.vocabulary.reading}
                                  pitchPattern={currentCard.vocabulary.pitchPattern}
                                />
                              </div>
                              {currentCard.vocabulary.sinoVi && (
                                <div className="text-xs font-semibold tracking-wider text-[#9b7022] uppercase">
                                  Hán-Việt: {currentCard.vocabulary.sinoVi}
                                </div>
                              )}
                              <div className="text-2xl font-bold text-[#2b5d44]">
                                {currentCard.vocabulary.meaningVi}
                              </div>
                              {currentCard.vocabulary.exampleJp && (
                                <div className="mx-auto max-w-md rounded-xl bg-[#fbfaf7] p-3 text-sm">
                                  <div className="font-medium text-[#1c241e]">
                                    {currentCard.vocabulary.exampleJp}
                                  </div>
                                  <div className="text-xs text-[#666e67]">
                                    {currentCard.vocabulary.exampleVi}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="flex items-center gap-1.5 text-xs text-[#7a827b]">
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>
                              Bấm vào thẻ hoặc phím Space để lật mặt{" "}
                              {isFlipped ? "trước" : "sau"}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </AnimatePresence>

                  {isFlipped && (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                      {RATINGS.map((r) => {
                        const nextDays = previewFsrsIntervalDays(
                          currentCard,
                          r.quality,
                        );
                        return (
                          <button
                            key={r.quality}
                            type="button"
                            disabled={reviewMutation.isPending}
                            onClick={() => handleRate(r.quality)}
                            className={`flex min-h-12 flex-col items-center justify-center rounded-xl border p-3 transition cursor-pointer ${r.color}`}
                          >
                            <span className="text-sm font-bold">
                              {r.label} ({r.keyHint})
                            </span>
                            <span className="text-xs opacity-80">
                              {formatIntervalLabel(nextDays)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
