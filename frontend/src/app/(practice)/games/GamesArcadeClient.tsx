"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense, useCallback, useState, useSyncExternalStore } from "react";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  BookOpen,
  Box,
  Crosshair,
  Footprints,
  Gamepad2,
  Grid2x2,
  Headphones,
  Layers,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { SearchParamsSync } from "@/components/common/SearchParamsSync";
import { apiGet } from "@/lib/api-client";
import { ALL_JLPT_LEVELS, JLPT_LEVEL_FIRST_LESSON } from "@/lib/curriculum-meta";
import {
  isGameSfxMuted,
  playGameSfx,
  setGameSfxMuted,
} from "@/lib/game-sfx";
import type { ApiEnvelope, Grammar, JlptLevel, Vocabulary } from "@/types";
import { cn } from "@/lib/utils";

const SpeedRushGame = dynamic(
  () => import("@/components/games/MatsuriGames").then((m) => m.SpeedRushGame),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[360px] animate-pulse rounded-lg border border-[#e2dcd0] bg-white" />
    ),
  },
);

const AudioCatchGame = dynamic(
  () => import("@/components/games/MatsuriGames").then((m) => m.AudioCatchGame),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[360px] animate-pulse rounded-lg border border-[#e2dcd0] bg-white" />
    ),
  },
);

const SentenceBridgeGame = dynamic(
  () =>
    import("@/components/games/MatsuriGames").then((m) => m.SentenceBridgeGame),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[360px] animate-pulse rounded-lg border border-[#e2dcd0] bg-white" />
    ),
  },
);

const KanaDojoGame = dynamic(
  () => import("@/components/games/MatsuriGames").then((m) => m.KanaDojoGame),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[320px] animate-pulse rounded-lg border border-[#e2dcd0] bg-white" />
    ),
  },
);

const VocabGames = dynamic(
  () =>
    import("@/components/vocabulary/VocabGames").then((m) => m.VocabGames),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[360px] animate-pulse rounded-lg border border-[#e2dcd0] bg-white" />
    ),
  },
);

const LanternShooter3DGame = dynamic(
  () =>
    import("@/components/games/LanternShooter3DGame").then(
      (m) => m.LanternShooter3DGame,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[420px] animate-pulse rounded-lg border border-[#e2dcd0] bg-[#0f1829]/15" />
    ),
  },
);

const VocabStackTower3DGame = dynamic(
  () =>
    import("@/components/games/VocabStackTower3DGame").then(
      (m) => m.VocabStackTower3DGame,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[420px] animate-pulse rounded-lg border border-[#e2dcd0] bg-[#f6f1e4]" />
    ),
  },
);

const ToriiGateRunner3DGame = dynamic(
  () =>
    import("@/components/games/ToriiGateRunner3DGame").then(
      (m) => m.ToriiGateRunner3DGame,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[420px] animate-pulse rounded-lg border border-[#e2dcd0] bg-[#f4ead5]" />
    ),
  },
);

type GameMode =
  | "rush"
  | "audio"
  | "sentence"
  | "arena3d"
  | "kana"
  | "lantern3d"
  | "stack3d"
  | "runner3d";

const GAME_MODES: {
  id: GameMode;
  title: string;
  jp: string;
  desc: string;
  icon: typeof Zap;
  accent: string;
  is3d?: boolean;
}[] = [
  {
    id: "lantern3d",
    title: "Lồng đèn 3D Kyoto",
    jp: "灯 3D",
    desc: "Gõ & bắn lồng đèn WebGL",
    icon: Crosshair,
    accent: "text-[#c9372c]",
    is3d: true,
  },
  {
    id: "stack3d",
    title: "Tháp Khối 3D Vật lý",
    jp: "塔 3D",
    desc: "Xếp tháp & cắt khối Cannon-es",
    icon: Layers,
    accent: "text-[#1e6b52]",
    is3d: true,
  },
  {
    id: "runner3d",
    title: "Đấu trường Cổng 3D",
    jp: "鳥居 3D",
    desc: "Chạy chọn cổng trợ từ/nghĩa",
    icon: Footprints,
    accent: "text-[#b8872f]",
    is3d: true,
  },
  {
    id: "arena3d",
    title: "Thẻ 3D & Kanji Cube",
    jp: "立体",
    desc: "Lật cặp 3D & Gõ phím Kana",
    icon: Box,
    accent: "text-[#9f7944]",
    is3d: true,
  },
  {
    id: "rush",
    title: "Săn chữ tốc độ",
    jp: "速答",
    desc: "45s phản xạ combo x2/x3",
    icon: Zap,
    accent: "text-[#c9372c]",
  },
  {
    id: "audio",
    title: "Nghe & Bắt chữ",
    jp: "聴解",
    desc: "Nghe chuẩn Tokyo chọn thẻ",
    icon: Headphones,
    accent: "text-[#1e6b52]",
  },
  {
    id: "sentence",
    title: "Ghép câu trợ từ",
    jp: "文法",
    desc: "Sắp xếp thẻ thành câu đúng",
    icon: Sparkles,
    accent: "text-[#1f3a5f]",
  },
  {
    id: "kana",
    title: "Dojo Kana 46 chữ",
    jp: "仮名",
    desc: "Hiragana & Katakana nhập môn",
    icon: Grid2x2,
    accent: "text-[#d44d73]",
  },
];

