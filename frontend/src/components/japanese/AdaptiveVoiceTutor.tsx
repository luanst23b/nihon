"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ClipboardList,
  Crown,
  Hand,
  Keyboard,
  Languages,
  Lightbulb,
  Maximize2,
  Mic,
  Minimize2,
  Pause,
  Phone,
  PhoneOff,
  Repeat,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  X,
} from "lucide-react";
import { ApiError, apiGet, apiPost } from "@/lib/api-client";
import {
  speakJapanese,
  speakVietnamese,
  stopJapaneseAudio,
  unlockAudioPlayback,
} from "@/lib/japanese";
import {
  blobToBase64,
  type RecordedClip,
  useLiveVoiceStream,
  useVoiceRecorder,
} from "@/lib/use-voice-recorder";
import {
  type CoachFocus,
  LIVE_VOICE_PRESETS,
  LiveSenseiDesktopStage,
  type LiveVoicePreset,
  RecordedClipPlayer,
  type SessionReviewCorrection,
  type SessionReviewVocab,
  type SpeechPace,
  VOICE_JLPT_LEVELS,
  type VoiceGender,
  type VoiceJlptLevel,
  VoiceSessionReviewModal,
} from "@/components/japanese/VoiceLiveComponents";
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
  pronunciationScore: number | null;
  pronunciationTip: string | null;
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
  audioUrl?: string;
  audioDurationMs?: number;
  pronunciationScore?: number | null;
  pronunciationTip?: string | null;
  correction?: VoiceCorrection | null;
  suggested?: VoiceSuggested;
  hints?: VoiceHint[];
}

type InputMode = "live" | "ptt" | "toggle";

const PACE_RATE_MAP: Record<SpeechPace, number> = {
  slow: 0.82,
  normal: 0.98,
  natural: 1.1,
};

const LEVEL_STYLE: Record<VoiceLevel, string> = {
  N5: "bg-[#e6efe5] text-[#2a543d] border-[#a8c0a8]",
  N4: "bg-[#f6ebd0] text-[#7e541c] border-[#d1b479]",
  N3: "bg-[#e5f0ec] text-[#225243] border-[#a8c7bc]",
  N2: "bg-[#f3e2dc] text-[#8a3a28] border-[#d9a899]",
  N1: "bg-[#f1dde0] text-[#8f1f2f] border-[#d49aa3]",
};

const QUICK_PROMPT_CHIPS = [
  "Hãy hỏi tôi tiếp theo nhé",
  "Giải thích cấu trúc vừa dùng giúp tôi",
  "Nói chậm và đơn giản hơn một chút",
  "Cách người Nhật hay nói tự nhiên câu này?",
];

const GUEST_PREVIEW_ITEMS: ChatItem[] = [
  {
    id: "demo-s1",
    role: "sensei",
    text: "いらっしゃいませ！何名様ですか。きょうは みそラーメンが おすすめですよ。",
    vi: "Xin chào quý khách! Quán mình đi mấy người ạ? Hôm nay món Miso Ramen rất ngon đấy ạ.",
    suggested: {
      ja: "ふたりです。みそラーメンを ふたつ おねがいします。",
      reading: "ふたりです。みそラーメンを ふたつ おねがいします。",
      vi: "Chúng tôi đi hai người. Cho tôi hai phần Miso Ramen nhé.",
    },
  },
  {
    id: "demo-u1",
    role: "user",
    text: "ふたりです。ラーメンを ひとつ おねがいします。",
  },
  {
    id: "demo-s2",
    role: "sensei",
    text: "かしこまりました！ラーメンを おひとつですね。おのみものは いかがですか。",
    vi: "Vâng rõ rồi ạ! Một phần ramen đúng không ạ? Quý khách có muốn gọi thêm đồ uống không?",
    pronunciationScore: 86,
    pronunciationTip:
      "Khà khà, trôi chảy phết rồi đấy! Cơ mà chữ ひとつ nhớ bật nhẹ âm tsu cho dứt khoát đừng kéo lê thê nha.",
    correction: {
      hasError: true,
      wrongSegment: "ラーメンを ひとつ おねがいします",
      correctedSegment: "みそラーメンを ふたつ おねがいします",
      explanationVi: "Quán hỏi mấy người (ふたり = 2 người) mà bạn gọi 1 tô dễ nhầm lắm nha, thêm lượng từ ふたつ sẽ khớp ngữ cảnh hơn.",
      nativeAlternative: "みそラーメンふたつお願いします (Nói gọn kiểu dân bản xứ)",
    },
    hints: [
      { word: "お飲み物", reading: "おのみもの", meaningVi: "đồ uống (lịch sự)" },
      { word: "おすすめ", reading: "おすすめ", meaningVi: "món gợi ý / đặc biệt" },
    ],
  },
];

