"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  CheckCircle2,
  Gamepad2,
  Headphones,
  Keyboard,
  RefreshCw,
  Rotate3d,
  Trophy,
  XCircle,
} from "lucide-react";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { JapaneseInput } from "@/components/japanese/JapaneseInput";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { speakJapanese } from "@/lib/japanese";
import type { Vocabulary } from "@/types";
import { cn } from "@/lib/utils";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function VocabGames({ items }: { items: Vocabulary[] }) {
  const [gameMode, setGameMode] = useState<"memory3d" | "listen3d" | "cube3d">(
    "memory3d",
  );
  const [roundSeed, setRoundSeed] = useState(1);

  if (items.length < 4) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-[#666e67]">
          Cần ít nhất 4 từ vựng trong bộ lọc để bắt đầu trò chơi 3D. Hãy chọn
          bài khác hoặc chọn “Tất cả bài”.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: "memory3d",
                label: "1. Lật thẻ Ký ức 3D",
                icon: Gamepad2,
              },
              {
                id: "listen3d",
                label: "2. Đấu trường Nghe 3D",
                icon: Headphones,
              },
              {
                id: "cube3d",
                label: "3. Khối Lập Phương 3D & Gõ Kana",
                icon: Box,
              },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGameMode(g.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition cursor-pointer",
                gameMode === g.id
                  ? "border-[#2b5d44] bg-[#2b5d44] text-white shadow-sm"
                  : "border-[#e6e4db] bg-white text-[#586059] hover:bg-[#f3f1ea]",
              )}
            >
              <g.icon className="h-4 w-4" />
              {g.label}
            </button>
          ))}
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => setRoundSeed((s) => s + 1)}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Đổi bộ từ mới
        </Button>
      </div>

      {gameMode === "memory3d" && (
        <MemoryFlip3DGame key={`m-${roundSeed}`} items={items} />
      )}
      {gameMode === "listen3d" && (
        <ListeningTilt3DGame key={`l-${roundSeed}`} items={items} />
      )}
      {gameMode === "cube3d" && (
        <Cube3DTypingGame key={`c-${roundSeed}`} items={items} />
      )}
    </div>
  );
}

/* ---------------- GAME 1: 3D MEMORY FLIP ARENA ---------------- */
interface MemoryTile {
  uid: string;
  vocab: Vocabulary;
  kind: "jp" | "vi";
}

