"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Crown,
  Mic,
  PhoneOff,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import { ApiError, apiGet, apiPost } from "@/lib/api-client";
import {
  loadLocalAiMemory,
  mergeClientAiMemory,
  sanitizeMemoryPayload,
  saveLocalAiMemory,
  type AiUserMemory,
} from "@/lib/ai-memory";
import {
  prefetchJapaneseSpeech,
  speakJapanese,
  speakVietnamese,
  stopJapaneseAudio,
  unlockAudioPlayback,
} from "@/lib/japanese";
import {
  pickFreshRandomTopic,
  VOICE_TOPIC_POOLS,
  type QuickVoiceCategory,
  type VoiceTopicSeed,
} from "@/lib/voice-topics";
import { HaruRobotFull3D } from "@/components/japanese/HaruAiAvatar3D";
import { RoleplayScenarioPicker } from "@/components/japanese/RoleplayScenarioPicker";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { ProPaywallCard } from "@/components/pro-paywall";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  PronunciationFeedback,
  RoleplayScenarioOption,
  RoleplaySuggestedReply,
} from "@/types";

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: { results: ArrayLike<{ 0?: { transcript?: string } }> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface RoleplayApiData {
  scenario?: string;
  scenarioTitle?: string;
  transcript?: string;
  detectedLang?: "vi" | "ja";
  speakLang?: "vi" | "ja";
  spokenReply?: string;
  spokenViFeedback?: string;
  jpReply: string;
  romaji?: string;
  viMeaning: string;
  kanjiBreakdown?: string;
  coachingTip?: string;
  pronunciationFeedback?: PronunciationFeedback;
  suggestedReplies?: RoleplaySuggestedReply[];
  userMemory?: AiUserMemory;
  memoryUpdated?: boolean;
}

interface RoleplayTurn {
  role: "user" | "assistant";
  content: string;
}

function pickSupportedRecorderMime(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
  ];
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c)) return c;
  }
  return "";
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === "string" ? reader.result : "";
      const comma = res.indexOf(",");
      resolve(comma >= 0 ? res.slice(comma + 1) : res);
    };
    reader.onerror = () => reject(new Error("Audio read failed"));
    reader.readAsDataURL(blob);
  });
}