const NOT_HEARD_NOTICE =
  "Chưa nghe rõ giọng bạn, hãy nói gần mic hơn một chút nhé.";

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
  const [targetLevel, setTargetLevel] = useState<VoiceJlptLevel | undefined>(undefined);
  const [score, setScore] = useState(30);
  const [levelChange, setLevelChange] = useState<"up" | "down" | "same">("same");
  const [mode, setMode] = useState<InputMode>(compact ? "ptt" : "live");
  const [textMode, setTextMode] = useState(false);
  const [textDraft, setTextDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [speakingItemId, setSpeakingItemId] = useState<string | null>(null);
  const [liveActive, setLiveActive] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [speechPace, setSpeechPace] = useState<SpeechPace>("slow");
  const [voiceGender, setVoiceGender] = useState<VoiceGender>("female");
  const [coachFocus, setCoachFocus] = useState<CoachFocus>("pronunciation");
  const [readCoachingAloud, setReadCoachingAloud] = useState(true);
  const [activePresetId, setActivePresetId] = useState(LIVE_VOICE_PRESETS[0].id);
  const [customTopicDraft, setCustomTopicDraft] = useState("");
  const [shadowTarget, setShadowTarget] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [showVi, setShowVi] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState<string | null>(null);

  const startedSessionRef = useRef<string | null>(null);
  const holdingRef = useRef(false);
  const liveActiveRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbPulseRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const blobUrlsRef = useRef<string[]>([]);
  const studioWrapRef = useRef<HTMLDivElement | null>(null);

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
  const exhaustedRef = useRef(exhausted);
  useEffect(() => {
    exhaustedRef.current = exhausted;
  }, [exhausted]);

  const drawWave = useCallback((data: Uint8Array, rms = 0) => {
    if (orbPulseRef.current) {
      const boost = 1 + Math.min(0.42, rms * 2.8);
      orbPulseRef.current.style.setProperty("--rms-scale", boost.toFixed(3));
    }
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
      const h = Math.max(3, (peak / 128) * height * 1.7);
      ctx.fillRect(i * barW + 1, (height - h) / 2, barW - 2, h);
    }
  }, []);

  const recorder = useVoiceRecorder({
    onWaveFrame: (buf) => drawWave(buf, 0.08),
  });

  const liveCaptureCbRef = useRef<(clip: RecordedClip) => void>(() => undefined);
  const liveStream = useLiveVoiceStream({
    silenceCommitMs: 1200,
    onUtteranceCaptured: (clip) => liveCaptureCbRef.current(clip),
    onWaveFrame: (buf, rms) => drawWave(buf, rms),
  });

  const activePreset =
    LIVE_VOICE_PRESETS.find((p) => p.id === activePresetId) ??
    LIVE_VOICE_PRESETS[0];

  const effectiveInstruction =
    activePresetId === "custom" && customTopicDraft.trim()
      ? `Chủ đề riêng do học viên chọn: ${customTopicDraft.trim()}. Hãy nhập vai và hỏi đáp sát chủ đề này.`
      : activePreset.instruction;

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsExpanded(false);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setIsExpanded(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleExpandStudio = useCallback(() => {
    const next = !isExpanded;
    setIsExpanded(next);
    const el = studioWrapRef.current;
    if (typeof document !== "undefined" && el) {
      if (next && !document.fullscreenElement && el.requestFullscreen) {
        void el.requestFullscreen().catch(() => undefined);
      } else if (!next && document.fullscreenElement === el) {
        void document.exitFullscreen?.().catch(() => undefined);
      }
    }
  }, [isExpanded]);

  const speakTurn = useCallback(
    async (params: {
      itemId?: string;
      replyJa?: string | null;
      tipVi?: string | null;
      speakTip?: boolean;
    }) => {
      unlockAudioPlayback();
      stopJapaneseAudio();
      setAiSpeaking(true);
      if (params.itemId) setSpeakingItemId(params.itemId);
      try {
        if (params.replyJa) {
          await speakJapanese(params.replyJa, PACE_RATE_MAP[speechPace], {
            gender: voiceGender,
            style: "neutral",
          });
        }
        if (params.speakTip && params.tipVi) {
          await speakVietnamese(params.tipVi, 1.05, {
            gender: voiceGender,
            style: "sensei",
          });
        }
      } finally {
        setAiSpeaking(false);
        setSpeakingItemId((cur) => (cur === params.itemId ? null : cur));
      }
    },
    [speechPace, voiceGender],
  );

  // Sync live clock timer only while an active live call is running
  useEffect(() => {
    if (!liveActive) return;
    const id = setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [liveActive]);

  // Revoke any stored user recording URLs on unmount
  useEffect(() => {
    const urls = blobUrlsRef.current;
    return () => {
      stopJapaneseAudio();
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const stopLiveSession = useCallback(() => {
    liveActiveRef.current = false;
    setLiveActive(false);
    setCallSeconds(0);
    liveStream.stopLive();
    stopJapaneseAudio();
    setAiSpeaking(false);
  }, [liveStream]);

  // Stop live microphone stream cleanly if component becomes hidden/inactive
  useEffect(() => {
    if (!active && liveActiveRef.current) {
      const t = setTimeout(() => stopLiveSession(), 0);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [active, stopLiveSession]);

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

  const startConversation = useCallback(
    async (
      id: string,
      overrides?: {
        presetId?: string;
        lvl?: VoiceJlptLevel;
        instruction?: string;
      },
    ) => {
      if (!token) return;
      try {
        const res = await apiPost<VoiceTurn>(
          "/ai/voice-tutor/turn",
          {
            sessionId: id,
            lessonId,
            startNew: true,
            speechPace,
            coachFocus,
            targetLevel: overrides?.lvl ?? targetLevel,
            scenarioId: overrides?.presetId ?? activePresetId,
            customInstruction: overrides?.instruction ?? effectiveInstruction,
          },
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
    [
      activePresetId,
      applyTurn,
      coachFocus,
      effectiveInstruction,
      lessonId,
      speechPace,
      targetLevel,
      token,
    ],
  );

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
          if (liveActiveRef.current) stopLiveSession();
        }
        setNotice(
          err.code === "VOICE_NOT_UNDERSTOOD" ? NOT_HEARD_NOTICE : err.message,
        );
        return;
      }
      setNotice("Mạng đang chập chờn, bạn thử lại hoặc chuyển sang nhập văn bản nhé.");
    },
    [queryClient, stopLiveSession, token],
  );

  const sendTurn = useCallback(
    async (payload: {
      audioBase64?: string;
      audioMimeType?: string;
      userSpeech?: string;
      durationMs?: number;
      audioUrl?: string;
    }) => {
      if (!token || busy) return;
      if (liveActiveRef.current) {
        liveStream.pauseLive();
      }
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
          audioUrl: payload.audioUrl,
          audioDurationMs: payload.durationMs,
        },
      ]);

      try {
        const res = await apiPost<VoiceTurn>(
          "/ai/voice-tutor/turn",
          {
            sessionId,
            lessonId,
            audioBase64: payload.audioBase64,
            audioMimeType: payload.audioMimeType,
            userSpeech: payload.userSpeech,
            durationMs: payload.durationMs,
            speechPace,
            coachFocus,
            targetLevel,
            scenarioId: activePresetId,
            shadowTargetJa: shadowTarget ?? undefined,
            customInstruction: effectiveInstruction,
          },
          token,
        );
        setShadowTarget(null);
        const d = res.data;
        applyTurn(d);
        const senseiItemId = `s-${Date.now()}`;
        setItems((prev) => [
          ...prev.map((m) =>
            m.id === pendingId
              ? { ...m, text: d.transcript || m.text, pending: false }
              : m,
          ),
          {
            id: senseiItemId,
            role: "sensei",
            text: d.replyJa,
            vi: d.replyVi,
            pronunciationScore: d.pronunciationScore,
            pronunciationTip: d.pronunciationTip,
            correction: d.correction,
            suggested: d.suggestedReply,
            hints: d.vocabHints,
          },
        ]);

        const coachingSpoken = readCoachingAloud
          ? (
              [
                d.pronunciationTip,
                d.correction?.hasError &&
                d.correction.explanationVi &&
                d.correction.explanationVi !== d.pronunciationTip
                  ? d.correction.explanationVi
                  : null,
              ]
                .filter(Boolean)
                .join(" ")
                .slice(0, 360) || null
            )
          : null;

        setBusy(false);
        await speakTurn({
          itemId: senseiItemId,
          replyJa: d.replyJa,
          tipVi: coachingSpoken,
          speakTip: Boolean(coachingSpoken),
        });
      } catch (err) {
        setItems((prev) => prev.filter((m) => m.id !== pendingId));
        setBusy(false);
        await handleTurnError(err);
      } finally {
        if (liveActiveRef.current && !exhaustedRef.current) {
          liveStream.resumeLive();
        }
      }
    },
    [
      activePresetId,
      applyTurn,
      busy,
      coachFocus,
      effectiveInstruction,
      handleTurnError,
      lessonId,
      liveStream,
      readCoachingAloud,
      sessionId,
      shadowTarget,
      speakTurn,
      speechPace,
      targetLevel,
      token,
    ],
  );

  // Connect live VAD utterance callback
  useEffect(() => {
    liveCaptureCbRef.current = (clip: RecordedClip) => {
      if (!liveActiveRef.current || busy || exhaustedRef.current) return;
      const audioUrl = URL.createObjectURL(clip.blob);
      blobUrlsRef.current.push(audioUrl);
      void blobToBase64(clip.blob).then((audioBase64) =>
        sendTurn({
          audioBase64,
          audioMimeType: clip.mimeType,
          durationMs: clip.durationMs,
          audioUrl,
        }),
      );
    };
  }, [busy, sendTurn]);

  const startLiveSession = useCallback(async () => {
    if (exhausted || busy) return;
    unlockAudioPlayback();
    stopJapaneseAudio();
    setNotice(null);
    setTextMode(false);
    setMode("live");

    const ok = await liveStream.startLive();
    if (!ok) {
      liveActiveRef.current = false;
      setLiveActive(false);
      return;
    }

    liveActiveRef.current = true;
    setLiveActive(true);
    setCallSeconds(0);

    // Speak opening prompt right away if still on initial greeting
    const latestOpening = items.length === 1 && items[0]?.role === "sensei" ? items[0] : null;
    if (latestOpening) {
      liveStream.pauseLive();
      await speakTurn({
        itemId: latestOpening.id,
        replyJa: latestOpening.text,
      });
      if (liveActiveRef.current && !exhaustedRef.current) {
        liveStream.resumeLive();
      }
    }
  }, [busy, exhausted, items, liveStream, speakTurn]);

  const handleInterruptAi = useCallback(() => {
    stopJapaneseAudio();
    setAiSpeaking(false);
    setSpeakingItemId(null);
    if (liveActiveRef.current) {
      liveStream.resumeLive();
    }
  }, [liveStream]);

  const finishAndSend = useCallback(async () => {
    const result = await recorder.stop();
    if (!result.ok) {
      if (result.reason !== "not-recording") setNotice(NOT_HEARD_NOTICE);
      return;
    }
    const audioUrl = URL.createObjectURL(result.clip.blob);
    blobUrlsRef.current.push(audioUrl);
    const audioBase64 = await blobToBase64(result.clip.blob);
    await sendTurn({
      audioBase64,
      audioMimeType: result.clip.mimeType,
      durationMs: result.clip.durationMs,
      audioUrl,
    });
  }, [recorder, sendTurn]);

  const beginRecording = useCallback(async () => {
    if (busy || exhausted || recorder.micStatus === "recording") return;
    unlockAudioPlayback();
    stopJapaneseAudio();
    setNotice(null);
    const ok = await recorder.start();
    if (ok && mode === "ptt" && !holdingRef.current) {
      recorder.cancel();
    }
  }, [busy, exhausted, mode, recorder]);

  const onMicPointerDown = (e: React.PointerEvent) => {
    if (mode !== "ptt") return;
    e.preventDefault();
    holdingRef.current = true;
    void beginRecording();
  };

  const onMicPointerUp = () => {
    if (mode !== "ptt") return;
    holdingRef.current = false;
    if (recorder.micStatus === "recording") void finishAndSend();
  };

  const onMicClick = () => {
    if (mode !== "toggle") return;
    if (recorder.micStatus === "recording") void finishAndSend();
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

  const resetConversationWith = useCallback(
    (overrides?: { presetId?: string; lvl?: VoiceJlptLevel; instruction?: string }) => {
      if (liveActiveRef.current) stopLiveSession();
      recorder.cancel();
      stopJapaneseAudio();
      blobUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
      blobUrlsRef.current = [];
      setItems([]);
      setNotice(null);
      setMissions([]);
      setShowVi({});
      setShadowTarget(null);
      setLevelChange("same");
      const nextId = newSessionId();
      startedSessionRef.current = nextId;
      setSessionId(nextId);
      void startConversation(nextId, overrides);
    },
    [recorder, startConversation, stopLiveSession],
  );

  const resetConversation = () => resetConversationWith();

  const handleSelectPreset = (preset: LiveVoicePreset) => {
    setActivePresetId(preset.id);
    if (preset.pace) setSpeechPace(preset.pace);
    if (preset.focus) setCoachFocus(preset.focus);
    if (token && preset.id !== "custom") {
      resetConversationWith({
        presetId: preset.id,
        instruction: preset.instruction,
      });
    }
  };

  const handleSelectLevel = (lvl: VoiceJlptLevel) => {
    setTargetLevel(lvl);
    setLevel(lvl);
    if (token) {
      resetConversationWith({ lvl });
    }
  };

  const sessionStats = useMemo(() => {
    const userTurns = items.filter((m) => m.role === "user" && !m.pending).length;
    const pronScores = items
      .map((m) => m.pronunciationScore)
      .filter((s): s is number => typeof s === "number");
    const avgPronScore =
      pronScores.length > 0
        ? Math.round(pronScores.reduce((a, b) => a + b, 0) / pronScores.length)
        : null;
    const corrections: SessionReviewCorrection[] = items
      .filter((m) => m.role === "sensei" && m.correction?.hasError)
      .map((m) => ({
        wrongSegment: m.correction?.wrongSegment ?? "",
        correctedSegment: m.correction?.correctedSegment ?? "",
        explanationVi: m.correction?.explanationVi ?? "",
        nativeAlternative: m.correction?.nativeAlternative ?? "",
      }))
      .filter((c) => Boolean(c.correctedSegment));
    const vocabMap = new Map<string, SessionReviewVocab>();
    items.forEach((m) => {
      m.hints?.forEach((h) => {
        if (h.word && !vocabMap.has(h.word)) {
          vocabMap.set(h.word, h);
        }
      });
    });
    return {
      userTurns,
      avgPronScore,
      corrections,
      vocabList: Array.from(vocabMap.values()),
    };
  }, [items]);

  const startShadowingSentence = (sentenceJa: string) => {
    setShadowTarget(sentenceJa);
    void speakTurn({ replyJa: sentenceJa });
  };

  if (status !== "loading" && !token) {
    if (compact) {
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-[#5e4124]">
          <Mic className="h-8 w-8 text-[#b33022]" />
          <p className="font-semibold">
            Đăng nhập để trò chuyện trực tiếp với Haru Sensei
          </p>
          <Link
            href="/login?callbackUrl=%2Fai-tutor"
            className="rounded-full bg-[#2a543d] px-4 py-2 text-xs font-bold text-white"
          >
            Đăng nhập
          </Link>
        </div>
      );
    }

    return (
      <div
        ref={studioWrapRef}
        className={cn(
          "grid h-full min-h-0 bg-[#fdf9ee] lg:grid-cols-12",
          isExpanded && "fixed inset-0 z-[70]",
        )}
      >
        <div className="hidden min-w-0 min-h-0 lg:col-span-4 lg:block">
          <LiveSenseiDesktopStage
            liveActive={false}
            liveStatus="off"
            aiSpeaking={aiSpeaking}
            busy={false}
            callSeconds={0}
            orbPulseRef={orbPulseRef}
            speechPace={speechPace}
            voiceGender={voiceGender}
            coachFocus={coachFocus}
            readCoachingAloud={readCoachingAloud}
            activePresetId={activePresetId}
            customTopicDraft={customTopicDraft}
            canReviewSession={false}
            isGuestPreview
            onStartLive={() => undefined}
            onStopLive={() => undefined}
            onPauseLive={() => undefined}
            onResumeLive={() => undefined}
            onInterruptAi={() => undefined}
            onCommitNow={() => undefined}
            onChangePace={setSpeechPace}
            onChangeGender={setVoiceGender}
            onChangeCoachFocus={setCoachFocus}
            onToggleReadAloud={() => setReadCoachingAloud((v) => !v)}
            onSelectPreset={handleSelectPreset}
            onChangeCustomTopic={setCustomTopicDraft}
            onApplyCustomTopic={() => undefined}
            onSelectLevel={handleSelectLevel}
            onOpenReview={() => undefined}
            level={level}
            score={score}
            levelChange="same"
            missions={[
              { id: 1, titleVi: "Báo số lượng người đi cùng bằng 〜名／〜人", completed: true },
              { id: 2, titleVi: "Gọi 1 món ăn lịch sự với 〜をください", completed: false },
              { id: 3, titleVi: "Hỏi món gợi ý hôm nay hoặc tính tiền", completed: false },
            ]}
            onReset={() => undefined}
          />
        </div>

        <div className="flex min-w-0 min-h-0 flex-col bg-[#fdf9ee] lg:col-span-8">
          <div className="flex items-center justify-between gap-2 border-b border-[#dfd2b5] bg-[#faf3e1] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#b33022]" />
              <span className="text-xs font-extrabold text-[#1a0f08]">
                Xem trước Phòng Đàm Thoại Song Ngữ 1–1
              </span>
              <span className="rounded-full border border-[#d6c297] bg-white px-2 py-0.5 text-[10.5px] font-bold text-[#6b4f39]">
                {level} · {activePreset.label}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleExpandStudio}
              className="hidden items-center gap-1 rounded-full border border-[#d9c79c] bg-white px-2.5 py-1 text-[11px] font-bold text-[#6b4f39] hover:bg-[#f4ebd3] cursor-pointer lg:inline-flex"
            >
              {isExpanded ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
              {isExpanded ? "Thu gọn" : "Toàn màn hình"}
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-[13px] sm:px-5">
            {GUEST_PREVIEW_ITEMS.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#2b5d44] to-[#1e4632] px-3.5 py-2.5 text-white shadow-sm">
                    <div className="text-[11px] font-semibold text-white/80">
                      Mẫu giọng người học (chế độ Live rảnh tay)
                    </div>
                    <div className="text-[14px] font-medium">{m.text}</div>
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex flex-col items-start gap-2">
                  <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-[#d9c9a6] bg-white px-4 py-3 shadow-2xs">
                    <div className="text-[15px] leading-relaxed font-bold text-[#1a0f08]">
                      {m.text}
                    </div>
                    {m.vi && (
                      <div className="mt-1 border-t border-[#efe4ca] pt-1 text-[12.5px] text-[#5e4124]">
                        {m.vi}
                      </div>
                    )}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => void speakTurn({ itemId: m.id, replyJa: m.text })}
                        className="inline-flex items-center gap-1 rounded-full bg-[#e6efe5] px-2.5 py-0.5 text-[11px] font-bold text-[#2a543d] hover:bg-[#d6e6d6] cursor-pointer"
                      >
                        <Volume2 className="h-3 w-3" />
                        {speakingItemId === m.id ? "Đang phát..." : "Nghe thử giọng Sensei"}
                      </button>
                    </div>
                  </div>

                  {m.pronunciationTip && (
                    <div className="max-w-[90%] rounded-xl border border-[#a8c0a8] bg-[#f1f8f2] px-3 py-2 text-xs text-[#1f422d]">
                      <div className="flex items-center justify-between gap-2 font-extrabold">
                        <span>🎯 Nhận xét phát âm mẫu</span>
                        <span className="rounded-full bg-[#2a543d] px-2 py-0.5 text-[10px] text-white">
                          {m.pronunciationScore}/100 điểm
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#d6e6d6]">
                        <div
                          className="h-full rounded-full bg-[#2a543d]"
                          style={{ width: `${m.pronunciationScore}%` }}
                        />
                      </div>
                      <div className="mt-1 leading-snug">{m.pronunciationTip}</div>
                    </div>
                  )}

                  {m.correction?.hasError && (
                    <div className="max-w-[90%] rounded-xl border border-[#d9a899] bg-[#fbeee9] px-3 py-2 text-xs text-[#5a2a1c]">
                      <div className="font-extrabold text-[#8a3a28]">
                        Sửa ngữ cảnh &amp; gợi ý câu bản xứ
                      </div>
                      <div className="mt-0.5">
                        <span className="text-[#8f1f2f] line-through">
                          {m.correction.wrongSegment}
                        </span>{" "}
                        →{" "}
                        <span className="font-bold text-[#2a543d]">
                          {m.correction.correctedSegment}
                        </span>
                      </div>
                      <div className="mt-0.5">{m.correction.explanationVi}</div>
                      <div className="mt-0.5 text-[#6b4f39]">
                        Người Nhật hay nói: <b>{m.correction.nativeAlternative}</b>
                      </div>
                    </div>
                  )}
                </div>
              ),
            )}
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#dfd2b5] bg-gradient-to-r from-[#f7eed7] via-[#fdf9ee] to-[#f4e8cd] px-4 py-3 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="text-xs font-extrabold text-[#1a0f08]">
                Mở phòng đối thoại giọng nói Live 1–1 miễn phí mỗi ngày
              </div>
              <div className="text-[11px] text-[#6b4f39]">
                Tự động chấm phát âm từng âm tiết, sửa lỗi ngay và đồng bộ từ vựng FSRS.
              </div>
            </div>
            <Link
              href="/login?callbackUrl=%2Fai-tutor"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#b33022] px-5 py-2 text-xs font-extrabold text-white shadow hover:bg-[#8f1f2f]"
            >
              <Mic className="h-3.5 w-3.5" /> Đăng nhập để nói ngay →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const recording = recorder.micStatus === "recording";
  const micBlocked =
    recorder.micStatus === "denied" ||
    recorder.micStatus === "unsupported" ||
    liveStream.liveStatus === "denied" ||
    liveStream.liveStatus === "unsupported";
  const inTextMode = textMode || micBlocked;
  const doneCount = missions.filter((m) => m.completed).length;

  const feedBlock = (
    <div className="flex h-full min-w-0 min-h-0 flex-col bg-[#fdf9ee]">
      {/* Compact Header (only when compact drawer OR <lg mobile screen) */}
      <div
        className={cn(
          "space-y-2 border-b border-[#dfd2b5] bg-[#f7eed7]/75",
          compact ? "px-3 py-2" : "px-4 py-2.5 lg:hidden",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-md border px-2 py-0.5 text-[11px] font-extrabold",
                LEVEL_STYLE[level],
              )}
            >
              {level}
              {levelChange === "up" && " ▲"}
              {levelChange === "down" && " ▼"}
            </span>
            <span className="text-[11px] font-bold text-[#6b4f39]">
              {score}/100
            </span>
            {liveActive && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#b33022] px-2 py-0.5 text-[10px] font-extrabold text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                LIVE
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {quota && (
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[10.5px] font-bold",
                  quota.remaining <= 1
                    ? "border-[#d49aa3] bg-[#f1dde0] text-[#8f1f2f]"
                    : "border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]",
                )}
              >
                {quota.remaining}/{quota.limit} lượt
              </span>
            )}
            {sessionStats.userTurns > 0 && (
              <button
                type="button"
                onClick={() => setReviewOpen(true)}
                className="inline-flex items-center gap-1 rounded-full border border-[#cbb78c] bg-white px-2 py-0.5 text-[10px] font-bold text-[#2a543d]"
              >
                <ClipboardList className="h-3 w-3" /> Tổng kết
              </button>
            )}
            {!compact && (
              <button
                type="button"
                onClick={toggleExpandStudio}
                aria-label={isExpanded ? "Thu gọn" : "Toàn màn hình"}
                className="rounded-full p-1 text-[#6b4f39] hover:bg-[#efe3c4]"
              >
                {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
            )}
            <button
              type="button"
              onClick={resetConversation}
              aria-label="Bắt đầu hội thoại mới"
              className="rounded-full p-1 text-[#6b4f39] hover:bg-[#efe3c4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile/Compact pace + level quick strip */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10.5px]">
          <div className="inline-flex rounded-lg border border-[#d6c297] bg-white/75 p-0.5 font-bold">
            {VOICE_JLPT_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelectLevel(lvl)}
                className={cn(
                  "rounded px-1.5 py-0.5 transition",
                  level === lvl ? "bg-[#2a543d] text-white" : "text-[#6b4f39]",
                )}
              >
                {lvl}
              </button>
            ))}
          </div>
          {missions.length > 0 && (
            <span className="font-bold text-[#8c6534]">
              Nhiệm vụ: {doneCount}/{missions.length}
            </span>
          )}
        </div>

        {/* Mobile quick roleplay scenario strip */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 lg:hidden">
          {LIVE_VOICE_PRESETS.filter((p) => p.id !== "custom").map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={cn(
                "shrink-0 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold transition cursor-pointer",
                activePresetId === preset.id
                  ? "border-[#7b1f15] bg-[#b33022] text-white"
                  : "border-[#d6c297] bg-white text-[#4a3a2a]",
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Right-Pane Header */}
      {!compact && (
        <div className="hidden items-center justify-between gap-2 border-b border-[#dfd2b5] bg-[#faf3e1] px-4 py-2 lg:flex">
          <div className="flex min-w-0 items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-[#b33022]" />
            <span className="whitespace-nowrap text-xs font-extrabold text-[#1a0f08]">
              Bản ghi song ngữ trực tiếp
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#d6c297] bg-white px-2 py-0.5 text-[10.5px] font-bold text-[#6b4f39]">
              {level} · {activePreset.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="truncate text-[11px] font-semibold text-[#6b4f39]">
              Bấm <b>Nhại theo</b> để Sensei chấm khớp từng âm tiết
            </span>
            <button
              type="button"
              onClick={toggleExpandStudio}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#d9c79c] bg-white px-2.5 py-1 text-[11px] font-bold text-[#6b4f39] hover:bg-[#f4ebd3] cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
              {isExpanded ? "Thu gọn" : "Toàn màn hình"}
            </button>
          </div>
        </div>
      )}

      {/* Streaming Dialogue Messages */}
      <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto px-3.5 py-3.5 text-[13px] sm:px-5">
        {items.length === 0 && !notice && (
          <div className="py-10 text-center text-xs text-[#6b4f39]">
            Haru Sensei đang chuẩn bị lớp học trực tiếp…
          </div>
        )}

        {items.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end">
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl rounded-br-sm bg-gradient-to-br from-[#2b5d44] to-[#1e4632] px-3.5 py-2.5 text-white shadow-sm",
                  m.pending && "animate-pulse",
                )}
              >
                {m.audioUrl && (
                  <RecordedClipPlayer
                    audioUrl={m.audioUrl}
                    durationMs={m.audioDurationMs}
                  />
                )}
                <div className="text-[14px] leading-snug font-medium">
                  {m.pending ? "Đang nghe & phân tích phát âm…" : m.text}
                </div>
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex flex-col items-start gap-2">
              <div className="max-w-[94%] rounded-2xl rounded-bl-sm border border-[#d9c9a6] bg-white px-4 py-3 shadow-2xs">
                <div className="text-[15.5px] leading-relaxed font-bold text-[#1a0f08]">
                  {m.text}
                </div>
                {/* Show Vietnamese translation directly underneath (toggleable to blind-listen) */}
                {m.vi && showVi[m.id] !== false && (
                  <div className="mt-1 border-t border-[#efe4ca] pt-1 text-[12.5px] leading-snug text-[#5e4124]">
                    {m.vi}
                  </div>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      void speakTurn({
                        itemId: m.id,
                        replyJa: m.text,
                      })
                    }
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition cursor-pointer",
                      speakingItemId === m.id
                        ? "bg-[#2a543d] text-white"
                        : "bg-[#e6efe5] text-[#2a543d] hover:bg-[#d6e6d6]",
                    )}
                  >
                    <Volume2 className="h-3 w-3" />
                    {speakingItemId === m.id ? "Đang phát..." : "Nghe Sensei"}
                  </button>
                  <button
                    type="button"
                    onClick={() => startShadowingSentence(m.text)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition cursor-pointer",
                      shadowTarget === m.text
                        ? "bg-[#b33022] text-white"
                        : "bg-[#fbeae7] text-[#9b2519] hover:bg-[#f6d6cf]",
                    )}
                  >
                    <Repeat className="h-3 w-3" />
                    {shadowTarget === m.text ? "Đang nhại mẫu này" : "Nhại theo"}
                  </button>
                  {m.vi && (
                    <button
                      type="button"
                      onClick={() =>
                        setShowVi((p) => ({
                          ...p,
                          [m.id]: p[m.id] === false,
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#f6ebd0] px-2.5 py-0.5 text-[11px] font-bold text-[#7e541c] hover:bg-[#efe0bb] cursor-pointer"
                    >
                      <Languages className="h-3 w-3" />
                      {showVi[m.id] === false ? "Hiện nghĩa Việt" : "Ẩn nghĩa"}
                    </button>
                  )}
                </div>
              </div>

              {/* Direct Pronunciation Coach Feedback */}
              {m.pronunciationTip && (
                <div className="max-w-[92%] rounded-xl border border-[#a8c0a8] bg-[#f1f8f2] px-3 py-2 text-xs text-[#1f422d]">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold">
                    <span>🎯 Nhận xét phát âm</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          void speakTurn({
                            itemId: `${m.id}-tip`,
                            tipVi: m.pronunciationTip,
                            speakTip: true,
                          })
                        }
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-extrabold transition cursor-pointer",
                          speakingItemId === `${m.id}-tip`
                            ? "bg-[#b33022] text-white"
                            : "bg-white text-[#2a543d] border border-[#a8c0a8] hover:bg-[#e6efe5]",
                        )}
                      >
                        <Volume2 className="h-3 w-3" />
                        {speakingItemId === `${m.id}-tip`
                          ? "Đang cà khịa..."
                          : "Nghe nhận xét"}
                      </button>
                      {typeof m.pronunciationScore === "number" && (
                        <span className="rounded-full bg-[#2a543d] px-2 py-0.5 text-[10px] text-white">
                          {m.pronunciationScore}/100 điểm
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-0.5 leading-snug">{m.pronunciationTip}</div>
                  {typeof m.pronunciationScore === "number" && (
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#d6e6d6]">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          m.pronunciationScore >= 85
                            ? "bg-[#2a543d]"
                            : m.pronunciationScore >= 65
                              ? "bg-[#d99b38]"
                              : "bg-[#b33022]",
                        )}
                        style={{ width: `${m.pronunciationScore}%` }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Grammar / Natural Expression Correction */}
              {m.correction?.hasError && (
                <div className="max-w-[92%] rounded-xl border border-[#d9a899] bg-[#fbeee9] px-3 py-2 text-xs text-[#5a2a1c]">
                  <div className="font-extrabold text-[#8a3a28]">
                    Sensei sửa nhẹ cho tự nhiên nhé
                  </div>
                  <div className="mt-0.5">
                    <span className="text-[#8f1f2f] line-through">
                      {m.correction.wrongSegment}
                    </span>
                    {" → "}
                    <span className="font-bold text-[#2a543d]">
                      {m.correction.correctedSegment}
                    </span>
                  </div>
                  {m.correction.explanationVi && (
                    <div className="mt-0.5">{m.correction.explanationVi}</div>
                  )}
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
                    >
                      <b>{h.word}</b> {h.reading && `(${h.reading})`} ·{" "}
                      {h.meaningVi}
                    </span>
                  ))}
                </div>
              )}

              {m.suggested?.ja && (
                <button
                  type="button"
                  disabled={busy || exhausted}
                  onClick={() => {
                    if (inTextMode) {
                      setTextDraft(m.suggested?.ja ?? "");
                    } else {
                      void speakTurn({ replyJa: m.suggested?.ja ?? "" });
                    }
                  }}
                  className="flex max-w-[92%] items-start gap-1.5 rounded-xl border border-dashed border-[#a8c0a8] bg-[#f3f8f1] px-2.5 py-1.5 text-left text-xs text-[#2a543d] hover:bg-[#e6efe5] disabled:opacity-50 cursor-pointer"
                >
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <b>
                      {inTextMode
                        ? "Gợi ý (bấm điền):"
                        : "Gợi ý trả lời (bấm nghe mẫu):"}
                    </b>{" "}
                    {m.suggested.ja}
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

      {/* Transient Error / Hint Notice */}
      {notice && (
        <div className="mx-3 mb-2 flex items-start justify-between gap-2 rounded-lg border border-[#e3c58a] bg-[#fff6dd] px-3 py-2 text-xs text-[#7e541c]">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Đóng thông báo"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Quota Exhausted Upsell OR Interactive Input Controls */}
      {exhausted && quota ? (
        <div className="m-3 rounded-2xl border border-[#d1b479] bg-gradient-to-br from-[#fff8e4] to-[#f6ebd0] p-4 text-center shadow-sm">
          <Crown className="mx-auto h-6 w-6 text-[#b8860b]" />
          {quota.plan === "FREE" && quota.proBillingEnabled ? (
            <>
              <p className="mt-1 text-sm font-extrabold text-[#5e4124]">
                Bạn đã dùng hết {quota.limit} lượt nói miễn phí hôm nay
              </p>
              <p className="mt-0.5 text-xs text-[#6b4f39]">
                Nâng cấp Haru Pro để mở 60 lượt hội thoại giọng nói mỗi ngày cùng
                Sensei 1–1.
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
              Hôm nay bạn đã nói hết {quota.limit} lượt. Hẹn gặp lại sau 00:00
              nhé!
            </p>
          )}
        </div>
      ) : (
        <div className="border-t border-[#dfd2b5] bg-[#f7eed7]/85 px-3 py-2.5">
          {/* Active Shadowing Target Bar */}
          {shadowTarget && (
            <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-[#d49aa3] bg-[#fff5f4] px-3 py-1.5 text-xs text-[#8f1f2f]">
              <div className="min-w-0 truncate">
                <b>🎯 Đang luyện nhại phát âm:</b> {shadowTarget}
              </div>
              <button
                type="button"
                onClick={() => setShadowTarget(null)}
                className="shrink-0 font-extrabold underline cursor-pointer"
              >
                Thoát nhại
              </button>
            </div>
          )}

          {/* Quick Prompt Reply Chips */}
          {!busy && (
            <div className="mb-2 flex gap-1.5 overflow-x-auto pb-0.5">
              {QUICK_PROMPT_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    unlockAudioPlayback();
                    stopJapaneseAudio();
                    void sendTurn({ userSpeech: chip });
                  }}
                  className="shrink-0 rounded-full border border-[#d6c297] bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#5e4124] hover:border-[#2a543d] hover:text-[#2a543d] cursor-pointer"
                >
                  + {chip}
                </button>
              ))}
            </div>
          )}

          {/* 3 Input Modes + Text Mode Switch */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-full border border-[#d9c79c] bg-white/80 p-0.5 text-[11px] font-bold">
              {(
                [
                  { id: "live", label: "Nói trực tiếp" },
                  { id: "ptt", label: "Nhấn giữ" },
                  { id: "toggle", label: "Bấm nói/gửi" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  disabled={recording || (liveActive && m.id !== "live")}
                  onClick={() => {
                    if (m.id !== "live" && liveActive) stopLiveSession();
                    setTextMode(false);
                    setMode(m.id);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors cursor-pointer disabled:opacity-50",
                    mode === m.id && !inTextMode
                      ? m.id === "live"
                        ? "bg-[#b33022] text-white"
                        : "bg-[#2a543d] text-white"
                      : "text-[#6b4f39]",
                  )}
                >
                  {m.id === "live" && (
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        liveActive
                          ? "animate-pulse bg-white"
                          : mode === "live"
                            ? "bg-[#ffdfc2]"
                            : "bg-[#b33022]",
                      )}
                    />
                  )}
                  {m.label}
                </button>
              ))}
            </div>
            {!micBlocked && (
              <button
                type="button"
                onClick={() => {
                  if (!textMode && liveActive) stopLiveSession();
                  setTextMode((v) => !v);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6b4f39] hover:text-[#2a543d] cursor-pointer"
              >
                <Keyboard className="h-3.5 w-3.5" />
                {textMode ? "Quay lại Mic" : "Nhập văn bản"}
              </button>
            )}
          </div>

          {micBlocked && (
            <p className="mb-2 text-[11px] text-[#8a3a28]">
              {recorder.micStatus === "denied" ||
              liveStream.liveStatus === "denied"
                ? "Chưa có quyền micro — hãy cấp quyền micro trên trình duyệt hoặc nhập văn bản bên dưới."
                : "Trình duyệt chưa hỗ trợ Web Audio thu âm — bạn có thể nhập văn bản bên dưới."}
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
                placeholder="Nhập câu tiếng Nhật (hoặc yêu cầu bằng tiếng Việt)…"
                className="min-w-0 flex-1 rounded-full border border-[#d9c79c] bg-white px-3.5 py-2 text-sm text-[#1a0f08] outline-none focus:border-[#2a543d]"
              />
              <button
                type="submit"
                disabled={busy || !textDraft.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2a543d] text-white disabled:opacity-40 cursor-pointer"
                aria-label="Gửi"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          ) : mode === "live" ? (
            <div className="flex flex-wrap items-center gap-2.5">
              {!liveActive ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void startLiveSession()}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] to-[#234833] px-4 py-2 text-xs font-extrabold text-[#fff9eb] shadow-md transition hover:brightness-110 cursor-pointer disabled:opacity-50"
                >
                  <Phone className="h-4 w-4" />
                  Bắt đầu nói chuyện trực tiếp (Stream Live)
                </button>
              ) : (
                <div className="flex flex-1 flex-wrap items-center gap-2">
                  <div className="flex min-w-[160px] flex-1 items-center gap-2.5 rounded-full border border-[#d6c297] bg-white/90 px-3 py-1.5">
                    <span
                      className={cn(
                        "h-2.5 w-2.5 shrink-0 rounded-full",
                        liveStream.liveStatus === "capturing"
                          ? "animate-ping bg-[#b33022]"
                          : aiSpeaking
                            ? "animate-pulse bg-[#2a543d]"
                            : busy
                              ? "animate-pulse bg-[#c78a22]"
                              : "bg-[#2a543d]",
                      )}
                    />
                    <canvas
                      ref={canvasRef}
                      width={180}
                      height={26}
                      className="h-6 min-w-[80px] flex-1"
                      aria-hidden="true"
                    />
                    <span className="shrink-0 text-[10.5px] font-bold text-[#5e4124]">
                      {busy
                        ? "Sensei đang trả lời…"
                        : aiSpeaking
                          ? "Sensei đang nói"
                          : liveStream.liveStatus === "capturing"
                            ? "Đang thu câu của bạn…"
                            : liveStream.liveStatus === "paused"
                              ? "Tạm im"
                              : "Stream is live · Mời bạn nói"}
                    </span>
                  </div>

                  {aiSpeaking && (
                    <button
                      type="button"
                      onClick={handleInterruptAi}
                      className="inline-flex items-center gap-1 rounded-full border border-[#b33022] bg-[#fbeae7] px-3 py-1.5 text-[11px] font-extrabold text-[#b33022] cursor-pointer"
                    >
                      <Hand className="h-3.5 w-3.5" /> Ngắt lời
                    </button>
                  )}

                  {liveStream.liveStatus === "capturing" && (
                    <button
                      type="button"
                      onClick={() => liveStream.commitNow()}
                      className="inline-flex items-center gap-1 rounded-full bg-[#2a543d] px-3 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                    >
                      Gửi ngay
                    </button>
                  )}

                  {!aiSpeaking && !busy && (
                    <button
                      type="button"
                      onClick={() =>
                        liveStream.liveStatus === "paused"
                          ? liveStream.resumeLive()
                          : liveStream.pauseLive()
                      }
                      aria-label={
                        liveStream.liveStatus === "paused"
                          ? "Mở lại mic"
                          : "Tạm im"
                      }
                      className="rounded-full border border-[#cbb78c] bg-white p-2 text-[#2b1d14] hover:bg-[#f4ebd3] cursor-pointer"
                    >
                      {liveStream.liveStatus === "paused" ? (
                        <Mic className="h-3.5 w-3.5 text-[#2a543d]" />
                      ) : (
                        <Pause className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={stopLiveSession}
                    className="inline-flex items-center gap-1 rounded-full bg-[#b33022] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#8f1f2f] cursor-pointer"
                  >
                    <PhoneOff className="h-3.5 w-3.5" /> Tắt Live
                  </button>
                </div>
              )}
              {!liveActive && (
                <p className="text-[11px] text-[#6b4f39]">
                  Tự động nhận diện giọng nói và gửi câu sau khi bạn ngừng ~1.2 giây.
                </p>
              )}
            </div>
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
                  if (
                    mode === "ptt" &&
                    (e.key === " " || e.key === "Enter") &&
                    !e.repeat
                  ) {
                    e.preventDefault();
                    holdingRef.current = true;
                    void beginRecording();
                  }
                }}
                onKeyUp={(e) => {
                  if (mode === "ptt" && (e.key === " " || e.key === "Enter")) {
                    holdingRef.current = false;
                    if (recorder.micStatus === "recording") void finishAndSend();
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
                  "relative flex h-12 w-12 shrink-0 touch-none items-center justify-center rounded-full border-2 text-white shadow-md transition-all select-none cursor-pointer",
                  recording
                    ? "scale-110 border-[#8f1f2f] bg-[#b33022] shadow-[0_0_0_6px_rgba(179,48,34,0.18)]"
                    : "border-[#1e4632] bg-gradient-to-br from-[#2b5d44] to-[#1e4632] hover:brightness-110",
                  busy && "opacity-60",
                )}
              >
                {recording && mode === "toggle" ? (
                  <Square className="h-4.5 w-4.5 fill-current" />
                ) : (
                  <Mic className="h-5 w-5" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                {recording ? (
                  <canvas
                    ref={canvasRef}
                    width={240}
                    height={36}
                    className="h-9 w-full"
                    aria-hidden="true"
                  />
                ) : (
                  <p className="text-xs text-[#6b4f39]">
                    {busy
                      ? "Haru Sensei đang nghe và phân tích…"
                      : recorder.micStatus === "requesting"
                        ? "Đang xin quyền micro…"
                        : mode === "ptt"
                          ? "Giữ nút mic, nói xong thì thả tay để gửi."
                          : "Bấm mic để bắt đầu, bấm lại để gửi."}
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

  if (compact) {
    return (
      <>
        {feedBlock}
        <VoiceSessionReviewModal
          open={reviewOpen}
          onClose={() => setReviewOpen(false)}
          level={level}
          score={score}
          turnsCount={sessionStats.userTurns}
          avgPronScore={sessionStats.avgPronScore}
          missionsDone={doneCount}
          missionsTotal={missions.length}
          corrections={sessionStats.corrections}
          vocabList={sessionStats.vocabList}
          onSpeakSample={(ja) => void speakTurn({ replyJa: ja })}
        />
      </>
    );
  }

  return (
    <div
      ref={studioWrapRef}
      className={cn(
        "grid h-full min-h-0 bg-[#fdf9ee] lg:grid-cols-12",
        isExpanded && "fixed inset-0 z-[70]",
      )}
    >
      <div className="hidden min-w-0 min-h-0 lg:col-span-4 lg:block">
        <LiveSenseiDesktopStage
          liveActive={liveActive}
          liveStatus={liveStream.liveStatus}
          aiSpeaking={aiSpeaking}
          busy={busy}
          callSeconds={callSeconds}
          orbPulseRef={orbPulseRef}
          speechPace={speechPace}
          voiceGender={voiceGender}
          coachFocus={coachFocus}
          readCoachingAloud={readCoachingAloud}
          activePresetId={activePresetId}
          customTopicDraft={customTopicDraft}
          canReviewSession={sessionStats.userTurns > 0}
          onStartLive={() => void startLiveSession()}
          onStopLive={stopLiveSession}
          onPauseLive={() => liveStream.pauseLive()}
          onResumeLive={() => liveStream.resumeLive()}
          onInterruptAi={handleInterruptAi}
          onCommitNow={() => liveStream.commitNow()}
          onChangePace={setSpeechPace}
          onChangeGender={setVoiceGender}
          onChangeCoachFocus={setCoachFocus}
          onToggleReadAloud={() => setReadCoachingAloud((v) => !v)}
          onSelectPreset={handleSelectPreset}
          onChangeCustomTopic={setCustomTopicDraft}
          onApplyCustomTopic={() =>
            resetConversationWith({
              presetId: "custom",
              instruction: effectiveInstruction,
            })
          }
          onSelectLevel={handleSelectLevel}
          onOpenReview={() => setReviewOpen(true)}
          level={level}
          score={score}
          levelChange={levelChange}
          missions={missions}
          quotaText={
            quota ? `${quota.remaining}/${quota.limit} lượt` : undefined
          }
          quotaLow={Boolean(quota && quota.remaining <= 1)}
          onReset={resetConversation}
        />
      </div>
      <div className="min-w-0 min-h-0 lg:col-span-8">{feedBlock}</div>
      <VoiceSessionReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        level={level}
        score={score}
        turnsCount={sessionStats.userTurns}
        avgPronScore={sessionStats.avgPronScore}
        missionsDone={doneCount}
        missionsTotal={missions.length}
        corrections={sessionStats.corrections}
        vocabList={sessionStats.vocabList}
        onSpeakSample={(ja) => void speakTurn({ replyJa: ja })}
      />
    </div>
  );
}
