"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Crown,
  Keyboard,
  Languages,
  Lightbulb,
  Mic,
  RotateCcw,
  Send,
  Square,
  Volume2,
  X,
} from "lucide-react";
import { ApiError, apiGet, apiPost } from "@/lib/api-client";
import { speakJapanese, stopJapaneseAudio, unlockAudioPlayback } from "@/lib/japanese";
import { blobToBase64, useVoiceRecorder } from "@/lib/use-voice-recorder";
import { cn } from "@/lib/utils";

type VoiceLevel = "N5" | "N4" | "N3" | "N2" | "N1";

interface VoiceQuota {
  used: number;
  limit: number;
  remaining: number;
  plan: "GUEST" | "FREE" | "PRO" | "ADMIN";
  resetAfterSeconds: number;
  proBillingEnabled: boolean;
  upgradeSuggested: boolean;
}

interface VoiceCorrection {
  hasError: boolean;
  wrongSegment: string;
  correctedSegment: string;
  explanationVi: string;
  nativeAlternative: string;
}

interface VoiceMission {
  id: number;
  titleVi: string;
  completed: boolean;
}

interface VoiceHint {
  word: string;
  reading: string;
  meaningVi: string;
}

interface VoiceSuggested {
  ja: string;
  reading: string;
  vi: string;
}

interface VoiceTurn {
  sessionId: string;
  isOpening: boolean;
  transcript: string;
  detectedLevel: VoiceLevel;
  proficiencyScore: number;
  levelChange: "up" | "down" | "same";
  replyJa: string;
  replyVi: string;
  correction: VoiceCorrection | null;
  suggestedReply: VoiceSuggested;
  vocabHints: VoiceHint[];
  missions: VoiceMission[];
  voiceQuota: VoiceQuota;
}

interface ChatItem {
  id: string;
  role: "user" | "sensei";
  text: string;
  vi?: string;
  pending?: boolean;
  correction?: VoiceCorrection | null;
  suggested?: VoiceSuggested;
  hints?: VoiceHint[];
}

type InputMode = "ptt" | "toggle";

const LEVEL_STYLE: Record<VoiceLevel, string> = {
  N5: "bg-[#e6efe5] text-[#2a543d] border-[#a8c0a8]",
  N4: "bg-[#f6ebd0] text-[#7e541c] border-[#d1b479]",
  N3: "bg-[#e5f0ec] text-[#225243] border-[#a8c7bc]",
  N2: "bg-[#f3e2dc] text-[#8a3a28] border-[#d9a899]",
  N1: "bg-[#f1dde0] text-[#8f1f2f] border-[#d49aa3]",
};

const NOT_HEARD_NOTICE =
  "Chưa nghe rõ giọng bạn, hãy nhấn giữ và nói gần mic hơn nhé.";

function newSessionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function lessonRefFromPath(pathname: string | null): string | undefined {
  const match = pathname?.match(/^\/lessons\/([^/?#]+)/);
  return match?.[1];
}

export function AdaptiveVoiceTutor({
  compact = false,
  active = true,
}: {
  compact?: boolean;
  active?: boolean;
}) {
  const { data: session, status } = useSession();
  const token = session?.accessToken;
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const lessonId = lessonRefFromPath(pathname);

  const [sessionId, setSessionId] = useState(newSessionId);
  const [items, setItems] = useState<ChatItem[]>([]);
  const [missions, setMissions] = useState<VoiceMission[]>([]);
  const [level, setLevel] = useState<VoiceLevel>("N5");
  const [score, setScore] = useState(30);
  const [levelChange, setLevelChange] = useState<"up" | "down" | "same">("same");
  const [mode, setMode] = useState<InputMode>("ptt");
  const [textMode, setTextMode] = useState(false);
  const [textDraft, setTextDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showVi, setShowVi] = useState<Record<string, boolean>>({});

  const startedSessionRef = useRef<string | null>(null);
  const holdingRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const drawWave = useCallback((data: Uint8Array) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const bars = 28;
    const step = Math.floor(data.length / bars);
    const barW = width / bars;
    ctx.fillStyle = "#b33022";
    for (let i = 0; i < bars; i++) {
      let peak = 0;
      for (let j = 0; j < step; j++) {
        peak = Math.max(peak, Math.abs(data[i * step + j] - 128));
      }
      const h = Math.max(3, (peak / 128) * height * 1.6);
      ctx.fillRect(i * barW + 1, (height - h) / 2, barW - 2, h);
    }
  }, []);

  const recorder = useVoiceRecorder({ onWaveFrame: drawWave });
  const { micStatus } = recorder;
  const recording = micStatus === "recording";
  const micBlocked = micStatus === "denied" || micStatus === "unsupported";
  const inTextMode = textMode || micBlocked;

  const quotaKey = ["voice-quota", token] as const;
  const quotaQuery = useQuery({
    queryKey: quotaKey,
    enabled: Boolean(token) && active,
    staleTime: 30_000,
    queryFn: async () =>
      (await apiGet<VoiceQuota>("/ai/voice-tutor/quota", token)).data,
  });
  const quota = quotaQuery.data;
  const exhausted = Boolean(quota && quota.remaining <= 0);

  const applyTurn = useCallback(
    (data: VoiceTurn) => {
      setLevel(data.detectedLevel);
      setScore(data.proficiencyScore);
      setLevelChange(data.levelChange);
      setMissions(data.missions);
      queryClient.setQueryData(["voice-quota", token], data.voiceQuota);
    },
    [queryClient, token],
  );

  const playReply = useCallback((text: string) => {
    unlockAudioPlayback();
    void speakJapanese(text, 0.98, { gender: "female", style: "neutral" });
  }, []);

  const startConversation = useCallback(
    async (id: string) => {
      if (!token) return;
      try {
        const res = await apiPost<VoiceTurn>(
          "/ai/voice-tutor/turn",
          { sessionId: id, lessonId, startNew: true },
          token,
        );
        const d = res.data;
        applyTurn(d);
        setItems([
          {
            id: `open-${id}`,
            role: "sensei",
            text: d.replyJa,
            vi: d.replyVi,
            suggested: d.suggestedReply,
            hints: d.vocabHints,
          },
        ]);
      } catch (err) {
        setNotice(
          err instanceof ApiError
            ? err.message
            : "Không kết nối được Haru Sensei, bạn thử lại sau nhé.",
        );
      }
    },
    [applyTurn, lessonId, token],
  );

  // Mở đầu phiên (lượt chào cục bộ, không tốn lượt nói) khi tab được bật lần đầu.
  useEffect(() => {
    if (!active || !token || startedSessionRef.current === sessionId) return;
    startedSessionRef.current = sessionId;
    const t = setTimeout(() => void startConversation(sessionId), 0);
    return () => clearTimeout(t);
  }, [active, token, sessionId, startConversation]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [items.length]);

  const handleTurnError = useCallback(
    async (err: unknown) => {
      if (err instanceof ApiError) {
        if (
          err.code === "VOICE_DAILY_QUOTA_EXCEEDED" ||
          err.code === "VOICE_GLOBAL_CIRCUIT_BREAKER"
        ) {
          await queryClient.invalidateQueries({ queryKey: ["voice-quota", token] });
        }
        setNotice(
          err.code === "VOICE_NOT_UNDERSTOOD" ? NOT_HEARD_NOTICE : err.message,
        );
        return;
      }
      setNotice("Mạng đang chập chờn, bạn thử lại hoặc chuyển sang nhập văn bản nhé.");
    },
    [queryClient, token],
  );

  const sendTurn = useCallback(
    async (payload: {
      audioBase64?: string;
      audioMimeType?: string;
      userSpeech?: string;
      durationMs?: number;
    }) => {
      if (!token || busy) return;
      setBusy(true);
      setNotice(null);
      const pendingId = `u-${Date.now()}`;
      setItems((prev) => [
        ...prev,
        {
          id: pendingId,
          role: "user",
          text: payload.userSpeech ?? "…",
          pending: !payload.userSpeech,
        },
      ]);
      try {
        const res = await apiPost<VoiceTurn>(
          "/ai/voice-tutor/turn",
          { sessionId, lessonId, ...payload },
          token,
        );
        const d = res.data;
        applyTurn(d);
        setItems((prev) => [
          ...prev.map((m) =>
            m.id === pendingId
              ? { ...m, text: d.transcript || m.text, pending: false }
              : m,
          ),
          {
            id: `s-${Date.now()}`,
            role: "sensei",
            text: d.replyJa,
            vi: d.replyVi,
            correction: d.correction,
            suggested: d.suggestedReply,
            hints: d.vocabHints,
          },
        ]);
        playReply(d.replyJa);
      } catch (err) {
        setItems((prev) => prev.filter((m) => m.id !== pendingId));
        await handleTurnError(err);
      } finally {
        setBusy(false);
      }
    },
    [applyTurn, busy, handleTurnError, lessonId, playReply, sessionId, token],
  );

  const finishAndSend = useCallback(async () => {
    const result = await recorder.stop();
    if (!result.ok) {
      if (result.reason !== "not-recording") setNotice(NOT_HEARD_NOTICE);
      return;
    }
    const audioBase64 = await blobToBase64(result.clip.blob);
    await sendTurn({
      audioBase64,
      audioMimeType: result.clip.mimeType,
      durationMs: result.clip.durationMs,
    });
  }, [recorder, sendTurn]);

  const beginRecording = useCallback(async () => {
    if (busy || exhausted || recording) return;
    unlockAudioPlayback();
    stopJapaneseAudio(); // dừng TTS ngay khi bắt đầu nói
    setNotice(null);
    const ok = await recorder.start();
    if (ok && mode === "ptt" && !holdingRef.current) {
      // Người dùng đã nhả nút trước khi mic kịp mở.
      recorder.cancel();
    }
  }, [busy, exhausted, mode, recorder, recording]);

  const onMicPointerDown = (e: React.PointerEvent) => {
    if (mode !== "ptt") return;
    e.preventDefault();
    holdingRef.current = true;
    void beginRecording();
  };

  const onMicPointerUp = () => {
    if (mode !== "ptt") return;
    holdingRef.current = false;
    if (recording) void finishAndSend();
  };

  const onMicClick = () => {
    if (mode !== "toggle") return;
    if (recording) void finishAndSend();
    else void beginRecording();
  };

  const submitText = () => {
    const text = textDraft.trim();
    if (!text || busy || exhausted) return;
    unlockAudioPlayback();
    stopJapaneseAudio();
    setTextDraft("");
    void sendTurn({ userSpeech: text });
  };

  const resetConversation = () => {
    recorder.cancel();
    stopJapaneseAudio();
    setItems([]);
    setNotice(null);
    setMissions([]);
    setShowVi({});
    setLevelChange("same");
    setSessionId(newSessionId());
  };

  if (status !== "loading" && !token) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-[#5e4124]">
        <Mic className="h-8 w-8 text-[#b33022]" />
        <p className="font-semibold">Đăng nhập để trò chuyện trực tiếp với Haru Sensei</p>
        <Link
          href="/login?callbackUrl=%2Fcourses"
          className="rounded-full bg-[#2a543d] px-4 py-2 text-xs font-bold text-white"
        >
          Đăng nhập
        </Link>
      </div>
    );
  }

  const doneCount = missions.filter((m) => m.completed).length;

  return (
    <div className="flex h-full min-h-0 flex-col bg-[#fdf9ee]">
      {/* Trạng thái trình độ + lượt nói */}
      <div className={cn("space-y-2 border-b border-[#dfd2b5] bg-[#f7eed7]/70", compact ? "px-3 py-2" : "px-4 py-3")}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-md border px-2 py-0.5 text-[11px] font-extrabold",
                LEVEL_STYLE[level],
              )}
              title="Trình độ Haru Sensei đang đánh giá"
            >
              {level}
              {levelChange === "up" && " ▲"}
              {levelChange === "down" && " ▼"}
            </span>
            <div className="w-24">
              <div className="h-1.5 overflow-hidden rounded-full bg-[#e3d8bb]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2a543d] to-[#b33022] transition-[width] duration-500"
                  style={{ width: `${score}%` }}
                />
              </div>
              <div className="mt-0.5 text-[10px] font-semibold text-[#6b4f39]">
                Thành thạo {score}/100
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {quota && (
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[11px] font-bold",
                  quota.remaining <= 1
                    ? "border-[#d49aa3] bg-[#f1dde0] text-[#8f1f2f]"
                    : "border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]",
                )}
              >
                Còn {quota.remaining}/{quota.limit} lượt hôm nay
              </span>
            )}
            <button
              type="button"
              onClick={resetConversation}
              className="rounded-full p-1.5 text-[#6b4f39] hover:bg-[#efe3c4]"
              aria-label="Bắt đầu hội thoại mới"
              title="Hội thoại mới"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {missions.length > 0 && (
          <div className="rounded-lg border border-[#d9c79c] bg-white/70 px-2.5 py-1.5">
            <div className="mb-1 text-[10px] font-extrabold tracking-wide text-[#8c6534] uppercase">
              Nhiệm vụ hôm nay · {doneCount}/{missions.length}
            </div>
            <ul className="space-y-0.5">
              {missions.map((m) => (
                <li
                  key={m.id}
                  className={cn(
                    "flex items-start gap-1.5 text-[11.5px] leading-snug",
                    m.completed ? "text-[#2a543d]" : "text-[#4a3a2a]",
                  )}
                >
                  {m.completed ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2a543d]" />
                  ) : (
                    <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b99b63]" />
                  )}
                  <span className={m.completed ? "line-through decoration-[#2a543d]/50" : ""}>
                    {m.titleVi}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Hội thoại */}
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 text-[13px]">
        {items.length === 0 && !notice && (
          <div className="py-8 text-center text-xs text-[#6b4f39]">
            Haru Sensei đang chuẩn bị lớp học…
          </div>
        )}
        {items.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#2b5d44] to-[#1e4632] px-3 py-2 text-white shadow-sm",
                  m.pending && "animate-pulse",
                )}
              >
                {m.pending ? "Đang nghe giọng bạn…" : m.text}
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex flex-col items-start gap-1.5">
              <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-[#e3dfd4] bg-white px-3 py-2 shadow-sm">
                <div className="text-[15px] leading-relaxed font-semibold text-[#1a0f08]">
                  {m.text}
                </div>
                {showVi[m.id] && m.vi && (
                  <div className="mt-1 text-xs text-[#5e4124]">{m.vi}</div>
                )}
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => playReply(m.text)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#e6efe5] px-2 py-0.5 text-[11px] font-bold text-[#2a543d] hover:bg-[#d6e6d6]"
                  >
                    <Volume2 className="h-3 w-3" /> Nghe lại
                  </button>
                  {m.vi && (
                    <button
                      type="button"
                      onClick={() =>
                        setShowVi((p) => ({ ...p, [m.id]: !p[m.id] }))
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#f6ebd0] px-2 py-0.5 text-[11px] font-bold text-[#7e541c] hover:bg-[#efe0bb]"
                    >
                      <Languages className="h-3 w-3" />
                      {showVi[m.id] ? "Ẩn nghĩa" : "Xem nghĩa"}
                    </button>
                  )}
                </div>
              </div>

              {m.correction?.hasError && (
                <div className="max-w-[92%] rounded-xl border border-[#d9a899] bg-[#fbeee9] px-3 py-2 text-xs text-[#5a2a1c]">
                  <div className="font-extrabold text-[#8a3a28]">Sensei sửa nhẹ nè</div>
                  <div className="mt-0.5">
                    <span className="text-[#8f1f2f] line-through">{m.correction.wrongSegment}</span>
                    {" → "}
                    <span className="font-bold text-[#2a543d]">{m.correction.correctedSegment}</span>
                  </div>
                  {m.correction.explanationVi && <div className="mt-0.5">{m.correction.explanationVi}</div>}
                  {m.correction.nativeAlternative && (
                    <div className="mt-0.5 text-[#6b4f39]">
                      Người Nhật hay nói: {m.correction.nativeAlternative}
                    </div>
                  )}
                </div>
              )}

              {m.hints && m.hints.length > 0 && (
                <div className="flex max-w-[92%] flex-wrap gap-1">
                  {m.hints.map((h) => (
                    <span
                      key={h.word}
                      className="rounded-md border border-[#d9c79c] bg-[#fff8e4] px-1.5 py-0.5 text-[11px] text-[#5e4124]"
                      title={h.meaningVi}
                    >
                      <b>{h.word}</b> {h.reading && `(${h.reading})`} · {h.meaningVi}
                    </span>
                  ))}
                </div>
              )}

              {m.suggested?.ja && (
                <button
                  type="button"
                  disabled={busy || exhausted}
                  onClick={() => setTextDraft(m.suggested?.ja ?? "")}
                  className="flex max-w-[92%] items-start gap-1.5 rounded-xl border border-dashed border-[#a8c0a8] bg-[#f3f8f1] px-2.5 py-1.5 text-left text-xs text-[#2a543d] hover:bg-[#e6efe5] disabled:opacity-50"
                >
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <b>Gợi ý trả lời:</b> {m.suggested.ja}
                    <span className="block text-[11px] text-[#5e6f60]">
                      {m.suggested.reading} · {m.suggested.vi}
                    </span>
                  </span>
                </button>
              )}
            </div>
          ),
        )}
        <div ref={endRef} />
      </div>

      {/* Thông báo nhẹ */}
      {notice && (
        <div className="mx-3 mb-2 flex items-start justify-between gap-2 rounded-lg border border-[#e3c58a] bg-[#fff6dd] px-3 py-2 text-xs text-[#7e541c]">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Đóng thông báo">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Hết lượt → thẻ mời nâng cấp */}
      {exhausted && quota ? (
        <div className="m-3 rounded-2xl border border-[#d1b479] bg-gradient-to-br from-[#fff8e4] to-[#f6ebd0] p-4 text-center shadow-sm">
          <Crown className="mx-auto h-6 w-6 text-[#b8860b]" />
          {quota.plan === "FREE" && quota.proBillingEnabled ? (
            <>
              <p className="mt-1 text-sm font-extrabold text-[#5e4124]">
                Bạn đã dùng hết {quota.limit} lượt nói miễn phí hôm nay
              </p>
              <p className="mt-0.5 text-xs text-[#6b4f39]">
                Nâng cấp Haru Pro để luyện nói nhiều hơn mỗi ngày. Lượt miễn phí tự làm mới lúc 00:00.
              </p>
              <Link
                href="/pricing"
                className="mt-2.5 inline-block rounded-full bg-[#b33022] px-4 py-1.5 text-xs font-extrabold text-white shadow hover:bg-[#8f1f2f]"
              >
                Nâng cấp Pro →
              </Link>
            </>
          ) : (
            <p className="mt-1 text-sm font-bold text-[#5e4124]">
              Hôm nay bạn đã nói hết {quota.limit} lượt. Hẹn gặp lại sau 00:00 nhé!
            </p>
          )}
        </div>
      ) : (
        <div className="border-t border-[#dfd2b5] bg-[#f7eed7]/80 px-3 py-2.5">
          {/* Chọn chế độ thao tác */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-full border border-[#d9c79c] bg-white/70 p-0.5 text-[11px] font-bold">
              {(["ptt", "toggle"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={recording}
                  onClick={() => setMode(m)}
                  className={cn(
                    "rounded-full px-2.5 py-1 transition-colors",
                    mode === m ? "bg-[#2a543d] text-white" : "text-[#6b4f39]",
                  )}
                >
                  {m === "ptt" ? "Nhấn giữ để nói" : "Bấm nói / Bấm gửi"}
                </button>
              ))}
            </div>
            {!micBlocked && (
              <button
                type="button"
                onClick={() => setTextMode((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6b4f39] hover:text-[#2a543d]"
              >
                <Keyboard className="h-3.5 w-3.5" />
                {textMode ? "Dùng mic" : "Nhập văn bản"}
              </button>
            )}
          </div>

          {micBlocked && (
            <p className="mb-2 text-[11px] text-[#8a3a28]">
              {micStatus === "denied"
                ? "Chưa có quyền dùng micro — bạn có thể bật lại trong cài đặt trình duyệt, hoặc nhập văn bản bên dưới."
                : "Trình duyệt này không hỗ trợ thu âm — hãy nhập văn bản bên dưới."}
            </p>
          )}

          {inTextMode ? (
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                submitText();
              }}
            >
              <input
                value={textDraft}
                onChange={(e) => setTextDraft(e.target.value)}
                maxLength={800}
                placeholder="Nhập câu tiếng Nhật (hoặc tiếng Việt) của bạn…"
                className="min-w-0 flex-1 rounded-full border border-[#d9c79c] bg-white px-3.5 py-2 text-sm text-[#1a0f08] outline-none focus:border-[#2a543d]"
              />
              <button
                type="submit"
                disabled={busy || !textDraft.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2a543d] text-white disabled:opacity-40"
                aria-label="Gửi"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={busy}
                onPointerDown={onMicPointerDown}
                onPointerUp={onMicPointerUp}
                onPointerLeave={onMicPointerUp}
                onPointerCancel={onMicPointerUp}
                onClick={onMicClick}
                onContextMenu={(e) => e.preventDefault()}
                onKeyDown={(e) => {
                  if (mode === "ptt" && (e.key === " " || e.key === "Enter") && !e.repeat) {
                    e.preventDefault();
                    holdingRef.current = true;
                    void beginRecording();
                  }
                }}
                onKeyUp={(e) => {
                  if (mode === "ptt" && (e.key === " " || e.key === "Enter")) {
                    holdingRef.current = false;
                    if (recording) void finishAndSend();
                  }
                }}
                aria-label={
                  mode === "ptt"
                    ? "Nhấn giữ để nói"
                    : recording
                      ? "Bấm để gửi"
                      : "Bấm để bắt đầu nói"
                }
                className={cn(
                  "relative flex h-14 w-14 shrink-0 touch-none items-center justify-center rounded-full border-2 text-white shadow-md transition-all select-none",
                  recording
                    ? "scale-110 border-[#8f1f2f] bg-[#b33022] shadow-[0_0_0_6px_rgba(179,48,34,0.18)]"
                    : "border-[#1e4632] bg-gradient-to-br from-[#2b5d44] to-[#1e4632] hover:brightness-110",
                  busy && "opacity-60",
                )}
              >
                {recording && mode === "toggle" ? (
                  <Square className="h-5 w-5 fill-current" />
                ) : (
                  <Mic className="h-6 w-6" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                {recording ? (
                  <canvas
                    ref={canvasRef}
                    width={240}
                    height={40}
                    className="h-10 w-full"
                    aria-hidden="true"
                  />
                ) : (
                  <p className="text-xs text-[#6b4f39]">
                    {busy
                      ? "Haru Sensei đang nghe và suy nghĩ…"
                      : micStatus === "requesting"
                        ? "Đang xin quyền micro…"
                        : mode === "ptt"
                          ? "Giữ nút mic, nói xong thì thả tay để gửi."
                          : "Bấm mic để bắt đầu, nói thong thả rồi bấm lần nữa để gửi."}
                  </p>
                )}
              </div>

              {recording && mode === "toggle" && (
                <button
                  type="button"
                  onClick={() => recorder.cancel()}
                  className="rounded-full border border-[#d9c79c] bg-white px-2.5 py-1 text-[11px] font-bold text-[#6b4f39]"
                >
                  Hủy
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