export function VoiceRoleplayPanel({
  compact = false,
  active = true,
}: {
  compact?: boolean;
  active?: boolean;
}) {
  const { data: session, status } = useSession();
  const isPro =
    session?.user?.plan === "PRO" || session?.user?.role === "ADMIN";
  const { data: quotaRes } = useQuery({
    queryKey: ["ai-quota", session?.accessToken],
    queryFn: () =>
      apiGet<{ proBillingEnabled?: boolean }>(
        "/ai/quota",
        session?.accessToken,
      ),
    enabled: status === "authenticated",
    staleTime: 60_000,
  });
  const canUseVoicePro =
    isPro || quotaRes?.data?.proBillingEnabled === false;

  const [callActive, setCallActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechDetected, setSpeechDetected] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [serverProBlocked, setServerProBlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(() =>
    compact ? "free" : "daily",
  );
  const [teacherMicLang, setTeacherMicLang] = useState<"vi-VN" | "ja-JP">("vi-VN");
  const [bilingualVoice, setBilingualVoice] = useState<boolean>(true);
  const [senseiGender, setSenseiGender] = useState<"male" | "female">("male");
  const [lastTurn, setLastTurn] = useState<RoleplayApiData | null>(null);
  const [textInput, setTextInput] = useState("");
  const [liveCaption, setLiveCaption] = useState("");
  const [historyLog, setHistoryLog] = useState<RoleplayTurn[]>([]);
  const [activeTopicBadge, setActiveTopicBadge] = useState<string | null>(null);
  const [quickPreviews, setQuickPreviews] = useState<
    Record<QuickVoiceCategory, VoiceTopicSeed>
  >(() => ({
    scenario: VOICE_TOPIC_POOLS.scenario[0],
    speaking: VOICE_TOPIC_POOLS.speaking[0],
    quiz: VOICE_TOPIC_POOLS.quiz[0],
  }));
  const compactScrollRef = useRef<HTMLDivElement | null>(null);
  const lastTurnRef = useRef<RoleplayApiData | null>(null);
  const recentTopicIdsRef = useRef<string[]>([]);

  const { data: scenariosRes } = useQuery({
    queryKey: ["ai-roleplay-scenarios"],
    queryFn: () => apiGet<RoleplayScenarioOption[]>("/ai/roleplay-scenarios"),
    staleTime: 10 * 60 * 1000,
  });

  const scenarios = useMemo(() => scenariosRes?.data ?? [], [scenariosRes?.data]);
  const studioScenarios = useMemo(
    () => scenarios.filter((s) => s.id !== "free"),
    [scenarios],
  );
  const activeScenarioMeta = useMemo(
    () => scenarios.find((s) => s.id === selectedScenarioId) ?? null,
    [scenarios, selectedScenarioId],
  );
  const selectedScenarioRef = useRef<string>(compact ? "free" : "daily");
  const teacherMicLangRef = useRef<"vi-VN" | "ja-JP">("vi-VN");
  const bilingualVoiceRef = useRef<boolean>(true);
  const senseiGenderRef = useRef<"male" | "female">("male");
  useEffect(() => {
    selectedScenarioRef.current = selectedScenarioId;
  }, [selectedScenarioId]);
  useEffect(() => {
    teacherMicLangRef.current = teacherMicLang;
  }, [teacherMicLang]);
  useEffect(() => {
    bilingualVoiceRef.current = bilingualVoice;
  }, [bilingualVoice]);
  useEffect(() => {
    senseiGenderRef.current = senseiGender;
  }, [senseiGender]);
  useEffect(() => {
    lastTurnRef.current = lastTurn;
  }, [lastTurn]);
  useEffect(() => {
    if (compact && compactScrollRef.current) {
      compactScrollRef.current.scrollTop = compactScrollRef.current.scrollHeight;
    }
  }, [compact, historyLog, loading]);

  const rerollQuickTopics = useCallback(() => {
    const nextScenario = pickFreshRandomTopic("scenario", recentTopicIdsRef.current);
    const nextSpeaking = pickFreshRandomTopic("speaking", recentTopicIdsRef.current);
    const nextQuiz = pickFreshRandomTopic("quiz", recentTopicIdsRef.current);
    setQuickPreviews({
      scenario: nextScenario,
      speaking: nextSpeaking,
      quiz: nextQuiz,
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      rerollQuickTopics();
    }, 0);
    return () => clearTimeout(t);
  }, [rerollQuickTopics]);

  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const liveCaptionRef = useRef<string>("");

  const micCapable = useSyncExternalStore(
    () => () => {},
    () =>
      typeof window !== "undefined" &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof MediaRecorder !== "undefined",
    () => true,
  );

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const discardRecordingRef = useRef(false);
  const vadTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const speakGenRef = useRef(0);
  const callActiveRef = useRef(false);
  const isBusyRef = useRef(false);
  const speechDetectedRef = useRef(false);
  const turnsRef = useRef<RoleplayTurn[]>([]);
  const startRecordingSegmentRef = useRef<() => void>(() => {});

  const clearSegmentTimers = useCallback(() => {
    if (vadTimerRef.current) {
      clearInterval(vadTimerRef.current);
      vadTimerRef.current = null;
    }
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const stopActiveRecorder = useCallback(
    (discard: boolean) => {
      clearSegmentTimers();
      if (speechRecRef.current) {
        try {
          speechRecRef.current.stop();
        } catch {
          // ignore
        }
        speechRecRef.current = null;
      }
      discardRecordingRef.current = discard;
      const rec = recorderRef.current;
      recorderRef.current = null;
      if (rec && rec.state !== "inactive") {
        try {
          rec.stop();
        } catch {
          // ignore
        }
      }
      speechDetectedRef.current = false;
      setListening(false);
      setSpeechDetected(false);
      setMicLevel(0);
    },
    [clearSegmentTimers],
  );

  const teardownMediaHardware = useCallback(() => {
    stopActiveRecorder(true);
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  }, [stopActiveRecorder]);

  const endLiveCall = useCallback(() => {
    callActiveRef.current = false;
    setCallActive(false);
    liveCaptionRef.current = "";
    setLiveCaption("");
    teardownMediaHardware();
    speakGenRef.current += 1;
    stopJapaneseAudio();
    setSpeaking(false);
  }, [teardownMediaHardware]);

  useEffect(() => {
    if (!active && callActiveRef.current) {
      endLiveCall();
    }
  }, [active, endLiveCall]);

  useEffect(() => {
    return () => {
      endLiveCall();
    };
  }, [endLiveCall]);

  const scheduleNextSegment = useCallback((delayMs = 220) => {
    if (!callActiveRef.current || isBusyRef.current) return;
    if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
    restartTimerRef.current = setTimeout(() => {
      if (callActiveRef.current && !isBusyRef.current) {
        startRecordingSegmentRef.current();
      }
    }, delayMs);
  }, []);

  const submitVoiceClip = useCallback(
    async (audioBase64: string, audioMimeType: string) => {
      if (!session?.accessToken) return;
      if (audioBase64.length > 2_621_440) {
        setErrorMsg(
          "Đoạn ghi âm quá dài (vượt quá 2.5 MB). Vui lòng nói câu ngắn gọn dưới ~45 giây để hệ thống xử lý mượt mà nhé!",
        );
        return;
      }
      isBusyRef.current = true;
      stopActiveRecorder(true);
      setLoading(true);
      setErrorMsg(null);
      setServerProBlocked(false);

      const selectedHistory = turnsRef.current.slice(-8);
      const speechHint = liveCaptionRef.current.trim();
      liveCaptionRef.current = "";

      try {
        const currentMem = loadLocalAiMemory();
        const isJaOnlyTurn = !compact || selectedScenarioRef.current !== "free";
        const res = await apiPost<RoleplayApiData>(
          "/ai/voice-roleplay",
          {
            scenario: selectedScenarioRef.current,
            immersionMode: isJaOnlyTurn ? "ja-only" : "teacher-natural",
            userSpeech: speechHint || undefined,
            audioBase64,
            audioMimeType,
            preferredLang: isJaOnlyTurn ? "ja" : "auto",
            userProfile: sanitizeMemoryPayload(currentMem),
            history: selectedHistory,
          },
          session.accessToken,
        );

        const data = res.data;
        if (data.userMemory) {
          saveLocalAiMemory(mergeClientAiMemory(currentMem, data.userMemory));
        }
        const transcript = data.transcript?.trim() || speechHint;

        // Only ignore if audio had zero recognizable speech AND zero response
        if (!transcript && !data.jpReply && !data.viMeaning) {
          return;
        }

        const spokenText = (
          data.spokenReply?.trim() ||
          (isJaOnlyTurn || data.speakLang === "ja" ? data.jpReply : data.viMeaning)
        ).trim();

        const nextTurns: RoleplayTurn[] = [
          ...turnsRef.current,
          ...(transcript ? [{ role: "user" as const, content: transcript }] : []),
          {
            role: "assistant",
            content:
              isJaOnlyTurn || !data.jpReply || data.jpReply === spokenText
                ? spokenText || data.jpReply
                : `${spokenText} (${data.jpReply})`,
          },
        ];
        turnsRef.current = nextTurns;
        setHistoryLog(nextTurns);
        setLastTurn(data);
        setLiveCaption("");

        const gen = ++speakGenRef.current;
        setSpeaking(true);
        try {
          const hasJp = /[\u3040-\u30ff\u4e00-\u9faf]/.test(data.jpReply || "");
          const activeGender = senseiGenderRef.current;
          if (isJaOnlyTurn) {
            await speakJapanese(spokenText || data.jpReply, 0.98, {
              gender: activeGender,
              style: "neutral",
            });
          } else {
            const viFollow = (
              data.spokenViFeedback?.trim() ||
              data.viMeaning?.trim() ||
              ""
            ).trim();
            if (bilingualVoiceRef.current && viFollow) {
              void prefetchJapaneseSpeech(viFollow, {
                lang: "vi",
                gender: activeGender,
                style: "sensei",
              });
            }
            if (hasJp) {
              await speakJapanese(data.jpReply, 0.98, {
                gender: activeGender,
                style: "sensei",
              });
            }
            if (speakGenRef.current === gen && bilingualVoiceRef.current && viFollow) {
              if (hasJp) {
                await new Promise((r) => setTimeout(r, 80));
              }
              if (speakGenRef.current === gen) {
                await speakVietnamese(viFollow, 1.0, {
                  gender: activeGender,
                  style: "sensei",
                });
              }
            }
          }
        } finally {
          if (speakGenRef.current === gen) {
            setSpeaking(false);
          }
        }
      } catch (err) {
        if (err instanceof ApiError && err.statusCode === 403) {
          setServerProBlocked(true);
          endLiveCall();
        } else {
          setErrorMsg(
            err instanceof Error
              ? err.message
              : "Không thể kết nối Haru Voice AI.",
          );
        }
      } finally {
        setLoading(false);
        isBusyRef.current = false;
        scheduleNextSegment(220);
      }
    },
    [compact, endLiveCall, scheduleNextSegment, session?.accessToken, stopActiveRecorder],
  );

  const startRecordingSegment = useCallback(() => {
    if (!callActiveRef.current || isBusyRef.current) return;
    const stream = mediaStreamRef.current;
    if (
      !stream ||
      stream.getAudioTracks().every((t) => t.readyState !== "live")
    ) {
      return;
    }

    stopActiveRecorder(true);
    discardRecordingRef.current = false;
    recordedChunksRef.current = [];

    const mimeType = pickSupportedRecorderMime();
    let rec: MediaRecorder;
    try {
      rec = mimeType
        ? new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 48_000 })
        : new MediaRecorder(stream, { audioBitsPerSecond: 48_000 });
    } catch {
      rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    }

    recorderRef.current = rec;
    let hasVoice = false;
    let voiceHits = 0;
    let silentMs = 0;
    let elapsedMs = 0;
    let ambientSum = 0;
    let ambientFrames = 0;
    let adaptiveThreshold = 0.015;

    rec.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        recordedChunksRef.current.push(ev.data);
      }
    };

    rec.onstop = () => {
      clearSegmentTimers();
      speechDetectedRef.current = false;
      setListening(false);
      setSpeechDetected(false);
      setMicLevel(0);

      const wasDiscarded = discardRecordingRef.current;
      const chunks = recordedChunksRef.current;
      recordedChunksRef.current = [];

      if (wasDiscarded || !callActiveRef.current || !hasVoice) {
        if (!wasDiscarded && callActiveRef.current && !isBusyRef.current) {
          scheduleNextSegment(220);
        }
        return;
      }

      const finalMime = rec.mimeType || mimeType || "audio/webm";
      const blob = new Blob(chunks, { type: finalMime });
      if (blob.size < 1600) {
        scheduleNextSegment(220);
        return;
      }

      void blobToBase64(blob)
        .then((audioBase64) => {
          if (!callActiveRef.current) return;
          void submitVoiceClip(
            audioBase64,
            finalMime.split(";")[0] || "audio/webm",
          );
        })
        .catch(() => {
          scheduleNextSegment(300);
        });
    };

    try {
      rec.start(250);
    } catch {
      scheduleNextSegment(300);
      return;
    }

    setListening(true);
    setSpeechDetected(false);

    // Optional live interim speech captioning in Chrome/Edge
    if (typeof window !== "undefined") {
      try {
        const w = window as unknown as {
          SpeechRecognition?: new () => BrowserSpeechRecognition;
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        };
        const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
        if (Ctor) {
          const recCaption = new Ctor();
          const useJaOnlyCaption =
            !compact || selectedScenarioRef.current !== "free";
          recCaption.lang = useJaOnlyCaption
            ? "ja-JP"
            : teacherMicLangRef.current;
          recCaption.interimResults = true;
          recCaption.continuous = true;
          recCaption.onresult = (ev) => {
            const parts: string[] = [];
            for (let i = 0; i < ev.results.length; i++) {
              const t = ev.results[i]?.[0]?.transcript;
              if (t) parts.push(t);
            }
            const joined = parts.join(" ").trim();
            if (joined) {
              liveCaptionRef.current = joined;
              setLiveCaption(joined);
            }
          };
          recCaption.onerror = () => undefined;
          recCaption.start();
          speechRecRef.current = recCaption;
        }
      } catch {
        // Ignore if browser SpeechRecognition is unavailable
      }
    }

    const analyser = analyserRef.current;
    const dataArr = analyser ? new Uint8Array(analyser.fftSize) : null;

    vadTimerRef.current = setInterval(() => {
      elapsedMs += 80;
      if (!recorderRef.current || recorderRef.current.state !== "recording") {
        return;
      }

      let rms = 0;
      if (analyser && dataArr) {
        analyser.getByteTimeDomainData(dataArr);
        let sumSq = 0;
        for (let i = 0; i < dataArr.length; i++) {
          const v = (dataArr[i] - 128) / 128;
          sumSq += v * v;
        }
        rms = Math.sqrt(sumSq / dataArr.length);
      }

      setMicLevel(Math.min(100, Math.round(rms * 420)));

      if (elapsedMs <= 240) {
        ambientSum += rms;
        ambientFrames += 1;
        const floor = ambientSum / Math.max(1, ambientFrames);
        adaptiveThreshold = Math.max(0.011, Math.min(0.032, floor * 2.25));
        return;
      }

      if (rms >= adaptiveThreshold) {
        voiceHits += 1;
        silentMs = 0;
        if (!hasVoice && voiceHits >= 2) {
          hasVoice = true;
          speechDetectedRef.current = true;
          setSpeechDetected(true);
        }
      } else if (hasVoice) {
        silentMs += 80;
        if (silentMs >= 1_250) {
          stopActiveRecorder(false);
        }
      }

      if ((hasVoice && elapsedMs >= 18_000) || (!hasVoice && elapsedMs >= 13_000)) {
        stopActiveRecorder(!hasVoice);
      }
    }, 80);
  }, [clearSegmentTimers, compact, scheduleNextSegment, stopActiveRecorder, submitVoiceClip]);

  useEffect(() => {
    startRecordingSegmentRef.current = startRecordingSegment;
  }, [startRecordingSegment]);

  const flushCurrentRecording = () => {
    const rec = recorderRef.current;
    if (!rec || rec.state !== "recording") return;
    clearSegmentTimers();
    discardRecordingRef.current = false;
    rec.onstop = () => {
      speechDetectedRef.current = false;
      setListening(false);
      setSpeechDetected(false);
      setMicLevel(0);
      const chunks = recordedChunksRef.current;
      recordedChunksRef.current = [];
      const finalMime =
        rec.mimeType || pickSupportedRecorderMime() || "audio/webm";
      const blob = new Blob(chunks, { type: finalMime });
      if (blob.size < 1200) {
        scheduleNextSegment(150);
        return;
      }
      void blobToBase64(blob).then((audioBase64) => {
        if (!callActiveRef.current) return;
        void submitVoiceClip(
          audioBase64,
          finalMime.split(";")[0] || "audio/webm",
        );
      });
    };
    rec.stop();
  };

  const handleRobotTap = async () => {
    unlockAudioPlayback();

    // If Robot is speaking, tap interrupts and resumes listening immediately
    if (speaking) {
      speakGenRef.current += 1;
      stopJapaneseAudio();
      setSpeaking(false);
      scheduleNextSegment(150);
      return;
    }

    // If actively hearing user's voice, tap finishes current sentence and sends now
    if (callActiveRef.current) {
      if (listening && speechDetectedRef.current) {
        flushCurrentRecording();
      } else {
        endLiveCall();
      }
      return;
    }

    if (typeof window !== "undefined" && !window.isSecureContext) {
      setErrorMsg(
        "Cần mở bằng link HTTPS (Cloudflare) hoặc localhost để bật Micro.",
      );
      return;
    }

    if (!micCapable) {
      setErrorMsg(
        "Trình duyệt này chưa hỗ trợ ghi âm Micro. Hãy mở bằng Chrome hoặc Safari.",
      );
      return;
    }

    setErrorMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: { ideal: 1 },
          sampleRate: { ideal: 16000 },
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtxCtor) {
        const ctx = new AudioCtxCtor();
        if (ctx.state === "suspended") {
          await ctx.resume();
        }
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        source.connect(analyser);
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
      }

      callActiveRef.current = true;
      setCallActive(true);
      if (!lastTurnRef.current && compact && selectedScenarioRef.current === "free") {
        void sendScenarioTurn({ startNew: true });
      } else {
        startRecordingSegment();
      }
    } catch {
      teardownMediaHardware();
      setErrorMsg(
        "Chưa có quyền Micro — hãy cho phép trình duyệt dùng Micro rồi chạm lại Haru Sensei.",
      );
    }
  };

  const sendScenarioTurn = async (opts: {
    userSpeech?: string;
    startNew?: boolean;
    scenarioId?: string;
  }) => {
    const token = session?.accessToken;
    if (!token) return;
    const targetScenario = opts.scenarioId ?? selectedScenarioRef.current;
    unlockAudioPlayback();
    isBusyRef.current = true;
    stopActiveRecorder(true);
    setLoading(true);
    setErrorMsg(null);
    setServerProBlocked(false);

    const allTurns = opts.startNew ? [] : turnsRef.current;
    const selectedHistory =
      allTurns.length > 16
        ? [allTurns[0], ...allTurns.slice(-15)]
        : allTurns;

    try {
      const currentMem = loadLocalAiMemory();
      const isJaOnlyTurn = !compact || targetScenario !== "free";
      const res = await apiPost<RoleplayApiData>(
        "/ai/voice-roleplay",
        {
          scenario: targetScenario,
          immersionMode: isJaOnlyTurn ? "ja-only" : "teacher-natural",
          userSpeech: opts.userSpeech,
          startNew: opts.startNew,
          preferredLang: isJaOnlyTurn ? "ja" : "auto",
          userProfile: sanitizeMemoryPayload(currentMem),
          history: selectedHistory,
        },
        token,
      );
      const data = res.data;
      if (data.userMemory) {
        saveLocalAiMemory(mergeClientAiMemory(currentMem, data.userMemory));
      }

      const spokenText = (
        data.spokenReply?.trim() ||
        (isJaOnlyTurn || data.speakLang !== "vi" ? data.jpReply : data.viMeaning)
      ).trim();

      const appended: RoleplayTurn[] = opts.startNew
        ? [{ role: "assistant", content: data.jpReply || data.viMeaning }]
        : [
            ...allTurns,
            ...(opts.userSpeech ? [{ role: "user" as const, content: opts.userSpeech }] : []),
            { role: "assistant" as const, content: data.jpReply || spokenText },
          ];

      turnsRef.current = appended;
      setHistoryLog(appended);
      setLastTurn(data);

      const gen = ++speakGenRef.current;
      setSpeaking(true);
      try {
        const hasJp = /[\u3040-\u30ff\u4e00-\u9faf]/.test(data.jpReply || "");
        const activeGender = senseiGenderRef.current;
        if (isJaOnlyTurn) {
          await speakJapanese(spokenText || data.jpReply, 0.98, {
            gender: activeGender,
            style: "neutral",
          });
        } else {
          const viFollow = (
            data.spokenViFeedback?.trim() ||
            data.viMeaning?.trim() ||
            ""
          ).trim();
          if (bilingualVoiceRef.current && viFollow) {
            void prefetchJapaneseSpeech(viFollow, {
              lang: "vi",
              gender: activeGender,
              style: "sensei",
            });
          }
          if (hasJp) {
            await speakJapanese(data.jpReply, 0.98, {
              gender: activeGender,
              style: "sensei",
            });
          }
          if (speakGenRef.current === gen && bilingualVoiceRef.current && viFollow) {
            if (hasJp) {
              await new Promise((r) => setTimeout(r, 80));
            }
            if (speakGenRef.current === gen) {
              await speakVietnamese(viFollow, 1.0, {
                gender: activeGender,
                style: "sensei",
              });
            }
          }
        }
      } finally {
        if (speakGenRef.current === gen) setSpeaking(false);
      }
    } catch (err) {
      if (err instanceof ApiError && err.statusCode === 403) {
        setServerProBlocked(true);
      } else {
        setErrorMsg(
          err instanceof Error ? err.message : "Không thể tải lượt hội thoại AI.",
        );
      }
    } finally {
      setLoading(false);
      isBusyRef.current = false;
      if (callActiveRef.current) {
        scheduleNextSegment(220);
      }
    }
  };

  const resetTopicAndSession = () => {
    endLiveCall();
    turnsRef.current = [];
    setHistoryLog([]);
    setLastTurn(null);
    setActiveTopicBadge(null);
    setErrorMsg(null);
    rerollQuickTopics();
  };

  const handleQuickCategoryStart = (category: QuickVoiceCategory) => {
    const picked = pickFreshRandomTopic(category, [
      ...recentTopicIdsRef.current,
      quickPreviews[category].id,
    ]);
    const topicToLaunch =
      recentTopicIdsRef.current.includes(quickPreviews[category].id)
        ? picked
        : quickPreviews[category];
    recentTopicIdsRef.current = [
      ...recentTopicIdsRef.current.slice(-24),
      topicToLaunch.id,
    ];
    setActiveTopicBadge(topicToLaunch.label);
    turnsRef.current = [];
    setHistoryLog([]);
    void sendScenarioTurn({ startNew: true, userSpeech: topicToLaunch.prompt });
    rerollQuickTopics();
  };

  const handleSelectScenario = (scenario: RoleplayScenarioOption) => {
    setSelectedScenarioId(scenario.id);
    selectedScenarioRef.current = scenario.id;
    setActiveTopicBadge(null);
    turnsRef.current = [];
    setHistoryLog([]);
    void sendScenarioTurn({ startNew: true, scenarioId: scenario.id });
  };

  if (status === "loading") {
    return (
      <div className="flex h-full items-center justify-center p-6 text-xs text-[#666e67]">
        Đang kiểm tra quyền truy cập Haru Pro...
      </div>
    );
  }

  if (!session?.accessToken) {
    return (
      <div className="flex h-full items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-sm rounded-2xl border border-[#e2dac8] bg-[#f4efe2]/75 p-5 text-center">
          <Badge variant="warning" className="mb-2">
            <Crown className="mr-1 h-3 w-3" /> HARU PRO EXCLUSIVE
          </Badge>
          <h3 className="text-base font-bold text-[#1c241e]">
            Đối thoại trực tiếp với Haru Sensei
          </h3>
          <p className="mt-1.5 text-xs text-[#586059]">
            Đăng nhập bằng tài khoản <strong>Haru Pro</strong> và chạm vào
            Haru Sensei để trò chuyện trực tiếp bằng giọng nói.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/login">
              <Button size="sm">Đăng nhập</Button>
            </Link>
            <Link href="/pricing">
              <Button size="sm" variant="outline">
                Xem gói Haru Pro
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!canUseVoicePro || serverProBlocked) {
    return (
      <div className={compact ? "p-3" : ""}>
        <ProPaywallCard
          title="Đối thoại AI trực tiếp chỉ dành cho Haru Pro"
          description="Tính năng nói chuyện trực tiếp với Haru Sensei AI yêu cầu gói Haru Pro."
        />
      </div>
    );
  }

  const avatarMood = listening
    ? "listening"
    : loading
      ? "thinking"
      : speaking
        ? "speaking"
        : "idle";

  if (compact) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col bg-gradient-to-b from-[#f3f8f1] via-[#faf8f3] to-[#f4efe4]">
        {/* Top Scenario Pill Header */}
        {scenarios.length > 0 && (
          <div className="shrink-0 border-b border-[#e5dfd1]/85 bg-[#fbfaf7]/95 px-3 py-2 backdrop-blur-xs">
            <div className="flex items-center gap-1.5">
              <div className="relative flex min-w-0 flex-1 items-center rounded-xl border border-[#d6e2d3] bg-white px-2.5 py-1.5 shadow-2xs transition focus-within:border-[#26563e]">
                <span className="mr-1.5 shrink-0 rounded-md bg-[#e9f0e7] px-1.5 py-0.5 text-[10px] font-bold text-[#26563e]">
                  {selectedScenarioId === "free"
                    ? "1-1"
                    : activeScenarioMeta?.level || "N5"}
                </span>
                <select
                  aria-label="Chọn chế độ hoặc kịch bản"
                  value={selectedScenarioId}
                  onChange={(e) => {
                    const found = scenarios.find((s) => s.id === e.target.value);
                    if (found) handleSelectScenario(found);
                  }}
                  className="min-w-0 flex-1 appearance-none bg-transparent pr-5 text-xs font-semibold text-[#1a231c] focus:outline-none cursor-pointer"
                >
                  {scenarios.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-[#626b63]" />
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Stage Body */}
        <div
          ref={compactScrollRef}
          className="min-h-0 flex-1 overflow-y-auto px-3.5 py-2.5"
        >
          {!lastTurn ? (
            <div className="flex h-full min-h-[210px] flex-col items-center justify-center text-center">
              <div className="relative flex items-center justify-center">
                {callActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <span
                      className={cn(
                        "rounded-full border transition-all duration-100",
                        listening
                          ? speechDetected
                            ? "border-emerald-400/75 bg-emerald-300/20"
                            : "border-teal-400/50 bg-teal-300/10"
                          : loading
                            ? "border-amber-400/60 bg-amber-300/15 animate-pulse"
                            : "border-emerald-400/65 bg-emerald-300/20 animate-ping",
                      )}
                      style={{
                        width: `${152 + (listening ? micLevel * 0.75 : 20)}px`,
                        height: `${152 + (listening ? micLevel * 0.75 : 20)}px`,
                      }}
                    />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => void handleRobotTap()}
                  aria-label={
                    speaking
                      ? "Haru Sensei đang nói — chạm để ngắt lời và nói tiếp"
                      : callActive
                        ? "Haru Sensei đang nghe — chạm để gửi hoặc dừng"
                        : "Chạm vào Haru Sensei để bắt đầu ghi âm đối thoại"
                  }
                  className="relative z-10 flex items-center justify-center rounded-[26px] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  <HaruRobotFull3D mood={avatarMood} variant="compact-stage" />
                </button>
              </div>

              <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#dce6da] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#26563e] shadow-2xs">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    speaking
                      ? "bg-emerald-500 animate-ping"
                      : loading
                        ? "bg-amber-500 animate-pulse"
                        : listening
                          ? speechDetected
                            ? "bg-emerald-500"
                            : "bg-teal-500 animate-pulse"
                          : "bg-[#8fb59c]",
                  )}
                />
                {!callActive
                  ? "Chạm vào Haru Sensei để bắt đầu trò chuyện"
                  : loading
                    ? "Haru Sensei đang suy nghĩ..."
                    : speaking
                      ? "Đang nói (chạm Sensei để ngắt lời)"
                      : speechDetected
                        ? "Đang lắng nghe giọng của bạn..."
                        : "Hãy nói đi, Haru Sensei đang nghe..."}
              </span>

              {listening && (
                <div className="mt-1.5 flex items-center gap-2 rounded-full border border-[#dce6da] bg-white/90 px-2.5 py-0.5 text-[10px] text-[#526053]">
                  <span>Mức mic</span>
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#e6ece4]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-75"
                      style={{ width: `${Math.max(8, micLevel)}%` }}
                    />
                  </div>
                </div>
              )}

              {activeScenarioMeta && activeScenarioMeta.id !== "free" ? (
                <p className="mt-2 max-w-[260px] text-[11px] leading-snug text-[#5c655d]">
                  {activeScenarioMeta.missionVi}
                </p>
              ) : (
                <div className="mt-2.5 flex max-w-[310px] flex-col items-center gap-1.5">
                  <p className="text-[11px] leading-snug text-[#5c655d]">
                    Mỗi lần bấm sẽ bốc ngẫu nhiên 1 chủ đề mới từ kho 60 chủ đề (thoát ra tự làm mới):
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5 pt-0.5">
                    {(
                      [
                        {
                          key: "scenario" as QuickVoiceCategory,
                          title: "🎬 Tạo tình huống thực tế",
                          preview: quickPreviews.scenario.label,
                        },
                        {
                          key: "speaking" as QuickVoiceCategory,
                          title: "🗣️ Luyện nói & sửa phát âm",
                          preview: quickPreviews.speaking.label,
                        },
                        {
                          key: "quiz" as QuickVoiceCategory,
                          title: "🎯 Kiểm tra phản xạ",
                          preview: quickPreviews.quiz.label,
                        },
                      ]
                    ).map((btn) => (
                      <button
                        key={btn.key}
                        type="button"
                        disabled={loading}
                        title={`Chủ đề sắp mở: ${btn.preview}`}
                        onClick={() => handleQuickCategoryStart(btn.key)}
                        className="group rounded-xl border border-[#d6e2d3] bg-white px-2.5 py-1.5 text-left shadow-2xs transition hover:border-[#26563e] hover:bg-[#eef5ec] cursor-pointer"
                      >
                        <span className="block text-[10px] font-bold text-[#26563e]">
                          {btn.title}
                        </span>
                        <span className="block max-w-[136px] truncate text-[9px] text-[#626b63]">
                          {btn.preview}
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="text-[9.5px] text-[#7a827b]">
                    Thu âm chuẩn: nói cách mic 15–20cm · dừng 1.2s tự gửi hoặc chạm Sensei gửi ngay
                  </p>
                </div>
              )}

              {liveCaption && (
                <p className="mt-2 max-w-[270px] truncate rounded-xl border border-[#cfe0cb] bg-white px-3 py-1 text-[11px] font-medium text-[#26563e]">
                  &ldquo;{liveCaption}&rdquo;
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2.5 pb-1">
              {/* Compact Active Robot Stage Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#dce6da] bg-white/90 px-3 py-2 shadow-2xs">
                <button
                  type="button"
                  onClick={() => void handleRobotTap()}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                >
                  <HaruRobotFull3D mood={avatarMood} variant="compact-mini" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold text-[#1a231c]">
                      {!callActive
                        ? "Chạm Haru Sensei để bật lại Mic"
                        : loading
                          ? "Haru Sensei đang phân tích câu nói..."
                          : speaking
                            ? "Đang trả lời · Chạm để ngắt lời"
                            : speechDetected
                              ? "Đang thu âm câu nói của bạn..."
                              : "Mic đang bật · Hãy nói tiếp nhé"}
                    </div>
                    <div className="truncate text-[10px] text-[#626b63]">
                      {liveCaption
                        ? `Đang nghe: "${liveCaption}"`
                        : activeTopicBadge || activeScenarioMeta?.title || "Đối thoại AI Song ngữ"}
                    </div>
                  </div>
                </button>

                <div className="flex shrink-0 flex-wrap items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setSenseiGender((prev) => (prev === "male" ? "female" : "male"))
                    }
                    title={
                      senseiGender === "male"
                        ? "Đang dùng giọng Thầy Haru hài hước (chạm để đổi sang Cô Haru)"
                        : "Đang dùng giọng Cô Haru vui nhộn (chạm để đổi sang Thầy Haru)"
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#dce6da] bg-[#fbfaf7] px-2 py-1 text-[10px] font-bold text-[#2b5d44] transition hover:bg-[#eef5ec] cursor-pointer"
                  >
                    {senseiGender === "male" ? "👦 Thầy" : "👧 Cô"}
                  </button>
                  {selectedScenarioId === "free" && (
                    <button
                      type="button"
                      onClick={() => setBilingualVoice((prev) => !prev)}
                      title={
                        bilingualVoice
                          ? "Đang bật đọc Song ngữ (Nhật → Dịch & sửa tiếng Việt)"
                          : "Chỉ đọc giọng tiếng Nhật"
                      }
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold transition cursor-pointer",
                        bilingualVoice
                          ? "border-[#cfe0cb] bg-[#eef5ec] text-[#26563e]"
                          : "border-[#e0dacc] bg-[#fbfaf7] text-[#626b63]",
                      )}
                    >
                      {bilingualVoice ? "🔊 Song ngữ" : "🇯🇵 Chỉ Nhật"}
                    </button>
                  )}
                  {selectedScenarioId === "free" && (
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => handleQuickCategoryStart("quiz")}
                      title="Bốc ngẫu nhiên 1 bài kiểm tra phản xạ mới"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#dfcfad] bg-[#faf6eb] px-2 py-1 text-[10px] font-bold text-[#8a6219] transition hover:bg-[#f4ecd8] cursor-pointer"
                    >
                      🎯 Kiểm tra
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={loading}
                    onClick={resetTopicAndSession}
                    title="Thoát chủ đề hiện tại & bốc ngẫu nhiên chủ đề mới"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#d6e2d3] bg-white px-2 py-1 text-[10px] font-bold text-[#26563e] transition hover:bg-[#eef5ec] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Chủ đề mới
                  </button>
                  {callActive && (
                    <button
                      type="button"
                      onClick={endLiveCall}
                      title="Tắt micro"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-200 bg-rose-50/80 px-2 py-1 text-[10px] font-bold text-rose-600 transition hover:bg-rose-100 cursor-pointer"
                    >
                      <PhoneOff className="h-3 w-3" />
                      Tắt mic
                    </button>
                  )}
                </div>
              </div>

              {/* Earlier rolling turns so learner can review previous Sensei corrections */}
              {historyLog.length > 2 && (
                <div className="space-y-1.5 border-b border-[#ebe6da] pb-2">
                  {historyLog.slice(-6, -2).map((t, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "flex",
                        t.role === "user" ? "justify-end" : "justify-start",
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[85%] rounded-xl px-2.5 py-1 text-[11px] leading-snug",
                          t.role === "user"
                            ? "bg-[#26563e]/85 text-white"
                            : "border border-[#e4dfd1] bg-white/80 text-[#4b554d]",
                        )}
                      >
                        {t.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* User Transcript Bubble */}
              {lastTurn.transcript && (
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#26563e] px-3 py-1.5 text-xs font-medium text-white shadow-2xs">
                    {lastTurn.transcript}
                  </div>
                </div>
              )}

              {/* Sensei Structured Response Card */}
              <div className="space-y-2 rounded-2xl border border-[#dce6da] bg-white p-3 shadow-[0_6px_18px_-12px_rgba(24,58,41,0.2)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-[#eef5ec] px-2 py-0.5 text-[10px] font-bold text-[#26563e]">
                      Haru Sensei
                    </span>
                    {lastTurn.pronunciationFeedback && (
                      <span
                        title={lastTurn.pronunciationFeedback.summaryVi}
                        className={cn(
                          "rounded-md px-2 py-0.5 text-[10px] font-bold",
                          lastTurn.pronunciationFeedback.overallScore >= 85
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-[#fbf5e6] text-[#9b7022]",
                        )}
                      >
                        Phát âm {lastTurn.pronunciationFeedback.overallScore}/100
                      </span>
                    )}
                  </div>
                  <SpeakButton text={lastTurn.jpReply} gender={senseiGender} />
                </div>

                <div className="space-y-1">
                  <div className="text-[13px] font-bold leading-snug text-[#1a231c]">
                    {lastTurn.jpReply}
                  </div>
                  {lastTurn.romaji && (
                    <div className="text-[11px] font-medium text-[#2b5d44]">
                      {lastTurn.romaji}
                    </div>
                  )}
                  {lastTurn.viMeaning && (
                    <div className="text-xs leading-relaxed text-[#4b554d]">
                      {lastTurn.viMeaning}
                    </div>
                  )}
                </div>

                {lastTurn.coachingTip && (
                  <div className="flex items-start gap-1.5 rounded-xl border-l-2 border-l-[#b58939] bg-[#fbf7eb] px-2.5 py-2 text-[11px] leading-relaxed text-[#6b501a]">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b58939]" />
                    <span>{lastTurn.coachingTip}</span>
                  </div>
                )}

                {lastTurn.pronunciationFeedback && (
                  <p className="border-t border-[#f0ece1] pt-1.5 text-[10px] leading-snug text-[#626b63]">
                    {lastTurn.pronunciationFeedback.summaryVi}
                  </p>
                )}
              </div>

              {/* Suggested Reply Chips */}
              {lastTurn.suggestedReplies && lastTurn.suggestedReplies.length > 0 && (
                <div className="space-y-1">
                  <div className="px-0.5 text-[10px] font-bold tracking-wide text-[#7a827b] uppercase">
                    Gợi ý đáp lại (chạm để gửi)
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {lastTurn.suggestedReplies.slice(0, 3).map((sug, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void sendScenarioTurn({ userSpeech: sug.jp })}
                        className="rounded-xl border border-[#d6e2d3] bg-white px-2.5 py-1.5 text-left text-[11px] transition hover:border-[#26563e] hover:bg-[#eef5ec] cursor-pointer"
                      >
                        <span className="block font-bold text-[#1a231c]">
                          {sug.jp}
                        </span>
                        {sug.vi && (
                          <span className="block text-[10px] text-[#626b63]">
                            {sug.vi}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {errorMsg && (
            <p className="mt-2 rounded-xl bg-rose-50 px-3 py-1.5 text-center text-[11px] font-medium text-rose-600">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Fixed Bottom Controls & Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!textInput.trim() || loading) return;
            const msg = textInput.trim();
            setTextInput("");
            void sendScenarioTurn({ userSpeech: msg });
          }}
          className="flex shrink-0 items-center gap-1.5 border-t border-[#e5dfd1] bg-white/95 px-3 py-2 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => void handleRobotTap()}
            title={callActive ? "Đang bật Mic" : "Bật Mic nói chuyện"}
            className={cn(
              "flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer",
              callActive
                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                : "border-[#d6e2d3] bg-[#f7faf6] text-[#26563e] hover:bg-[#e9f0e7]",
            )}
          >
            <Mic className={cn("h-4 w-4", listening && "animate-pulse")} />
          </button>
          {selectedScenarioId === "free" && (
            <button
              type="button"
              onClick={() =>
                setTeacherMicLang((prev) => (prev === "vi-VN" ? "ja-JP" : "vi-VN"))
              }
              title="Chuyển ngôn ngữ nhận diện phụ đề Micro (Việt / Nhật)"
              className="h-10 shrink-0 rounded-xl border border-[#e0dacc] bg-[#fbfaf7] px-2.5 text-xs font-bold text-[#26563e] transition hover:bg-[#eef5ec] sm:h-8.5 sm:px-2 sm:text-[10px] cursor-pointer"
            >
              {teacherMicLang === "ja-JP" ? "JP" : "VN"}
            </button>
          )}
          <input
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={
              selectedScenarioId === "free"
                ? "Nói chuyện tự nhiên hoặc trả lời Sensei..."
                : "日本語で話しかけるか、入力してください..."
            }
            className="h-10 min-w-0 flex-1 rounded-xl border border-[#e0dacc] bg-[#fbfaf7] px-3 text-base text-[#1a231c] placeholder:text-xs placeholder:text-[#8c948c] focus:border-[#26563e] focus:bg-white focus:outline-none sm:h-8.5 sm:text-xs"
          />
          <Button
            type="submit"
            size="sm"
            disabled={loading || !textInput.trim()}
            className="h-10 shrink-0 rounded-xl px-3 sm:h-8.5 sm:px-2.5"
          >
            <Send className="h-3.5 w-3.5" />
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {studioScenarios.length > 0 && (
        <RoleplayScenarioPicker
          scenarios={studioScenarios}
          selectedId={selectedScenarioId}
          onSelect={handleSelectScenario}
        />
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Live 3D Robot Stage & Controls (100% Japanese Immersion Studio) */}
        <div className="relative flex min-h-[420px] flex-col items-center justify-between overflow-hidden rounded-3xl border border-[#d6e2d3] bg-[radial-gradient(circle_at_50%_40%,#eef6ec_0%,#faf8f2_60%,#f2eee4_100%)] p-5 shadow-md lg:col-span-5">
          <div className="w-full space-y-1 text-center">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <Badge variant="primary">
                {activeScenarioMeta?.level || "N5"} · 日本語100%モード
              </Badge>
              {activeScenarioMeta && (
                <button
                  type="button"
                  onClick={() => void sendScenarioTurn({ startNew: true })}
                  className="inline-flex items-center gap-1 rounded-full border border-[#d6e2d3] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#26563e] hover:bg-[#e7efe5] cursor-pointer"
                >
                  <Play className="h-3 w-3" />
                  最初から聞く
                </button>
              )}
            </div>
            <div className="text-sm font-bold text-[#1a231c]">
              {activeScenarioMeta?.title || "日本語イマージョン対話"}
            </div>
            {activeScenarioMeta && (
              <p className="text-[11px] text-[#5c655d]">{activeScenarioMeta.missionVi}</p>
            )}
          </div>

          <div className="relative my-3 flex flex-col items-center justify-center overflow-hidden rounded-2xl py-2">
            {callActive && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span
                  className={cn(
                    "rounded-full border transition-all duration-100",
                    listening
                      ? speechDetected
                        ? "border-emerald-400/70 bg-emerald-300/15"
                        : "border-teal-400/50 bg-teal-300/10"
                      : loading
                        ? "border-amber-400/60 bg-amber-300/10 animate-pulse"
                        : "border-emerald-400/60 bg-emerald-300/15 animate-ping",
                  )}
                  style={{
                    width: `${172 + (listening ? micLevel * 0.85 : 22)}px`,
                    height: `${172 + (listening ? micLevel * 0.85 : 22)}px`,
                  }}
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleRobotTap()}
              aria-label={
                speaking
                  ? "ハル先生が話しています（タップで中断して話す）"
                  : callActive
                    ? "マイクオン（タップで送信または停止）"
                    : "ハル先生をタップして日本語会話を始める"
              }
              className="relative z-10 flex items-center justify-center rounded-[30px] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
            >
              <HaruRobotFull3D mood={avatarMood} variant="studio" />
            </button>

            <p className="mt-3 text-center text-xs font-semibold text-[#4e5950]">
              {!callActive
                ? "ハル先生をタップして日本語で話しましょう"
                : loading
                  ? "返答を準備しています..."
                  : speaking
                    ? "話し中 · タップでいつでも話せます"
                    : speechDetected
                      ? "音声を聞き取っています..."
                      : "日本語で話しかけてください..."}
            </p>

            {liveCaption && (
              <div className="mt-2 max-w-xs rounded-xl border border-[#d6e2d3] bg-white/95 px-3 py-1 text-center text-xs font-medium text-[#26563e]">
                認識中：「{liveCaption}」
              </div>
            )}

            {callActive && (
              <button
                type="button"
                onClick={endLiveCall}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600 shadow-xs transition hover:bg-rose-50 cursor-pointer"
              >
                <PhoneOff className="h-3.5 w-3.5" />
                通話を終了
              </button>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!textInput.trim() || loading) return;
              const msg = textInput.trim();
              setTextInput("");
              void sendScenarioTurn({ userSpeech: msg });
            }}
            className="flex w-full items-center gap-2 border-t border-[#e5dfd1] pt-3"
          >
            <input
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="日本語で話しかけるか、入力してください..."
              className="h-10 min-w-0 flex-1 rounded-xl border border-[#dcd6c8] bg-white px-3 text-base text-[#1a231c] placeholder:text-xs focus:border-[#26563e] focus:outline-none sm:h-9 sm:text-xs"
            />
            <Button
              type="submit"
              size="sm"
              disabled={loading || !textInput.trim()}
              className="h-10 shrink-0 px-3 sm:h-9"
            >
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>

          {errorMsg && (
            <p className="mt-2 text-center text-xs font-medium text-rose-600">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Right: 100% Japanese Response, Pronunciation Evaluation & Reply Examples */}
        <div className="space-y-4 rounded-3xl border border-[#e4dfd1] bg-white p-5 shadow-sm lg:col-span-7">
          {lastTurn ? (
            <>
              <div className="space-y-2.5 rounded-2xl border border-[#dce6da] bg-[#f7faf6] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#26563e]">
                    <Volume2 className="h-4 w-4" />
                    相手の発話（100% 日本語）
                  </span>
                  <SpeakButton text={lastTurn.jpReply} gender={senseiGender} />
                </div>

                {lastTurn.transcript && (
                  <div className="rounded-xl bg-white/90 px-3 py-2 text-xs text-[#4b554d]">
                    <span className="font-bold text-[#1a231c]">あなた：</span>
                    {lastTurn.transcript}
                  </div>
                )}

                <div className="text-lg font-bold leading-relaxed text-[#1a231c]">
                  {lastTurn.jpReply}
                </div>

                {lastTurn.coachingTip && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#e7d8b5] bg-[#fbf7eb] px-3 py-2 text-xs text-[#70531c]">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b58939]" />
                    <span>{lastTurn.coachingTip}</span>
                  </div>
                )}
              </div>

              {lastTurn.pronunciationFeedback && (
                <div className="space-y-2.5 rounded-2xl border border-[#d6e2d3] bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#1a231c]">
                      <Mic className="h-4 w-4 text-[#26563e]" />
                      AI 発音・表現コーチ（モーラ＆敬語）
                    </div>
                    <Badge
                      variant={
                        lastTurn.pronunciationFeedback.overallScore >= 85
                          ? "success"
                          : "warning"
                      }
                    >
                      {lastTurn.pronunciationFeedback.overallScore}/100 点
                    </Badge>
                  </div>
                  <p className="text-xs text-[#545d55]">
                    {lastTurn.pronunciationFeedback.summaryVi}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {lastTurn.pronunciationFeedback.checks.map((chk, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 rounded-xl border border-[#efece2] bg-[#fbfaf7] p-2.5 text-xs"
                      >
                        {chk.ok ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        )}
                        <div>
                          <div className="font-bold text-[#1a231c]">{chk.aspect}</div>
                          <div className="text-[11px] text-[#626b63]">{chk.tip}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {lastTurn.suggestedReplies && lastTurn.suggestedReplies.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold tracking-wider text-[#626b63]">
                    次の返答ヒント（タップで送信または声に出して練習）
                  </div>
                  <div className="space-y-2">
                    {lastTurn.suggestedReplies.map((sug, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e4dfd1] bg-[#fbfaf7] p-3 transition hover:border-[#8fb59c]"
                      >
                        <button
                          type="button"
                          onClick={() => void sendScenarioTurn({ userSpeech: sug.jp })}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <div className="text-sm font-bold text-[#1a231c]">
                            {sug.jp}
                          </div>
                        </button>
                        <SpeakButton text={sug.jp} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center space-y-3 text-center">
              <Sparkles className="h-8 w-8 text-[#26563e]" />
              <div className="max-w-sm space-y-1">
                <div className="text-sm font-bold text-[#1a231c]">
                  100% 日本語ロールプレイ：{activeScenarioMeta?.title || "会話スタート"}
                </div>
                <p className="text-xs text-[#626b63]">
                  シナリオを選んで「最初から聞く」を押すか、左のハル先生をタップして日本語だけで話してみましょう！
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => void sendScenarioTurn({ startNew: true })}
                disabled={loading}
              >
                <Play className="h-4 w-4" />
                このシナリオを開始する
              </Button>
            </div>
          )}

          {historyLog.length > 0 && (
            <div className="border-t border-[#efede6] pt-3">
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#7a827b]">
                会話履歴（{Math.ceil(historyLog.length / 2)}ターン）
              </div>
              <div className="max-h-32 space-y-1.5 overflow-y-auto text-xs">
                {historyLog.slice(-6).map((turn, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-lg px-2.5 py-1.5",
                      turn.role === "user"
                        ? "bg-[#eef5ec] text-[#1a231c]"
                        : "bg-[#f6f4ed] text-[#4e5950]",
                    )}
                  >
                    <strong className="mr-1">
                      {turn.role === "user" ? "あなた:" : "相手:"}
                    </strong>
                    {turn.content}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