function MemoryFlip3DGame({ items }: { items: Vocabulary[] }) {
  const tiles = useMemo<MemoryTile[]>(() => {
    const picked = shuffleArray(items).slice(0, Math.min(6, items.length));
    const raw: MemoryTile[] = [];
    for (const v of picked) {
      raw.push({ uid: `${v.id}-jp`, vocab: v, kind: "jp" });
      raw.push({ uid: `${v.id}-vi`, vocab: v, kind: "vi" });
    }
    return shuffleArray(raw);
  }, [items]);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [attempts, setAttempts] = useState(0);
  const [lockedBoard, setLockedBoard] = useState(false);
  const flipResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (flipResetTimerRef.current) {
        clearTimeout(flipResetTimerRef.current);
      }
    };
  }, []);

  const handleTileClick = (tile: MemoryTile) => {
    if (
      lockedBoard ||
      matchedIds.has(tile.vocab.id) ||
      flippedUids.includes(tile.uid)
    ) {
      return;
    }

    if (tile.kind === "jp") {
      speakJapanese(tile.vocab.reading || tile.vocab.word);
    }

    const nextFlipped = [...flippedUids, tile.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setAttempts((a) => a + 1);
      const [firstUid, secondUid] = nextFlipped;
      const firstTile = tiles.find((t) => t.uid === firstUid)!;
      const secondTile = tiles.find((t) => t.uid === secondUid)!;

      if (firstTile.vocab.id === secondTile.vocab.id) {
        setMatchedIds((prev) => new Set(prev).add(firstTile.vocab.id));
        setFlippedUids([]);
        speakJapanese(firstTile.vocab.reading || firstTile.vocab.word);
      } else {
        setLockedBoard(true);
        if (flipResetTimerRef.current) {
          clearTimeout(flipResetTimerRef.current);
        }
        flipResetTimerRef.current = setTimeout(() => {
          flipResetTimerRef.current = null;
          setFlippedUids([]);
          setLockedBoard(false);
        }, 700);
      }
    }
  };

  const totalPairs = tiles.length / 2;
  const won = matchedIds.size === totalPairs;

  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[#1c241e]">
              Lật thẻ Ký ức 3D (Ghép cặp Từ Nhật ↔ Nghĩa Việt)
            </h3>
            <p className="text-xs text-[#666e67]">
              Bấm thẻ để xoay lật 180° trong không gian 3D và tìm đủ {totalPairs}{" "}
              cặp tương ứng.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary">
              Đã ghép: {matchedIds.size}/{totalPairs}
            </Badge>
            <Badge variant="default">Lượt thử: {attempts}</Badge>
          </div>
        </div>

        {won ? (
          <div className="flex flex-col items-center rounded-2xl border border-[#cfe0cb] bg-[#e9f0e7] p-8 text-center">
            <HaruSticker id="maneki" size="lg" />
            <div className="mt-3 text-lg font-bold text-[#1c241e]">
              Tuyệt vời! Hoàn thành bàn 3D trong {attempts} lượt
            </div>
            <div className="mt-1 text-xs font-semibold text-[#2b5d44]">
              Nhận thưởng tinh thần: +30 🌸 · Bấm “Đổi bộ từ mới” để chơi tiếp!
            </div>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
            style={{ perspective: "1100px" }}
          >
            {tiles.map((tile) => {
              const isMatched = matchedIds.has(tile.vocab.id);
              const isOpen = isMatched || flippedUids.includes(tile.uid);
              return (
                <button
                  key={tile.uid}
                  type="button"
                  onClick={() => handleTileClick(tile)}
                  className="relative h-28 w-full cursor-pointer text-left focus:outline-none"
                  style={{ perspective: "900px" }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-500"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: isOpen ? "rotateY(180deg)" : "rotateY(0deg)",
                    }}
                  >
                    {/* Mặt úp 3D */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#cfe0cb] bg-gradient-to-br from-[#2b5d44] to-[#1e4330] p-3 text-white shadow-[0_5px_0_#1a3929] transition hover:-translate-y-0.5"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <span className="text-xl">🌸</span>
                      <span className="mt-1 text-[10px] font-bold tracking-widest uppercase opacity-80">
                        Lật 3D
                      </span>
                    </div>

                    {/* Mặt ngửa 3D */}
                    <div
                      className={cn(
                        "absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center shadow-sm",
                        isMatched
                          ? "border-[#2b5d44] bg-[#e9f0e7] text-[#2b5d44]"
                          : tile.kind === "jp"
                            ? "border-[#d6e2d3] bg-white text-[#1c241e]"
                            : "border-[#e2dac8] bg-[#f4efe2] text-[#5c5340]",
                      )}
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      {tile.kind === "jp" ? (
                        <>
                          <span className="text-lg font-bold">
                            {tile.vocab.word}
                          </span>
                          <span className="text-[11px] font-medium text-[#2b5d44]">
                            {tile.vocab.reading}
                          </span>
                        </>
                      ) : (
                        <span className="line-clamp-3 text-xs font-bold">
                          {tile.vocab.meaningVi}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------------- GAME 2: 3D TILT LISTENING QUIZ ARENA ---------------- */
function ListeningTilt3DGame({ items }: { items: Vocabulary[] }) {
  const questions = useMemo(() => {
    const picked = shuffleArray(items).slice(0, Math.min(8, items.length));
    return picked.map((target) => {
      const distractors = shuffleArray(
        items.filter((x) => x.id !== target.id),
      )
        .slice(0, 3)
        .map((x) => x.meaningVi);
      const options = shuffleArray([target.meaningVi, ...distractors]);
      return { target, options };
    });
  }, [items]);

  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const current = questions[qIdx];
  const finished = qIdx >= questions.length;

  const choose = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    if (opt === current.target.meaningVi) {
      setScore((s) => s + 1);
    }
  };

  if (finished) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center p-8 text-center">
          <HaruSticker id="daruma" size="lg" />
          <div className="mt-3 text-xl font-bold text-[#1c241e]">
            Điểm số: {score} / {questions.length}
          </div>
          <p className="mt-1 text-xs text-[#666e67]">
            Nhấn “Đổi bộ từ mới” để tiếp tục luyện phản xạ nghe 3D.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-5 p-6">
        <div className="flex items-center justify-between">
          <Badge variant="primary">
            Câu {qIdx + 1} / {questions.length}
          </Badge>
          <Badge variant="warning">Điểm: {score}</Badge>
        </div>

        {/* Thẻ câu hỏi nghiêng 3D theo chuột */}
        <div style={{ perspective: "1000px" }}>
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -y * 14, ry: x * 16 });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="flex flex-col items-center gap-3 rounded-3xl border-2 border-[#d6e2d3] bg-gradient-to-br from-[#fbfaf7] to-[#e9f0e7]/70 p-7 text-center shadow-lg transition-transform duration-150"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div style={{ transform: "translateZ(26px)" }}>
              <SpeakButton
                text={current.target.reading || current.target.word}
                size="md"
              />
            </div>
            <div
              className="text-4xl font-bold text-[#1c241e]"
              style={{ transform: "translateZ(34px)" }}
            >
              {current.target.word}
            </div>
            <div
              className="text-xs text-[#526053]"
              style={{ transform: "translateZ(18px)" }}
            >
              Di chuột qua thẻ để xem hiệu ứng 3D · Bấm loa nghe và chọn nghĩa đúng
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {current.options.map((opt) => {
            const isCorrect = selected && opt === current.target.meaningVi;
            const isWrong =
              selected === opt && opt !== current.target.meaningVi;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => choose(opt)}
                className={cn(
                  "rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition cursor-pointer shadow-[0_4px_0_#e6e4db] active:translate-y-1 active:shadow-none",
                  isCorrect
                    ? "border-[#2b5d44] bg-[#e9f0e7] text-[#2b5d44] shadow-[0_4px_0_#a7c4b0]"
                    : isWrong
                      ? "border-red-400 bg-red-50 text-red-700 shadow-[0_4px_0_#fca5a5]"
                      : "border-[#e6e4db] bg-white hover:bg-[#fbfaf7]",
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="flex items-center justify-between border-t border-[#e6e4db] pt-3">
            <span className="text-xs font-semibold text-[#666e67]">
              Cách đọc: {current.target.reading} ({current.target.romaji})
            </span>
            <Button
              size="sm"
              onClick={() => {
                setSelected(null);
                setQIdx((i) => i + 1);
              }}
            >
              Câu tiếp theo →
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ---------------- GAME 3: INTERACTIVE 3D CUBE + KANA TYPING ---------------- */
const CUBE_FACES = [
  { label: "Trước", rx: 0, ry: 0, transform: "translateZ(76px)" },
  { label: "Phải", rx: 0, ry: -90, transform: "rotateY(90deg) translateZ(76px)" },
  { label: "Sau", rx: 0, ry: 180, transform: "rotateY(180deg) translateZ(76px)" },
  { label: "Trái", rx: 0, ry: 90, transform: "rotateY(-90deg) translateZ(76px)" },
  { label: "Trên", rx: -90, ry: 0, transform: "rotateX(90deg) translateZ(76px)" },
  { label: "Dưới", rx: 90, ry: 0, transform: "rotateX(-90deg) translateZ(76px)" },
];

function Cube3DTypingGame({ items }: { items: Vocabulary[] }) {
  const cubeWords = useMemo(
    () => shuffleArray(items).slice(0, Math.min(6, items.length)),
    [items],
  );
  const [rot, setRot] = useState({ x: -16, y: 24 });
  const [dragging, setDragging] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  if (idx >= cubeWords.length) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center p-8 text-center">
          <Trophy className="h-10 w-10 text-[#2b5d44]" />
          <div className="mt-2 text-xl font-bold">
            Hoàn thành Khối 3D: {score} / {cubeWords.length} từ chính xác!
          </div>
          <p className="mt-1 text-xs text-[#666e67]">
            Nhấn “Đổi bộ từ mới” để tạo khối lập phương 6 từ mới.
          </p>
        </CardContent>
      </Card>
    );
  }

  const current = cubeWords[idx];

  const handleCheck = () => {
    const clean = typed.trim().toLowerCase();
    const ok =
      clean === current.reading.toLowerCase() ||
      clean === current.word.toLowerCase() ||
      (current.romaji ? clean === current.romaji.toLowerCase() : false);
    setChecked(ok);
    if (ok) setScore((s) => s + 1);
  };

  return (
    <Card>
      <CardContent className="space-y-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#2b5d44]">
            <Rotate3d className="h-4 w-4" />
            Kéo chuột lên khối 3D để xoay 360° hoặc bấm mặt tương ứng
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary">
              Từ {idx + 1} / {cubeWords.length}
            </Badge>
            <Badge variant="warning">Đúng: {score}</Badge>
          </div>
        </div>

        <div className="grid items-center gap-6 md:grid-cols-12">
          {/* 3D Interactive Cube Stage */}
          <div className="flex flex-col items-center space-y-4 md:col-span-5">
            <div
              className="flex h-52 w-full cursor-grab items-center justify-center rounded-2xl border border-[#e6e4db] bg-gradient-to-b from-[#fbfaf7] to-[#e9f0e7]/50 active:cursor-grabbing select-none"
              style={{ perspective: "750px" }}
              onMouseDown={(e) => setDragging({ x: e.clientX, y: e.clientY })}
              onMouseMove={(e) => {
                if (!dragging) return;
                const dx = e.clientX - dragging.x;
                const dy = e.clientY - dragging.y;
                setRot((r) => ({ x: r.x - dy * 0.6, y: r.y + dx * 0.6 }));
                setDragging({ x: e.clientX, y: e.clientY });
              }}
              onMouseUp={() => setDragging(null)}
              onMouseLeave={() => setDragging(null)}
            >
              <div
                className="relative h-[152px] w-[152px] transition-transform duration-200 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                }}
              >
                {CUBE_FACES.map((face, fIdx) => {
                  const wordItem = cubeWords[fIdx % cubeWords.length];
                  const isCurrent = wordItem.id === current.id;
                  return (
                    <div
                      key={face.label}
                      onClick={() =>
                        speakJapanese(wordItem.reading || wordItem.word)
                      }
                      className={cn(
                        "absolute inset-0 flex flex-col items-center justify-center rounded-xl border-2 p-2 text-center shadow-inner",
                        isCurrent
                          ? "border-[#2b5d44] bg-[#e9f0e7]/95 text-[#1c241e]"
                          : "border-[#d6e2d3] bg-white/90 text-[#526053]",
                      )}
                      style={{
                        transform: face.transform,
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <span className="text-[9px] font-bold uppercase text-[#7a827b]">
                        Mặt {fIdx + 1}
                      </span>
                      <span className="mt-1 text-lg font-bold">
                        {wordItem.word}
                      </span>
                      <span className="text-[11px] font-semibold text-[#2b5d44]">
                        {wordItem.reading}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5">
              {CUBE_FACES.slice(0, cubeWords.length).map((face, fIdx) => (
                <button
                  key={face.label}
                  type="button"
                  onClick={() => {
                    setRot({ x: face.rx, y: face.ry });
                    const w = cubeWords[fIdx];
                    if (w) speakJapanese(w.reading || w.word);
                  }}
                  className="rounded-lg border border-[#e6e4db] bg-white px-2.5 py-1 text-[11px] font-bold text-[#526053] hover:border-[#2b5d44] hover:text-[#2b5d44] cursor-pointer"
                >
                  {face.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Typing Prompt */}
          <div className="space-y-4 md:col-span-7">
            <div className="rounded-2xl bg-[#f4efe2]/60 p-5 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a827b] uppercase">
                <Keyboard className="h-3.5 w-3.5" />
                Gõ tiếng Nhật tương ứng với nghĩa:
              </div>
              <div className="mt-2 text-2xl font-bold text-[#1c241e]">
                {current.meaningVi}
              </div>
              {current.sinoVi && (
                <div className="mt-1 text-xs text-[#9b7022]">
                  Gợi ý Hán-Việt: {current.sinoVi}
                </div>
              )}
            </div>

            <JapaneseInput
              value={typed}
              onChange={setTyped}
              placeholder="Gõ romaji (vd: taberu -> たべる)..."
            />

            {checked !== null && (
              <div
                className={cn(
                  "rounded-xl p-3 text-xs",
                  checked
                    ? "bg-[#e9f0e7] text-[#2b5d44]"
                    : "bg-red-50 text-red-800",
                )}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  {checked ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Chính xác!
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" /> Chưa đúng
                    </>
                  )}
                </div>
                <div className="mt-1">
                  Đáp án: <strong>{current.word}</strong> ({current.reading} ·{" "}
                  {current.romaji})
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              {checked === null ? (
                <Button disabled={!typed.trim()} onClick={handleCheck}>
                  Kiểm tra
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    const nextIdx = idx + 1;
                    setTyped("");
                    setChecked(null);
                    setIdx(nextIdx);
                    const nextFace = CUBE_FACES[nextIdx % CUBE_FACES.length];
                    if (nextFace) setRot({ x: nextFace.rx, y: nextFace.ry });
                  }}
                >
                  Từ tiếp theo →
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