const STARTER_VOCAB_FALLBACK: Vocabulary[] = [
  {
    id: "g-fallback-1",
    word: "日本語",
    reading: "にほんご",
    romaji: "nihongo",
    sinoVi: "NHẬT BẢN NGỮ",
    meaningVi: "tiếng Nhật",
    exampleJp: "毎日日本語を勉強します。",
    exampleVi: "Tôi học tiếng Nhật mỗi ngày.",
    audioUrl: null,
    level: "N5",
    lessonId: null,
  },
  {
    id: "g-fallback-2",
    word: "桜",
    reading: "さくら",
    romaji: "sakura",
    sinoVi: "ANH",
    meaningVi: "hoa anh đào",
    exampleJp: "春に桜が咲きます。",
    exampleVi: "Mùa xuân hoa anh đào nở.",
    audioUrl: null,
    level: "N5",
    lessonId: null,
  },
  {
    id: "g-fallback-3",
    word: "図書館",
    reading: "としょかん",
    romaji: "toshokan",
    sinoVi: "ĐỒ THƯ QUÁN",
    meaningVi: "thư viện",
    exampleJp: "図書館で本を読みます。",
    exampleVi: "Tôi đọc sách ở thư viện.",
    audioUrl: null,
    level: "N5",
    lessonId: null,
  },
  {
    id: "g-fallback-4",
    word: "約束",
    reading: "やくそく",
    romaji: "yakusoku",
    sinoVi: "ƯỚC THÚC",
    meaningVi: "lời hứa, cuộc hẹn",
    exampleJp: "友達と約束をしました。",
    exampleVi: "Tôi đã hẹn với bạn.",
    audioUrl: null,
    level: "N4",
    lessonId: null,
  },
  {
    id: "g-fallback-5",
    word: "新幹線",
    reading: "しんかんせん",
    romaji: "shinkansen",
    sinoVi: "TÂN CÁN TUYẾN",
    meaningVi: "tàu cao tốc Shinkansen",
    exampleJp: "新幹線で京都へ行きます。",
    exampleVi: "Tôi đi Kyoto bằng Shinkansen.",
    audioUrl: null,
    level: "N4",
    lessonId: null,
  },
  {
    id: "g-fallback-6",
    word: "頑張る",
    reading: "がんばる",
    romaji: "ganbaru",
    sinoVi: "NGOAN TRƯƠNG",
    meaningVi: "cố gắng, nỗ lực",
    exampleJp: "試験のために頑張ります。",
    exampleVi: "Tôi sẽ cố gắng vì kỳ thi.",
    audioUrl: null,
    level: "N4",
    lessonId: null,
  },
];

