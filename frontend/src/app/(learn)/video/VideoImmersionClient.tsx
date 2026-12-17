"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Captions,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Layers,
  Mic,
  Pause,
  Play,
  Repeat,
  Search,
  Sparkles,
  Tv,
  Volume2,
  XCircle,
} from "lucide-react";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { RubyText, stripRubyTags } from "@/components/japanese/RubyText";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ROLE_META,
  VIDEO_EPISODES,
  VIDEO_EPISODES_BY_LEVEL,
  VIDEO_LEVEL_META,
} from "@/data/video-lessons";
import { speakJapanese, stopJapaneseAudio, unlockAudioPlayback } from "@/lib/japanese";
import { cn } from "@/lib/utils";
import type { JlptLevel } from "@/types";

function extractYoutubeId(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(input)) return input;
  try {
    const url = new URL(input);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace("/", "").slice(0, 11);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (url.hostname.includes("youtube.com")) {
      const v = url.searchParams.get("v");
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split("/").filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === "embed" || p === "shorts");
      if (embedIdx >= 0 && parts[embedIdx + 1]) {
        const id = parts[embedIdx + 1].slice(0, 11);
        return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

const LEVEL_ORDER: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export function VideoImmersionClient() {
  const { data: session } = useSession();
  const syncedLevel =
    (session?.user?.jlptLevel as JlptLevel | undefined) ?? "N5";
  const [manualLevel, setManualLevel] = useState<JlptLevel | null>(null);
  const selectedLevel = manualLevel ?? syncedLevel;
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<string | null>(
    null,
  );

  const levelEpisodes =
    VIDEO_EPISODES_BY_LEVEL[selectedLevel] ?? VIDEO_EPISODES_BY_LEVEL.N5;
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleEpisodes = normalizedSearch
    ? levelEpisodes.filter(
        (ep) =>
          ep.titleVi.toLowerCase().includes(normalizedSearch) ||
          ep.titleJp.toLowerCase().includes(normalizedSearch) ||
          ep.summaryVi.toLowerCase().includes(normalizedSearch),
      )
    : levelEpisodes;

  const activeEpisode =
    levelEpisodes.find((ep) => ep.id === selectedEpisodeId) ??
    visibleEpisodes[0] ??
    levelEpisodes[0] ??
    VIDEO_EPISODES[0];
  const activeEpIdxInLevel = Math.max(
    0,
    levelEpisodes.findIndex((ep) => ep.id === activeEpisode.id),
  );
  const levelMeta = VIDEO_LEVEL_META[selectedLevel];

  const [playerMode, setPlayerMode] = useState<"sync" | "youtube">("sync");
  const [youtubeInput, setYoutubeInput] = useState("");
  const parsedYoutubeId = extractYoutubeId(youtubeInput);

  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loopCurrent, setLoopCurrent] = useState(false);
  const [speed, setSpeed] = useState<0.78 | 1.0 | 1.18>(1.0);
  const [subMode, setSubMode] = useState<"bilingual" | "jp" | "off">("bilingual");
  const [showFuri, setShowFuri] = useState(true);
  const [showRomaji, setShowRomaji] = useState(true);
  const [focusCurrentOnly, setFocusCurrentOnly] = useState(false);
  const [roleplayMode, setRoleplayMode] = useState<"all" | "mute-minh" | "mute-partner">("all");
  const [rightTab, setRightTab] = useState<
    "transcript" | "study-sheet" | "quiz"
  >("transcript");
  const [hideViTranslation, setHideViTranslation] = useState(false);
  const [revealedLineIds, setRevealedLineIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const playGenRef = useRef(0);
  const isPlayingRef = useRef(false);
  const loopRef = useRef(false);
  const speedRef = useRef<number>(1.0);
  const roleplayRef = useRef<"all" | "mute-minh" | "mute-partner">("all");
  const waitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    loopRef.current = loopCurrent;
  }, [loopCurrent]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    roleplayRef.current = roleplayMode;
  }, [roleplayMode]);

  const stopPlayback = useCallback(() => {
    playGenRef.current += 1;
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (waitTimerRef.current) {
      clearTimeout(waitTimerRef.current);
      waitTimerRef.current = null;
    }
    stopJapaneseAudio();
  }, []);

  useEffect(() => {
    return () => {
      playGenRef.current += 1;
      isPlayingRef.current = false;
      if (waitTimerRef.current) {
        clearTimeout(waitTimerRef.current);
      }
      stopJapaneseAudio();
    };
  }, []);

  const playFromIndex = async (
    startIdx: number,
    lines = activeEpisode.lines,
  ) => {
      if (lines.length === 0) return;
      unlockAudioPlayback();
      stopPlayback();
      const myGen = ++playGenRef.current;
      isPlayingRef.current = true;
      setIsPlaying(true);

      let cursor = Math.max(0, Math.min(startIdx, lines.length - 1));
      while (isPlayingRef.current && playGenRef.current === myGen) {
        for (let i = cursor; i < lines.length; i += 1) {
          if (!isPlayingRef.current || playGenRef.current !== myGen) break;
          setActiveLineIdx(i);
          lineRefs.current[i]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
          const line = lines[i];
          const isMinhLine = line.speaker.toLowerCase().includes("minh");
          const isMutedForRoleplay =
            (roleplayRef.current === "mute-minh" && isMinhLine) ||
            (roleplayRef.current === "mute-partner" && !isMinhLine);

          if (isMutedForRoleplay) {
            await new Promise<void>((resolve) => {
              waitTimerRef.current = setTimeout(() => {
                waitTimerRef.current = null;
                resolve();
              }, Math.round(3400 / speedRef.current));
            });
          } else {
            const plainJp = stripRubyTags(line.jpRuby);
            await speakJapanese(plainJp, speedRef.current, { gender: line.gender });
          }
          if (!isPlayingRef.current || playGenRef.current !== myGen) break;

          await new Promise<void>((resolve) => {
            waitTimerRef.current = setTimeout(() => {
              waitTimerRef.current = null;
              resolve();
            }, 520);
          });
          if (!isPlayingRef.current || playGenRef.current !== myGen) break;

          if (loopRef.current) {
            cursor = i;
            break;
          }
          if (i === lines.length - 1) {
            isPlayingRef.current = false;
          }
        }
        if (!loopRef.current) break;
      }

    if (playGenRef.current === myGen) {
      setIsPlaying(false);
      isPlayingRef.current = false;
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }
    void playFromIndex(activeLineIdx);
  };

  const handleSelectEpisode = (epId: string) => {
    stopPlayback();
    setSelectedEpisodeId(epId);
    setActiveLineIdx(0);
    setQuizAnswers({});
    setRightTab("transcript");
  };

  const handleSelectLevel = (lvl: JlptLevel) => {
    stopPlayback();
    setManualLevel(lvl);
    setSelectedEpisodeId(null);
    setSearchTerm("");
    setActiveLineIdx(0);
    setQuizAnswers({});
    setRightTab("transcript");
  };

  const handleSelectSentence = (idx: number, autoPlay = true) => {
    setActiveLineIdx(idx);
    if (autoPlay && playerMode === "sync") {
      void playFromIndex(idx);
    }
  };

  const activeLine =
    activeEpisode.lines[activeLineIdx] ?? activeEpisode.lines[0];
  const partnerSpeaker =
    activeEpisode.lines.find((l) => !l.speaker.toLowerCase().includes("minh"))
      ?.speaker ?? "Đối phương";
  const activeIsMinh = Boolean(
    activeLine?.speaker.toLowerCase().includes("minh"),
  );
  const isRoleplayTurn =
    (roleplayMode === "mute-minh" && activeIsMinh) ||
    (roleplayMode === "mute-partner" && !activeIsMinh);

  const progressPct = Math.round(
    ((activeLineIdx + 1) / Math.max(1, activeEpisode.lines.length)) * 100,
  );

  const visibleLines = focusCurrentOnly
    ? activeLine
      ? [{ line: activeLine, index: activeLineIdx }]
      : []
    : activeEpisode.lines.map((line, index) => ({ line, index }));

  return (
    <div className="space-y-6">
      <ScholarHeroScroll
        sealKanji="映"
        eyebrow="PHÒNG XEM VIDEO ĐỒNG BỘ PHỤ ĐỀ SONG NGỮ NHẬT – VIỆT"
        title="Học Tiếng Nhật Qua Video & Phân Tích Ngữ Pháp Từng Câu"
        description="Khung trái phát video hội thoại thực tế (có thể dán link YouTube bất kỳ); khung phải hiển thị song ngữ Nhật–Việt, tách từ loại và giải thích chi tiết ngữ pháp của từng câu."
        rightPanel={
          <div className="flex flex-col gap-2 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: `${VIDEO_EPISODES.length} tập`, label: "10 tập × 5 cấp N5–N1" },
                { val: "100%", label: "Tách từ + Trợ từ" },
                { val: "Sync", label: "Bấm câu tua video" },
              ].map((s) => (
                <div key={s.label} className="bamboo-slat rounded-xl px-2.5 py-2 text-center">
                  <div className="text-sm font-extrabold text-[#1b2228]">{s.val}</div>
                  <div className="text-[10px] font-semibold text-[#5c636a]">{s.label}</div>
                </div>
              ))}
            </div>
            <Link
              href="/conjugation"
              className="inline-flex items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#1e6b52] transition hover:border-[#1e6b52]"
            >
              <Layers className="h-3.5 w-3.5" /> Mở Phòng Chia Thể 14 dạng →
            </Link>
          </div>
        }
      />

      {/* JLPT Level Tabs + Search + 10-Episode Picker */}
      <Card className="border-[#e5dac5] bg-white/95">
        <CardContent className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {LEVEL_ORDER.map((lvl) => {
                const active = lvl === selectedLevel;
                const count = VIDEO_EPISODES_BY_LEVEL[lvl].length;
                const isUserSynced = session?.user && lvl === syncedLevel;
                return (
                  <button
                    key={lvl}
                    type="button"
                    data-testid={`video-level-tab-${lvl}`}
                    onClick={() => handleSelectLevel(lvl)}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition cursor-pointer",
                      active
                        ? "border-[#c9372c] bg-[#c9372c] text-white shadow-xs"
                        : "border-[#e5dac5] bg-[#fffdf9] text-[#1b2228] hover:border-[#cfa96b]",
                    )}
                  >
                    <span>{lvl}</span>
                    <span
                      className={cn(
                        "rounded-md px-1.5 py-0.5 text-[10px] font-black",
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#faf5ea] text-[#5c636a]",
                      )}
                    >
                      {count} tập
                    </span>
                    {isUserSynced && (
                      <span
                        className={cn(
                          "hidden sm:inline rounded-full px-1.5 py-0.5 text-[9px] font-black uppercase",
                          active
                            ? "bg-emerald-400/25 text-white"
                            : "bg-[#e9f5ef] text-[#1e6b52]",
                        )}
                      >
                        Mức của bạn
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#5c636a]" />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={`Tìm trong 10 video ${selectedLevel}...`}
                  className="h-9 w-full rounded-xl border border-[#e5dac5] bg-[#fffdf9] pr-3 pl-8 text-xs text-[#1b2228] focus:border-[#c9372c] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={activeEpIdxInLevel <= 0}
                  onClick={() => {
                    const prev = levelEpisodes[activeEpIdxInLevel - 1];
                    if (prev) handleSelectEpisode(prev.id);
                  }}
                  aria-label="Tập trước"
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-2.5 text-xs font-bold text-[#1b2228] transition hover:border-[#cfa96b] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={activeEpIdxInLevel >= levelEpisodes.length - 1}
                  onClick={() => {
                    const next = levelEpisodes[activeEpIdxInLevel + 1];
                    if (next) handleSelectEpisode(next.id);
                  }}
                  aria-label="Tập tiếp theo"
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-2.5 text-xs font-bold text-[#1b2228] transition hover:border-[#cfa96b] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e5dac5]/80 bg-[#faf5ea]/70 px-3 py-2 text-xs">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "rounded-lg border px-2 py-0.5 text-[11px] font-black",
                  levelMeta.badgeCls,
                )}
              >
                {levelMeta.kanji} · {levelMeta.titleVi}
              </span>
              <span className="hidden text-[#5c636a] md:inline">
                {levelMeta.descriptionVi}
              </span>
            </div>
            <span className="font-extrabold text-[#1e6b52]">
              Đang mở Tập {String(activeEpisode.episodeNo).padStart(2, "0")}/
              {levelEpisodes.length}
            </span>
          </div>

          {/* 10-Episode Shelf / Grid inside active JLPT Level */}
          {visibleEpisodes.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#e5dac5] p-4 text-center text-xs text-[#5c636a]">
              Không tìm thấy tập video khớp từ khóa &ldquo;{searchTerm}&rdquo; trong{" "}
              {selectedLevel}.{" "}
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="font-extrabold text-[#c9372c] underline cursor-pointer"
              >
                Hiện lại cả 10 tập {selectedLevel}
              </button>
            </div>
          ) : (
            <div
              data-testid="video-episode-list"
              className="grid grid-cols-2 gap-2 lg:grid-cols-5"
            >
              {visibleEpisodes.map((ep) => {
                const active = ep.id === activeEpisode.id;
                const epLabel = String(ep.episodeNo).padStart(2, "0");
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => handleSelectEpisode(ep.id)}
                    className={cn(
                      "flex min-w-0 flex-col justify-between gap-1 rounded-2xl border p-2.5 text-left transition cursor-pointer sm:p-3",
                      active
                        ? "border-[#c9372c] bg-gradient-to-br from-white via-[#fff5f4] to-[#fdeae7] shadow-sm ring-1 ring-[#c9372c]/25"
                        : "border-[#e5dac5] bg-white hover:border-[#cfa96b]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={cn(
                          "rounded-md px-1.5 py-0.5 text-[10px] font-black",
                          active
                            ? "bg-[#c9372c] text-white"
                            : "bg-[#faf5ea] text-[#5c636a]",
                        )}
                      >
                        Tập {epLabel} · {ep.level}
                      </span>
                      <span className="text-[10px] font-bold text-[#5c636a]">
                        {ep.lines.length} câu
                      </span>
                    </div>
                    <div className="line-clamp-2 text-xs leading-snug font-extrabold text-[#1b2228]">
                      {ep.titleVi}
                    </div>
                    <div className="line-clamp-1 text-[10.5px] font-medium text-[#1e6b52]">
                      {ep.titleJp}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* MAIN 2-COLUMN SPLIT: LEFT VIDEO PLAYER + RIGHT TRANSCRIPT & GRAMMAR BREAKDOWN */}
      <div className="grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
        {/* LEFT COLUMN: STICKY VIDEO PLAYER */}
        <div className="min-w-0 space-y-4 lg:sticky lg:top-20 lg:col-span-6">
          <Card className="overflow-hidden border-[#e5dac5] bg-white">
            <CardContent className="min-w-0 space-y-4 p-3.5 sm:p-5">
              {/* Video Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#e5dac5] bg-[#faf5ea] p-1">
                  <button
                    type="button"
                    onClick={() => setPlayerMode("sync")}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition cursor-pointer sm:px-3",
                      playerMode === "sync"
                        ? "bg-white text-[#c9372c] shadow-2xs"
                        : "text-[#5c636a]",
                    )}
                  >
                    <Film className="h-3.5 w-3.5 shrink-0" /> Video Đồng bộ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopPlayback();
                      setPlayerMode("youtube");
                    }}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition cursor-pointer sm:px-3",
                      playerMode === "youtube"
                        ? "bg-white text-[#c9372c] shadow-2xs"
                        : "text-[#5c636a]",
                    )}
                  >
                    <Tv className="h-3.5 w-3.5 shrink-0" /> Nhúng YouTube
                  </button>
                </div>

                <Badge variant="primary">
                  {activeEpisode.level} · Tập{" "}
                  {String(activeEpisode.episodeNo).padStart(2, "0")}
                </Badge>
              </div>

              {/* 16:9 VIDEO STAGE */}
              {playerMode === "sync" ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#e5dac5] bg-[#16212c] shadow-md">
                  {/* Backdrop Artwork */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                    style={{
                      backgroundImage: `url('${activeEpisode.backdropImage}')`,
                      transform: isPlaying ? "scale(1.04)" : "scale(1)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d141c]/90 via-[#16212c]/35 to-[#16212c]/55" />

                  {/* Top OSD Bar */}
                  <div className="relative z-10 flex items-center justify-between px-3.5 pt-3 text-white">
                    <div className="inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 text-[11px] font-bold backdrop-blur-md">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          isPlaying ? "animate-pulse bg-[#4ade80]" : "bg-amber-300",
                        )}
                      />
                      <span>{activeEpisode.sceneLabel}</span>
                    </div>
                    <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[11px] font-extrabold backdrop-blur-md">
                      {activeLine.timeLabel} · Câu {activeLineIdx + 1}/{activeEpisode.lines.length}
                    </span>
                  </div>

                  {/* Animated Dual-Speaker Character Stage */}
                  <div className="relative z-10 mt-2 flex items-center justify-between gap-3 px-4 sm:px-7">
                    {/* Left Character: Minh */}
                    <div
                      className={cn(
                        "flex items-center gap-2 rounded-2xl border px-2.5 py-1.5 backdrop-blur-md transition-all duration-300",
                        activeIsMinh
                          ? "scale-105 border-[#4ade80] bg-[#0f2b22]/85 text-white shadow-[0_0_20px_rgba(74,222,128,0.35)]"
                          : "border-white/15 bg-black/35 text-white/65 opacity-75",
                      )}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1e6b52] text-sm font-black text-white">
                        M
                      </span>
                      <div className="hidden sm:block text-left">
                        <div className="text-[11px] font-extrabold leading-tight">Minh</div>
                        <div className="text-[9.5px] text-emerald-200">
                          {activeIsMinh
                            ? isRoleplayTurn
                              ? "Tới lượt bạn nói!"
                              : isPlaying
                                ? "Đang nói..."
                                : "Đang chọn"
                            : "Đang nghe"}
                        </div>
                      </div>
                    </div>

                    {isRoleplayTurn && (
                      <div className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-500/90 px-3 py-1 text-[11px] font-black text-white shadow-lg animate-pulse">
                        <Mic className="h-3.5 w-3.5" /> TỚI LƯỢT BẠN ĐỌC CÂU NÀY!
                      </div>
                    )}

                    {/* Right Character: Partner */}
                    <div
                      className={cn(
                        "flex items-center gap-2 rounded-2xl border px-2.5 py-1.5 backdrop-blur-md transition-all duration-300",
                        !activeIsMinh
                          ? "scale-105 border-[#fb7185] bg-[#3b1219]/85 text-white shadow-[0_0_20px_rgba(251,113,133,0.35)]"
                          : "border-white/15 bg-black/35 text-white/65 opacity-75",
                      )}
                    >
                      <div className="hidden sm:block text-right">
                        <div className="text-[11px] font-extrabold leading-tight truncate max-w-[100px]">
                          {partnerSpeaker}
                        </div>
                        <div className="text-[9.5px] text-rose-200">
                          {!activeIsMinh
                            ? isRoleplayTurn
                              ? "Tới lượt bạn nói!"
                              : isPlaying
                                ? "Đang nói..."
                                : "Đang chọn"
                            : "Đang nghe"}
                        </div>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#c9372c] text-sm font-black text-white">
                        日
                      </span>
                    </div>
                  </div>

                  {/* Center Speaker Stage & Play Toggle */}
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? "Tạm dừng video" : "Phát video"}
                    className="group absolute inset-0 z-10 flex flex-col items-center justify-center pb-14 cursor-pointer"
                  >
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/80 text-white shadow-xl backdrop-blur-md transition duration-200 group-hover:scale-110",
                        isPlaying
                          ? "bg-black/35 opacity-0 group-hover:opacity-100"
                          : "bg-[#c9372c]/90",
                      )}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="ml-0.5 h-6 w-6" />
                      )}
                    </div>
                  </button>

                  {/* Active Dual Video Subtitle Overlay */}
                  {subMode !== "off" && activeLine && (
                    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-white/15 bg-[#0e151d]/82 px-4 py-2.5 text-center text-white backdrop-blur-md">
                      <div className="mb-1 flex items-center justify-center gap-2">
                        <span className="rounded bg-[#c9372c] px-1.5 py-0.5 text-[10px] font-black tracking-wide uppercase">
                          {activeLine.speaker}
                        </span>
                        <span className="text-[10.5px] font-semibold text-emerald-300">
                          {activeLine.grammarPoint.pattern}
                        </span>
                      </div>
                      <div className="text-base leading-relaxed font-bold sm:text-lg">
                        <RubyText
                          content={activeLine.jpRuby}
                          showFurigana={showFuri}
                          rtClassName="text-rose-200"
                        />
                      </div>
                      {subMode === "bilingual" && (
                        <div className="mt-0.5 text-xs font-medium text-slate-200 sm:text-[13px]">
                          {activeLine.vi}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={youtubeInput}
                      onChange={(e) => setYoutubeInput(e.target.value)}
                      placeholder="Dán link YouTube tiếng Nhật (vd: https://www.youtube.com/watch?v=...)"
                      className="h-10 flex-1 rounded-xl border border-[#e5dac5] bg-[#fffdf9] px-3 text-xs text-[#1b2228] focus:border-[#c9372c] focus:outline-none sm:text-sm"
                    />
                  </div>
                  {parsedYoutubeId ? (
                    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#e5dac5] bg-black">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${parsedYoutubeId}?rel=0`}
                        title="YouTube Japanese Learning Player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#e5dac5] bg-[#faf5ea]/70 p-6 text-center">
                      <Tv className="h-10 w-10 text-[#c9372c]" />
                      <div className="text-sm font-extrabold text-[#1b2228]">
                        Dán URL Video YouTube để học song song
                      </div>
                      <p className="max-w-sm text-xs text-[#5c636a]">
                        Gợi ý tìm trên YouTube: <strong>{activeEpisode.sampleYoutubeNote}</strong>, rồi vừa xem video vừa đối chiếu phân tích câu bên phải!
                      </p>
                      <a
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(activeEpisode.titleJp)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-3 py-1.5 text-xs font-extrabold text-[#c9372c] hover:border-[#c9372c]"
                      >
                        Tìm video mẫu trên YouTube <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Video Scrubber & Controls */}
              {playerMode === "sync" && (
                <div className="space-y-3">
                  {/* Clickable Chapter Timeline */}
                  <div className="space-y-1.5">
                    <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#efe7d6]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1e6b52] to-[#c9372c] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeEpisode.lines.map((ln, idx) => (
                        <button
                          key={ln.id}
                          type="button"
                          onClick={() => handleSelectSentence(idx)}
                          className={cn(
                            "min-h-8 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                            idx === activeLineIdx
                              ? "bg-[#c9372c] text-white"
                              : "bg-[#faf5ea] text-[#5c636a] hover:text-[#1b2228]",
                          )}
                        >
                          {ln.timeLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Playback Control Deck */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5dac5] pt-3">
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={activeLineIdx <= 0}
                        onClick={() => handleSelectSentence(activeLineIdx - 1)}
                        aria-label="Câu trước"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant={isPlaying ? "vermilion" : "default"}
                        onClick={handleTogglePlay}
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-4 w-4" /> Tạm dừng
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4" /> Phát video
                          </>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={activeLineIdx >= activeEpisode.lines.length - 1}
                        onClick={() => handleSelectSentence(activeLineIdx + 1)}
                        aria-label="Câu sau"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setLoopCurrent((l) => !l)}
                        className={cn(
                          "inline-flex min-h-9 items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer",
                          loopCurrent
                            ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                            : "border-[#e5dac5] bg-white text-[#5c636a]",
                        )}
                      >
                        <Repeat className="h-3.5 w-3.5" /> Lặp 1 câu
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSpeed((s) => (s === 1.0 ? 0.78 : s === 0.78 ? 1.18 : 1.0))
                        }
                        className="min-h-9 rounded-xl border border-[#e5dac5] bg-[#faf5ea] px-3 py-1.5 text-xs font-extrabold text-[#1b2228] cursor-pointer"
                      >
                        {speed}x
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setSubMode((m) =>
                            m === "bilingual" ? "jp" : m === "jp" ? "off" : "bilingual",
                          )
                        }
                        className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-[#e5dac5] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1e6b52] cursor-pointer"
                      >
                        <Captions className="h-3.5 w-3.5" />
                        {subMode === "bilingual"
                          ? "Sub: JP+VI"
                          : subMode === "jp"
                            ? "Sub: Chỉ JP"
                            : "Sub: Ẩn"}
                      </button>
                    </div>
                  </div>

                  {/* Roleplay Shadowing Mode Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5dac5] bg-[#fffdf9] px-3 py-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-[#1b2228]">
                      <Mic className="h-3.5 w-3.5 text-[#c9372c]" /> Đóng vai Nhập vai (Shadowing):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: "all", label: "Nghe cả 2" },
                          { id: "mute-minh", label: "Bạn nói vai Minh" },
                          { id: "mute-partner", label: `Bạn nói vai ${partnerSpeaker}` },
                        ] as const
                      ).map((rp) => (
                        <button
                          key={rp.id}
                          type="button"
                          onClick={() => setRoleplayMode(rp.id)}
                          className={cn(
                            "min-h-8 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                            roleplayMode === rp.id
                              ? "border-[#1e6b52] bg-[#e9f5ef] text-[#1e6b52]"
                              : "border-[#e5dac5] bg-white text-[#5c636a] hover:text-[#1b2228]",
                          )}
                        >
                          {rp.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-[#e5dac5] bg-[#faf5ea]/75 p-3 text-xs text-[#5c636a]">
                <strong className="text-[#1b2228]">Nội dung tập này:</strong>{" "}
                {activeEpisode.summaryVi}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN: BILINGUAL JAPANESE + VIETNAMESE + DETAILED SENTENCE GRAMMAR */}
        <div className="min-w-0 space-y-4 lg:col-span-6">
          {/* Transcript Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5dac5] bg-white px-3.5 py-3 shadow-2xs sm:px-4">
            <div className="min-w-0">
              <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#1b2228] sm:text-base">
                <BookOpen className="h-4.5 w-4.5 shrink-0 text-[#c9372c]" />
                Kịch bản Song ngữ &amp; Giải thích Từng câu
              </h2>
              <p className="text-[11px] text-[#5c636a]">
                Bấm vào câu bất kỳ để tua tới đoạn đó và xem cấu trúc từ vựng + ngữ pháp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRightTab("transcript")}
                className={cn(
                  "min-h-9 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                  rightTab === "transcript"
                    ? "border-[#1e6b52] bg-[#1e6b52] text-white"
                    : "border-[#e2dcd0] bg-white text-[#5c636a]",
                )}
              >
                Kịch bản ({activeEpisode.lines.length} câu)
              </button>
              <button
                type="button"
                onClick={() => setRightTab("study-sheet")}
                className={cn(
                  "min-h-9 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                  rightTab === "study-sheet"
                    ? "border-[#8a5216] bg-[#8a5216] text-white"
                    : "border-[#e2dcd0] bg-white text-[#5c636a]",
                )}
              >
                Từ vựng &amp; Ngữ pháp tập này
              </button>
              <button
                type="button"
                onClick={() => setRightTab("quiz")}
                className={cn(
                  "min-h-9 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                  rightTab === "quiz"
                    ? "border-[#c9372c] bg-[#c9372c] text-white"
                    : "border-[#e2dcd0] bg-white text-[#5c636a]",
                )}
              >
                Kiểm tra Nghe hiểu ({activeEpisode.comprehensionQuiz.length})
              </button>
              {rightTab === "transcript" && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowFuri((v) => !v)}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                      showFuri
                        ? "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]"
                        : "border-[#e2dcd0] bg-white text-[#5c636a]",
                    )}
                  >
                    {showFuri ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                    Furigana
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRomaji((v) => !v)}
                    className={cn(
                      "min-h-9 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                      showRomaji
                        ? "border-[#e3cfa9] bg-[#faf5ea] text-[#9f7944]"
                        : "border-[#e2dcd0] bg-white text-[#5c636a]",
                    )}
                  >
                    Romaji
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHideViTranslation((v) => !v);
                      setRevealedLineIds(new Set());
                    }}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                      hideViTranslation
                        ? "border-[#c9372c] bg-[#fdf3f1] text-[#c9372c]"
                        : "border-[#e2dcd0] bg-white text-[#5c636a]",
                    )}
                  >
                    {hideViTranslation ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    {hideViTranslation ? "Hiện dịch Việt" : "Che dịch (Luyện nghe)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFocusCurrentOnly((v) => !v)}
                    className={cn(
                      "min-h-9 rounded-md border px-2.5 py-1.5 text-xs font-semibold cursor-pointer",
                      focusCurrentOnly
                        ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                        : "border-[#e2dcd0] bg-white text-[#5c636a]",
                    )}
                  >
                    {focusCurrentOnly ? "Xem cả bài" : "Chỉ câu đang phát"}
                  </button>
                </>
              )}
            </div>
          </div>

          {rightTab === "study-sheet" ? (
            <div className="space-y-4">
              <Card>
                <CardContent className="space-y-3 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#171c21]">
                      Tổng hợp Mẫu Ngữ pháp Trọng tâm ({activeEpisode.lines.length} cấu trúc)
                    </h3>
                    <Badge variant="primary">{activeEpisode.level}</Badge>
                  </div>
                  <div className="space-y-2.5">
                    {activeEpisode.lines.map((ln, idx) => (
                      <div
                        key={ln.id}
                        className="rounded-lg border border-[#e2dcd0] bg-[#faf8f4] p-3 text-xs space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[#c9372c]">
                            0{idx + 1}. {ln.grammarPoint.pattern}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setRightTab("transcript");
                                handleSelectSentence(idx, true);
                              }}
                              className="rounded-[4px] border border-[#e2dcd0] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#1e6b52] hover:border-[#1e6b52] cursor-pointer"
                            >
                              Nghe tại {ln.timeLabel}
                            </button>
                          </div>
                        </div>
                        <div className="rounded bg-white px-2 py-1 font-semibold text-[#171c21]">
                          {ln.grammarPoint.formulaVi}
                        </div>
                        <p className="text-[#5c636a]">{ln.grammarPoint.explanationVi}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-3 p-4 sm:p-5">
                  <h3 className="text-sm font-bold text-[#171c21]">
                    Kho Từ vựng &amp; Trợ từ Xuất hiện Trong Tập
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {Array.from(
                      new Map(
                        activeEpisode.lines
                          .flatMap((l) => l.tokens)
                          .map((tok) => [tok.text, tok] as const),
                      ).values(),
                    ).map((tok) => {
                      const meta = ROLE_META[tok.role];
                      return (
                        <div
                          key={tok.text}
                          className="flex items-center justify-between gap-2 rounded-lg border border-[#e2dcd0] bg-white px-3 py-2 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className={cn("rounded border px-1.5 py-0.5 text-[9.5px] font-bold", meta.cls)}>
                                {meta.label}
                              </span>
                              <span className="font-bold text-[#171c21]">
                                {tok.text}
                                {tok.reading ? ` (${tok.reading})` : ""}
                              </span>
                            </div>
                            <div className="mt-0.5 truncate text-[#5c636a]">
                              {tok.meaningVi}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            {tok.conjugatableWord && (
                              <Link
                                href={`/conjugation?word=${encodeURIComponent(tok.conjugatableWord)}`}
                                className="rounded-[4px] bg-[#fdf3f1] px-1.5 py-0.5 text-[10px] font-semibold text-[#c9372c] hover:underline"
                              >
                                Chia thể
                              </Link>
                            )}
                            <SpeakButton text={tok.reading || tok.text} size="sm" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : rightTab === "quiz" ? (
            <div className="space-y-3" data-testid="video-comprehension-quiz">
              {activeEpisode.comprehensionQuiz.map((q, qIdx) => {
                const picked = quizAnswers[q.id];
                const answered = typeof picked === "number";
                const isCorrect = picked === q.correctIndex;
                return (
                  <Card key={q.id} className="border-[#e5dac5] bg-white">
                    <CardContent className="space-y-3 p-4">
                      <div className="text-xs font-extrabold text-[#c9372c] uppercase">
                        Câu hỏi 0{qIdx + 1} / 0{activeEpisode.comprehensionQuiz.length}
                      </div>
                      <div className="text-sm font-extrabold text-[#1b2228]">
                        {q.questionVi}
                      </div>
                      <div className="grid gap-2">
                        {q.options.map((opt, optIdx) => {
                          const selectedThis = picked === optIdx;
                          const rightOpt = optIdx === q.correctIndex;
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={answered}
                              onClick={() =>
                                setQuizAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={cn(
                                "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition cursor-pointer disabled:cursor-default",
                                answered && rightOpt
                                  ? "border-[#1e6b52] bg-[#e9f5ef] text-[#15523e]"
                                  : answered && selectedThis && !rightOpt
                                    ? "border-[#c9372c] bg-[#fff2f0] text-[#c9372c]"
                                    : "border-[#e5dac5] bg-[#fffdf9] text-[#1b2228] hover:border-[#cfa96b]",
                              )}
                            >
                              <span className="font-jp">{opt}</span>
                              {answered && rightOpt && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1e6b52]" />
                              )}
                              {answered && selectedThis && !rightOpt && (
                                <XCircle className="h-4 w-4 shrink-0 text-[#c9372c]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div
                          className={cn(
                            "rounded-xl px-3 py-2 text-xs font-medium",
                            isCorrect
                              ? "bg-[#eef7f2] text-[#15523e]"
                              : "bg-[#fff2f0] text-[#9e221b]",
                          )}
                        >
                          <strong>{isCorrect ? "Chính xác!" : "Chưa đúng:"}</strong>{" "}
                          {q.explanationVi}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <>
              {/* Sentence-by-sentence Breakdown Cards */}
          <div className="space-y-4">
            {visibleLines.map(({ line, index }) => {
              const isActive = index === activeLineIdx;
              const plainSentence = stripRubyTags(line.jpRuby);
              return (
                <div
                  key={line.id}
                  ref={(el) => {
                    lineRefs.current[index] = el;
                  }}
                  onClick={() => handleSelectSentence(index)}
                  className={cn(
                    "rounded-lg border p-4 sm:p-5 transition-colors cursor-pointer",
                    isActive
                      ? "border-[#c9372c] border-l-[3px] border-l-[#c9372c] bg-[#fdf9f8]"
                      : "border-[#e2dcd0] bg-white hover:border-[#cfa96b]",
                  )}
                >
                  {/* Line Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-lg px-2 py-0.5 text-[11px] font-black",
                          isActive
                            ? "bg-[#c9372c] text-white"
                            : "bg-[#faf5ea] text-[#5c636a]",
                        )}
                      >
                        Câu 0{index + 1} · {line.timeLabel}
                      </span>
                      <span className="text-xs font-extrabold text-[#1e6b52]">
                        {line.speaker}
                      </span>
                    </div>

                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <SpeakButton text={plainSentence} size="sm" />
                      <button
                        type="button"
                        onClick={() => handleSelectSentence(index, true)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#e5dac5] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-extrabold text-[#1b2228] hover:border-[#c9372c] cursor-pointer"
                      >
                        <Volume2 className="h-3 w-3 text-[#c9372c]" /> Nghe câu này
                      </button>
                    </div>
                  </div>

                  {/* Japanese + Romaji + Vietnamese */}
                  <div className="mt-3 space-y-1.5">
                    <div className="text-lg leading-relaxed font-extrabold text-[#1b2228] sm:text-xl">
                      <RubyText content={line.jpRuby} showFurigana={showFuri} />
                    </div>
                    {showRomaji && (
                      <div className="text-xs font-medium text-[#7c838a]">
                        {line.romaji}
                      </div>
                    )}
                    {hideViTranslation && !revealedLineIds.has(line.id) ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setRevealedLineIds((prev) => {
                            const next = new Set(prev);
                            next.add(line.id);
                            return next;
                          });
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-dashed border-[#cfa96b] bg-[#faf8f4] px-2.5 py-1 text-xs font-semibold text-[#8a5216] hover:bg-[#f4ede0] cursor-pointer"
                      >
                        <Eye className="h-3 w-3" /> Bấm xem dịch nghĩa tiếng Việt
                      </button>
                    ) : (
                      <div className="text-sm font-bold text-[#1e6b52]">
                        → {line.vi}
                      </div>
                    )}
                  </div>

                  {/* Word & Particle Morphological Breakdown Chips */}
                  <div
                    className="mt-3.5 space-y-1.5 border-t border-[#e5dac5]/80 pt-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="text-[10.5px] font-extrabold tracking-wider text-[#5c636a] uppercase">
                      Tách từ vựng &amp; Trợ từ trong câu
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {line.tokens.map((tok, tIdx) => {
                        const meta = ROLE_META[tok.role];
                        return (
                          <div
                            key={`${tok.text}-${tIdx}`}
                            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#e5dac5] bg-white px-2.5 py-1.5 text-xs shadow-2xs"
                          >
                            <span
                              className={cn(
                                "rounded border px-1.5 py-0.5 text-[9.5px] font-black",
                                meta.cls,
                              )}
                            >
                              {meta.label}
                            </span>
                            <span className="font-extrabold text-[#1b2228]">
                              {tok.text}
                              {tok.reading ? ` (${tok.reading})` : ""}
                            </span>
                            <span className="text-[#5c636a]">: {tok.meaningVi}</span>
                            {tok.conjugatableWord && (
                              <Link
                                href={`/conjugation?word=${encodeURIComponent(tok.conjugatableWord)}`}
                                className="rounded-md bg-[#fff2f0] px-1.5 py-0.5 text-[10px] font-extrabold text-[#c9372c] hover:underline"
                              >
                                Chia thể →
                              </Link>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Detailed Sentence Grammar Explanation */}
                  <div className="mt-3.5 space-y-1.5 rounded-2xl border border-[#b5d8c9]/80 bg-[#f4faf7] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-extrabold text-[#15523e]">
                      <Sparkles className="h-3.5 w-3.5 text-[#c9372c]" />
                      <span>Ngữ pháp câu này: {line.grammarPoint.pattern}</span>
                    </div>
                    <div className="rounded-lg bg-white/85 px-2.5 py-1 font-bold text-[#1b2228]">
                      Công thức: {line.grammarPoint.formulaVi}
                    </div>
                    <p className="leading-relaxed text-[#3a4249]">
                      {line.grammarPoint.explanationVi}
                    </p>
                    <p className="text-[11px] font-semibold text-[#9f6a16]">
                      💡 Mẹo ghi nhớ: {line.grammarPoint.tipVi}
                    </p>
                  </div>
                </div>
              );
            })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