export function GamesArcadeClient({
  initialVocabulary,
  initialGrammar,
}: {
  initialVocabulary?: ApiEnvelope<Vocabulary[]> | null;
  initialGrammar?: ApiEnvelope<Grammar[]> | null;
}) {
  const { data: session } = useSession();
  const [mode, setMode] = useState<GameMode>("rush");
  const [manualLevel, setManualLevel] = useState<JlptLevel | null>(null);
  const level: JlptLevel = manualLevel ?? session?.user?.jlptLevel ?? "N5";
  const setLevel = (lvl: JlptLevel) => setManualLevel(lvl);
  const [sessionXp, setSessionXp] = useState(0);
  const sfxMuted = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => undefined;
      window.addEventListener("haru-sfx-updated", onStoreChange);
      window.addEventListener("storage", onStoreChange);
      return () => {
        window.removeEventListener("haru-sfx-updated", onStoreChange);
        window.removeEventListener("storage", onStoreChange);
      };
    },
    () => isGameSfxMuted(),
    () => false,
  );

  const syncFromParams = useCallback((params: URLSearchParams) => {
    const m = params.get("mode");
    if (
      m === "rush" ||
      m === "audio" ||
      m === "sentence" ||
      m === "arena3d" ||
      m === "kana" ||
      m === "lantern3d" ||
      m === "stack3d" ||
      m === "runner3d"
    ) {
      setMode(m);
    }
    const lvl = params.get("level");
    if (lvl && ALL_JLPT_LEVELS.includes(lvl as JlptLevel)) {
      setManualLevel(lvl as JlptLevel);
    }
  }, []);

  const { data: vocabRes } = useQuery({
    queryKey: ["games-vocab", level, session?.accessToken],
    queryFn: () => {
      const lessonOrder = JLPT_LEVEL_FIRST_LESSON[level];
      return apiGet<Vocabulary[]>(
        `/vocabulary?level=${level}&lessonOrder=${lessonOrder}&page=1&limit=40`,
        session?.accessToken,
      );
    },
    initialData: level === "N5" ? (initialVocabulary ?? undefined) : undefined,
  });

  const { data: grammarRes } = useQuery({
    queryKey: ["games-grammar", level, session?.accessToken],
    queryFn: () =>
      apiGet<Grammar[]>(
        `/grammar?level=${level}&page=1&limit=24`,
        session?.accessToken,
      ),
    initialData: level === "N5" ? (initialGrammar ?? undefined) : undefined,
  });

  const vocabItems =
    vocabRes?.data && vocabRes.data.length >= 4
      ? vocabRes.data
      : STARTER_VOCAB_FALLBACK;
  const grammarItems = grammarRes?.data ?? [];

  const handleEarnXp = useCallback((delta: number) => {
    setSessionXp((x) => x + delta);
  }, []);

  return (
    <div className="space-y-4 sm:space-y-5">
      <Suspense fallback={null}>
        <SearchParamsSync onSync={syncFromParams} />
      </Suspense>

      {/* Matsuri Night Festival Indigo Banner */}
      <div className="haru-lacquer-indigo relative overflow-hidden rounded-lg text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full bg-cover bg-right opacity-65 md:w-2/3"
          style={{ backgroundImage: "url('/images/japan-matsuri-games.webp')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171d2e] via-[#171d2e]/90 to-[#171d2e]/30"
        />

        <div className="relative z-10 flex flex-col justify-between gap-3 p-4 sm:p-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#f27a71]/40 bg-[#c9372c] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                <Gamepad2 className="h-3 w-3" /> HARU MATSURI ARCADE
              </span>
              <span className="rounded-[4px] border border-[#ecc87c]/30 bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-[#f3d89c]">
                8 mini-game · 4 Đấu trường 3D WebGL
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#fdfbf6] sm:text-3xl">
              Đấu trường Game Học Tiếng Nhật
            </h1>
            <p className="text-xs leading-relaxed text-[#cfd5e6] sm:text-sm">
              Luyện phản xạ đọc – nghe – ghép trợ từ – lật thẻ 3D và gõ Kana ngay trên dữ liệu giáo trình chuẩn N5 → N1.
            </p>

            {/* Level Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-[#cfd5e6]">Cấp độ bộ câu hỏi:</span>
              <div className="inline-flex flex-wrap gap-1 rounded-lg border border-white/15 bg-black/25 p-1 backdrop-blur-xs">
                {ALL_JLPT_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevel(lvl)}
                    className={cn(
                      "min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      level === lvl
                        ? "bg-[#c9372c] text-white"
                        : "text-[#cfd5e6] hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Session Score Card */}
          <div className="flex shrink-0 flex-wrap items-center gap-3 rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur-md lg:flex-col lg:items-end">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-[#ecc87c]" />
              <div>
                <div className="text-[11px] font-semibold tracking-wider text-[#cfd5e6] uppercase">
                  XP phiên chơi
                </div>
                <div className="text-xl font-bold text-white">
                  +{sessionXp} XP
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !sfxMuted;
                  setGameSfxMuted(next);
                  window.dispatchEvent(new Event("haru-sfx-updated"));
                  if (!next) playGameSfx("pop");
                }}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  sfxMuted
                    ? "border-white/20 bg-white/10 text-[#cfd5e6]"
                    : "border-[#8be0b7]/40 bg-[#1e6b52]/50 text-[#8be0b7]",
                )}
              >
                {sfxMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
                SFX: {sfxMuted ? "Tắt" : "Bật"}
              </button>
              <Link
                href="/search"
                className="inline-flex items-center gap-1 rounded-md border border-[#ecc87c]/35 bg-[#ecc87c]/15 px-3 py-1.5 text-xs font-semibold text-[#f8e4b5] transition-colors hover:bg-[#ecc87c]/25"
              >
                <BookOpen className="h-3.5 w-3.5" /> Mở Từ điển Tra cứu →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 8 Game Mode Switcher (4 WebGL 3D + 4 Classic Matsuri) */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {GAME_MODES.map((g) => {
          const active = mode === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                playGameSfx("pop");
                setMode(g.id);
              }}
              className={cn(
                "flex flex-col justify-between gap-2 rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer",
                active
                  ? "border-[#c9372c] border-t-[3px] border-t-[#c9372c] bg-[#fdf7f6] shadow-[0_8px_20px_-10px_rgba(201,55,44,0.25)]"
                  : "border-[#e2dcd0] bg-white shadow-[0_1px_2px_rgba(23,28,33,0.04)] hover:border-[#cfa96b] hover:bg-[#fcfbf8] hover:shadow-md",
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <g.icon className={cn("h-4.5 w-4.5 shrink-0", g.accent)} />
                <span
                  className={cn(
                    "rounded-[4px] border px-1.5 py-0.5 text-[10px] font-bold",
                    g.is3d
                      ? "border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c]"
                      : "border-[#e2dcd0] bg-[#faf8f4] text-[#5c636a]",
                  )}
                >
                  {g.jp}
                </span>
              </div>
              <div>
                <div className="text-sm font-bold text-[#171c21]">
                  {g.title}
                </div>
                <div className="mt-0.5 line-clamp-1 text-[11px] text-[#5c636a]">
                  {g.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Game Arena */}
      {mode === "lantern3d" && (
        <LanternShooter3DGame
          key={`lantern3d-${level}-${vocabItems.length}`}
          items={vocabItems}
          levelLabel={level}
          onEarnXp={handleEarnXp}
        />
      )}
      {mode === "stack3d" && (
        <VocabStackTower3DGame
          key={`stack3d-${level}-${vocabItems.length}`}
          items={vocabItems}
          grammarItems={grammarItems}
          levelLabel={level}
          onEarnXp={handleEarnXp}
        />
      )}
      {mode === "runner3d" && (
        <ToriiGateRunner3DGame
          key={`runner3d-${level}-${vocabItems.length}`}
          items={vocabItems}
          levelLabel={level}
          onEarnXp={handleEarnXp}
        />
      )}
      {mode === "rush" && (
        <SpeedRushGame
          key={`rush-${level}-${vocabItems.length}`}
          items={vocabItems}
          onEarnXp={handleEarnXp}
        />
      )}
      {mode === "audio" && (
        <AudioCatchGame
          key={`audio-${level}-${vocabItems.length}`}
          items={vocabItems}
          onEarnXp={handleEarnXp}
        />
      )}
      {mode === "sentence" && (
        <SentenceBridgeGame
          key={`sent-${level}-${grammarItems.length}`}
          grammarItems={grammarItems}
          onEarnXp={handleEarnXp}
        />
      )}
      {mode === "arena3d" && (
        <VocabGames items={vocabItems} />
      )}
      {mode === "kana" && <KanaDojoGame onEarnXp={handleEarnXp} />}

      {/* Cross-links for rich learning depth */}
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#e2dcd0] bg-white p-5 shadow-[0_1px_3px_rgba(23,28,33,0.04)] sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <div className="text-[11px] font-bold tracking-widest text-[#c9372c] uppercase">
            HỌC SÂU CÙNG LỘ TRÌNH CHÍNH THỨC
          </div>
          <h2 className="text-lg font-bold text-[#171c21] sm:text-xl">
            Muốn ôn thẻ FSRS hoặc viết nét Kanji 3D?
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-[#5c636a] sm:text-sm">
            Kết hợp chơi minigame mỗi ngày cùng chuỗi 80 bài học chi tiết, 50 bài Đọc hiểu Trường văn và Haru AI Sensei nói chuyện trực tiếp.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href={`/courses?level=${level}`}
            className="rounded-md bg-[#1e6b52] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#16533f]"
          >
            Mở Lộ trình {level} →
          </Link>
          <Link
            href="/flashcard"
            className="rounded-md border border-[#e2dcd0] bg-white px-4 py-2 text-xs font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8]"
          >
            <Layers className="mr-1 inline h-3.5 w-3.5 text-[#1e6b52]" />
            Flashcard FSRS
          </Link>
        </div>
      </div>
    </div>
  );
}
