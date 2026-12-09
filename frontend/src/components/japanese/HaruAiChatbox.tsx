"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Crown,
  Maximize2,
  MessageCircle,
  Mic,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  UserCheck,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/api-client";
import {
  AI_MEMORY_EVENT,
  loadLocalAiMemory,
  mergeClientAiMemory,
  sanitizeMemoryPayload,
  saveLocalAiMemory,
  type AiUserMemory,
} from "@/lib/ai-memory";
import {
  speakVietnamese,
  stopJapaneseAudio,
  unlockAudioPlayback,
} from "@/lib/japanese";
import {
  HaruAiAvatar3D,
  HaruRobotFull3D,
} from "@/components/japanese/HaruAiAvatar3D";
import { SpeakButton } from "@/components/japanese/SpeakButton";
import { VoiceRoleplayPanel } from "@/components/japanese/VoiceRoleplayPanel";
import { cn } from "@/lib/utils";

interface AiLink {
  label: string;
  href: string;
}

interface AiSpeakSample {
  text: string;
  meaning?: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: AiLink[];
  speakSamples?: AiSpeakSample[];
  mode?: string;
  memoryUpdated?: boolean;
}

const STARTER_PROMPTS = [
  "Lộ trình học từ N5 đến N1 trên Haru?",
  "Ngữ pháp N3 gồm những bài nào?",
  "Phân biệt ざるを得ない và わけにはいかない (N2)",
  "Dịch sang tiếng Nhật: Hôm nay tôi đi siêu thị với bạn",
];

function cleanChatFormatting(raw: string): string {
  return raw
    .replace(/\$\s*\\(?:rightarrow|to)\s*\$/g, "→")
    .replace(/\$\s*\\leftrightarrow\s*\$/g, "↔")
    .replace(/\$\s*\\Rightarrow\s*\$/g, "⇒")
    .replace(/\\(?:rightarrow|to)\b/g, "→")
    .replace(/\\leftrightarrow\b/g, "↔")
    .replace(/\\Rightarrow\b/g, "⇒");
}

function renderInlineMarkdown(text: string): React.ReactNode {
  const cleaned = cleanChatFormatting(text);
  const tokens = cleaned.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((tok, tIdx) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={tIdx} className="font-bold text-[#1c241e]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={tIdx}
          className="rounded bg-[#f1efe8] px-1 py-0.5 font-mono text-[11px] font-semibold text-[#2b5d44]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*") && tok.length > 2) {
      return (
        <em key={tIdx} className="italic text-[#2b5d44]">
          {tok.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={tIdx}>{tok}</React.Fragment>;
  });
}

function renderSafeRichText(text: string): React.ReactNode {
  const lines = text.split(/\r?\n/);
  return lines.map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={lineIdx} className="h-2" />;
    }
    if (/^(?:---+|___+|\*\*\*+)$/.test(trimmed)) {
      return <hr key={lineIdx} className="my-2 border-[#e6e2d7]" />;
    }
    const headingMatch = trimmed.match(/^#{1,4}\s+(.*)$/);
    if (headingMatch) {
      return (
        <div
          key={lineIdx}
          className={cn(
            "text-xs sm:text-sm font-bold text-[#2b5d44]",
            lineIdx > 0 && "mt-2",
          )}
        >
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
    }
    const bulletMatch = trimmed.match(/^(?:[-•*]|\d+\.)\s+(.*)$/);
    if (bulletMatch) {
      return (
        <div key={lineIdx} className="mt-1 flex items-start gap-1.5 pl-0.5">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b5d44]/70" />
          <span className="flex-1">{renderInlineMarkdown(bulletMatch[1])}</span>
        </div>
      );
    }
    return (
      <div key={lineIdx} className={lineIdx > 0 ? "mt-1" : undefined}>
        {renderInlineMarkdown(trimmed)}
      </div>
    );
  });
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Ồ hô, vào học rồi đấy à? Mình là **Haru AI Sensei** — gia sư tiếng Nhật mồm mép hơi \"láo láo\" nhưng dạy siêu có tâm đây 😏🌸\nCân tuốt N5–N1, dịch Nhật ↔ Việt, bắt bài lỗi sai không trượt phát nào — trả lời trật là ăn cười trêu rồi mới giảng bài nhé, dám thử không?",
};

function stripMarkdownForSpeech(raw: string): string {
  return cleanChatFormatting(raw)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,4}\s+/gm, "")
    .replace(/^(?:---+|___+|\*\*\*+)$/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\p{Extended_Pictographic}/gu, " ")
    .replace(/[→↔⇒•「」『』]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function HaruAiChatbox() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [chatTab, setChatTab] = useState<"chat" | "voice-pro">("chat");
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [readingReply, setReadingReply] = useState(false);
  const [autoReadRobot, setAutoReadRobot] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [voiceResetSeq, setVoiceResetSeq] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [userMemory, setUserMemory] = useState<AiUserMemory>({});
  const [memoryOpen, setMemoryOpen] = useState(false);
  const [savingMemory, setSavingMemory] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftAge, setDraftAge] = useState("");
  const [draftLocation, setDraftLocation] = useState("");
  const [draftHometown, setDraftHometown] = useState("");
  const [draftNote, setDraftNote] = useState("");

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgSeqRef = useRef(0);
  const speakGenRef = useRef(0);
  const autoReadRef = useRef(true);
  const nextMsgId = (prefix: string) => `${prefix}-${++msgSeqRef.current}`;

  const syncDraftFields = (mem: AiUserMemory) => {
    setDraftName(mem.name || "");
    setDraftAge(typeof mem.age === "number" ? String(mem.age) : "");
    setDraftLocation(mem.location || "");
    setDraftHometown(mem.hometown || "");
    setDraftNote(mem.note || "");
  };

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => {
      const localMem = loadLocalAiMemory();
      if (!cancelled) {
        setUserMemory(localMem);
        syncDraftFields(localMem);
      }
      if (session?.accessToken) {
        void apiGet<AiUserMemory>("/ai/profile", session.accessToken)
          .then((res) => {
            if (cancelled || !res?.data) return;
            const merged = mergeClientAiMemory(loadLocalAiMemory(), res.data);
            const saved = saveLocalAiMemory(merged);
            setUserMemory(saved);
            syncDraftFields(saved);
          })
          .catch(() => undefined);
      }
    }, 0);

    const onMemUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<AiUserMemory>).detail;
      if (detail) {
        setUserMemory(detail);
        syncDraftFields(detail);
      }
    };
    window.addEventListener(AI_MEMORY_EVENT, onMemUpdated);

    const onOpenSenseiPrompt = (ev: Event) => {
      const prompt = (ev as CustomEvent<string>).detail;
      setOpen(true);
      setChatTab("chat");
      if (typeof prompt === "string" && prompt.trim()) {
        setInput(prompt.trim());
      }
    };
    window.addEventListener("haru-open-sensei-prompt", onOpenSenseiPrompt);

    return () => {
      cancelled = true;
      clearTimeout(t);
      window.removeEventListener(AI_MEMORY_EVENT, onMemUpdated);
      window.removeEventListener("haru-open-sensei-prompt", onOpenSenseiPrompt);
    };
  }, [session?.accessToken]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  useEffect(() => {
    if (!open) {
      stopJapaneseAudio();
    }
  }, [open]);

  const latestAssistantMsg = [...messages]
    .reverse()
    .find((m) => m.role === "assistant" && m.id !== "welcome");

  const speakAnswerWithRobot = async (rawContent: string) => {
    const plain = stripMarkdownForSpeech(rawContent);
    if (!plain) return;
    const gen = ++speakGenRef.current;
    setReadingReply(true);
    try {
      await speakVietnamese(plain.slice(0, 480), 1.0, {
        style: "sensei",
        gender: "male",
      });
    } finally {
      if (speakGenRef.current === gen) {
        setReadingReply(false);
      }
    }
  };

  const stopRobotReading = () => {
    speakGenRef.current += 1;
    stopJapaneseAudio();
    setReadingReply(false);
  };

  const toggleAutoRead = () => {
    setAutoReadRobot((prev) => {
      const next = !prev;
      autoReadRef.current = next;
      if (!next) {
        stopRobotReading();
      } else {
        unlockAudioPlayback();
      }
      return next;
    });
  };

  const lessonSlugMatch = pathname?.match(/^\/lessons\/([^/]+)/);
  const currentLessonSlug = lessonSlugMatch ? lessonSlugMatch[1] : undefined;

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS browser context; safely ignore
    }
  };

  const sendMessage = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || sending) return;

    const userMsg: ChatMessage = {
      id: nextMsgId("u"),
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!rawText) setInput("");
    unlockAudioPlayback();
    stopRobotReading();
    setSending(true);

    try {
      // Keep Turn 1 anchor + latest turns so long conversations stay connected end-to-end
      const allNonWelcome = messages.filter(
        (m) => m.id !== "welcome" && m.id !== userMsg.id,
      );
      const selectedHistory =
        allNonWelcome.length > 16
          ? [allNonWelcome[0], ...allNonWelcome.slice(-15)]
          : allNonWelcome;
      const historyPayload = selectedHistory.map((m) => ({
        role: m.role,
        content: m.content.slice(0, 1200),
      }));

      const res = await apiPost<{
        reply: string;
        mode: string;
        links: AiLink[];
        speakSamples: AiSpeakSample[];
        userMemory?: AiUserMemory;
        memoryUpdated?: boolean;
      }>(
        "/ai/chat",
        {
          message: text,
          lessonSlug: currentLessonSlug,
          userProfile: sanitizeMemoryPayload(userMemory),
          history: historyPayload,
        },
        session?.accessToken,
      );

      if (res.data.userMemory) {
        const saved = saveLocalAiMemory(
          mergeClientAiMemory(userMemory, res.data.userMemory),
        );
        setUserMemory(saved);
        syncDraftFields(saved);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("a"),
          role: "assistant",
          content: res.data.reply,
          mode: res.data.mode,
          links: res.data.links,
          speakSamples: res.data.speakSamples,
          memoryUpdated: res.data.memoryUpdated,
        },
      ]);

      if (autoReadRef.current && res.data.reply) {
        void speakAnswerWithRobot(res.data.reply);
      }
    } catch (err) {
      const errMsg =
        err instanceof Error && err.message
          ? err.message
          : "Không thể kết nối tới máy chủ Haru AI.";
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("err"),
          role: "assistant",
          content: `Rất tiếc, đã xảy ra lỗi nhỏ (${errMsg}). Bạn thử gửi lại câu hỏi nhé!`,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSaveMemoryProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingMemory(true);
    const parsedAge = draftAge.trim() ? Number(draftAge.trim()) : undefined;
    const nextPatch: AiUserMemory = {
      ...(draftName.trim() ? { name: draftName.trim() } : {}),
      ...(parsedAge && parsedAge >= 5 && parsedAge <= 120
        ? { age: Math.round(parsedAge) }
        : {}),
      ...(draftLocation.trim() ? { location: draftLocation.trim() } : {}),
      ...(draftHometown.trim() ? { hometown: draftHometown.trim() } : {}),
      ...(draftNote.trim() ? { note: draftNote.trim() } : {}),
    };
    try {
      let finalMem = saveLocalAiMemory(nextPatch);
      if (session?.accessToken) {
        const res = await apiPatch<AiUserMemory>(
          "/ai/profile",
          {
            name: draftName.trim() || null,
            age:
              parsedAge && parsedAge >= 5 && parsedAge <= 120
                ? Math.round(parsedAge)
                : null,
            location: draftLocation.trim() || null,
            hometown: draftHometown.trim() || null,
            note: draftNote.trim() || null,
          },
          session.accessToken,
        );
        if (res?.data) {
          finalMem = saveLocalAiMemory(res.data);
        }
      }
      setUserMemory(finalMem);
      syncDraftFields(finalMem);
      setMemoryOpen(false);
    } finally {
      setSavingMemory(false);
    }
  };

  const handleClearMemoryProfile = async () => {
    setSavingMemory(true);
    try {
      if (session?.accessToken) {
        await apiDelete<AiUserMemory>("/ai/profile", session.accessToken).catch(
          () => undefined,
        );
      }
      const empty = saveLocalAiMemory({});
      setUserMemory(empty);
      syncDraftFields(empty);
    } finally {
      setSavingMemory(false);
    }
  };

  const hasSavedProfile = Boolean(
    userMemory.name ||
      userMemory.age ||
      userMemory.location ||
      userMemory.hometown ||
      userMemory.note,
  );

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => {
          unlockAudioPlayback();
          setOpen(true);
        }}
        title="Mở trợ lý Haru Sensei AI"
        aria-label="Mở hộp thoại Haru AI Sensei"
        className="group fixed right-3.5 bottom-18 z-40 flex h-12.5 w-12.5 items-center justify-center rounded-full border border-emerald-200/60 bg-gradient-to-br from-[#23533b] via-[#2b5d44] to-[#1a3f2d] text-white shadow-[0_10px_24px_rgba(24,58,41,0.34)] transition duration-200 hover:scale-108 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(24,58,41,0.45)] active:scale-95 sm:h-13 sm:w-13 lg:right-5 lg:bottom-5 cursor-pointer"
      >
        <HaruAiAvatar3D size="launcher" mood="idle" interactive={false} />
        <span className="absolute top-0.5 right-0.5 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#1d4431] bg-emerald-400" />
        </span>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Chatbox Haru AI Sensei"
      className={cn(
        "fixed z-50 flex flex-col overflow-hidden rounded-2xl border border-[#cfe0cb]/90 bg-gradient-to-b from-[#fbfaf7] to-[#f4f1ea] shadow-[0_24px_64px_rgba(20,45,32,0.28)] backdrop-blur-md transition-all duration-200 sm:rounded-3xl",
        expanded
          ? "inset-x-1.5 bottom-1.5 h-[calc(100dvh-0.75rem)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:h-[min(710px,calc(100dvh-2.5rem))] sm:w-[min(700px,calc(100vw-2.5rem))]"
          : "inset-x-1.5 bottom-1.5 h-[calc(100dvh-0.75rem)] max-h-[680px] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:h-[min(600px,calc(100dvh-2.5rem))] sm:w-[430px]",
      )}
    >
      {/* 3D Glass Header */}
      <div className="relative flex items-center justify-between overflow-hidden bg-gradient-to-r from-[#193e2c] via-[#2b5d44] to-[#23523b] px-3 py-2 text-white sm:px-4 sm:py-2.5">
        <div
          aria-hidden="true"
          className="pointer-events-none -right-8 -top-8 absolute h-24 w-24 rounded-full bg-emerald-300/15 blur-xl"
        />
        <div className="relative flex items-center gap-2.5">
          <HaruAiAvatar3D
            size="header"
            mood={sending ? "thinking" : chatTab === "voice-pro" ? "speaking" : "idle"}
            interactive={false}
          />
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold tracking-tight">
              Haru AI Sensei
              <span className="rounded-full border border-emerald-200/30 bg-emerald-300/20 px-2 py-0.5 text-[9px] font-bold text-emerald-100">
                Sensei 1-1
              </span>
            </div>
            <div className="text-[11px] text-emerald-100/80">
              {currentLessonSlug
                ? "Hiểu ngữ cảnh bài đang học · Sẵn sàng 24/7"
                : "Tự suy nghĩ · Nhật–Việt–Kanji & Đối thoại"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMemoryOpen((p) => !p)}
            title="Hồ sơ cá nhân AI ghi nhớ (Tên, tuổi, nơi ở, quê quán)"
            aria-label="Hồ sơ cá nhân AI ghi nhớ"
            className={cn(
              "relative rounded-lg p-1.5 transition cursor-pointer",
              memoryOpen
                ? "bg-white text-[#1e4632]"
                : "text-white/85 hover:bg-white/15 hover:text-white",
            )}
          >
            <UserCheck className="h-4 w-4" />
            {hasSavedProfile && (
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-amber-300" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setExpanded((p) => !p)}
            title={expanded ? "Thu nhỏ khung chat" : "Mở rộng khung chat"}
            aria-label={expanded ? "Thu nhỏ khung chat" : "Mở rộng khung chat"}
            className="hidden rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white sm:inline-flex cursor-pointer"
          >
            {expanded ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setMessages([WELCOME_MESSAGE]);
              setVoiceResetSeq((n) => n + 1);
            }}
            title="Làm mới hội thoại"
            aria-label="Làm mới hội thoại"
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              stopRobotReading();
              setOpen(false);
              setVoiceResetSeq((n) => n + 1);
            }}
            title="Đóng chatbox & làm mới chủ đề"
            aria-label="Đóng chatbox"
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Collapsible User Memory Drawer */}
      {memoryOpen && (
        <form
          onSubmit={handleSaveMemoryProfile}
          className="space-y-2 border-b border-[#d6e2d3] bg-[#f4f8f2] px-3.5 py-2.5 text-xs"
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#26563e]">
              Hồ sơ Haru AI (tự cập nhật khi được bạn cho phép)
            </span>
            {hasSavedProfile && (
              <button
                type="button"
                onClick={handleClearMemoryProfile}
                disabled={savingMemory}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
              >
                <Trash2 className="h-3 w-3" />
                Xóa bộ nhớ
              </button>
            )}
          </div>
          <p className="text-[10px] leading-relaxed text-[#526053]">
            Haru AI chỉ lưu tên, tuổi, nơi ở, quê quán khi bạn nhập hoặc chia sẻ
            trực tiếp. Xem{" "}
            <Link
              href="/terms#privacy"
              onClick={() => setOpen(false)}
              className="font-semibold text-[#26563e] underline"
            >
              Chính sách quyền riêng tư
            </Link>
            .
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder="Tên gọi (vd: Luân)"
              className="rounded-lg border border-[#d6e0d2] bg-white px-2.5 py-1.5 text-xs focus:border-[#2b5d44] focus:outline-none"
            />
            <input
              type="number"
              min={5}
              max={120}
              value={draftAge}
              onChange={(e) => setDraftAge(e.target.value)}
              placeholder="Tuổi (vd: 22)"
              className="rounded-lg border border-[#d6e0d2] bg-white px-2.5 py-1.5 text-xs focus:border-[#2b5d44] focus:outline-none"
            />
            <input
              value={draftLocation}
              onChange={(e) => setDraftLocation(e.target.value)}
              placeholder="Nơi ở (vd: Tokyo / HN)"
              className="rounded-lg border border-[#d6e0d2] bg-white px-2.5 py-1.5 text-xs focus:border-[#2b5d44] focus:outline-none"
            />
            <input
              value={draftHometown}
              onChange={(e) => setDraftHometown(e.target.value)}
              placeholder="Quê quán (vd: Nghệ An)"
              className="rounded-lg border border-[#d6e0d2] bg-white px-2.5 py-1.5 text-xs focus:border-[#2b5d44] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <input
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              placeholder="Ghi chú thêm cho AI (sở thích, mục tiêu N4...)"
              className="min-w-0 flex-1 rounded-lg border border-[#d6e0d2] bg-white px-2.5 py-1.5 text-xs focus:border-[#2b5d44] focus:outline-none"
            />
            <button
              type="submit"
              disabled={savingMemory}
              className="shrink-0 rounded-lg bg-[#2b5d44] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#224b37] cursor-pointer"
            >
              {savingMemory ? "Lưu..." : "Lưu"}
            </button>
          </div>
        </form>
      )}

      {/* Mode Tabs: Chat AI vs Đối thoại trực tiếp (Pro) */}
      <div className="flex gap-1.5 border-b border-[#e6e4db] bg-[#f4f1ea] px-3 py-2">
        <button
          type="button"
          onClick={() => setChatTab("chat")}
          className={cn(
            "flex-1 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer",
            chatTab === "chat"
              ? "bg-white text-[#2b5d44] shadow-2xs"
              : "text-[#586059] hover:text-[#1c241e]",
          )}
        >
          <MessageCircle className="mr-1 inline h-3.5 w-3.5" />
          Hỏi đáp AI
        </button>
        <button
          type="button"
          onClick={() => setChatTab("voice-pro")}
          className={cn(
            "flex-1 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer",
            chatTab === "voice-pro"
              ? "bg-[#2b5d44] text-white shadow-2xs"
              : "text-[#586059] hover:text-[#1c241e]",
          )}
        >
          <Mic className="mr-1 inline h-3.5 w-3.5" />
          Đối thoại trực tiếp
          <Crown className="ml-1 inline h-3 w-3 text-[#f4d176]" />
        </button>
      </div>

      {/* Preserve VoiceRoleplayPanel state across tab switches; mute cleanly when inactive */}
      <div
        className={cn(
          "flex-1 overflow-hidden",
          chatTab !== "voice-pro" && "hidden",
        )}
      >
        <VoiceRoleplayPanel
          key={voiceResetSeq}
          compact
          active={open && chatTab === "voice-pro"}
        />
      </div>

      {chatTab === "chat" && (
        <>
      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-xs sm:text-[13px]"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex flex-col gap-1.5",
              m.role === "user" ? "items-end" : "items-start",
            )}
          >
            <div
              className={cn(
                "group relative max-w-[90%] rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-sm",
                m.role === "user"
                  ? "rounded-br-sm bg-gradient-to-br from-[#2b5d44] to-[#1e4632] text-white shadow-[#2b5d44]/20"
                  : "rounded-bl-sm border border-[#e3dfd4] bg-white/95 text-[#343c35]",
              )}
            >
              {m.role === "user" ? (
                <div className="whitespace-pre-line">{m.content}</div>
              ) : (
                <>
                  <div className="pr-5">{renderSafeRichText(m.content)}</div>
                  {m.id !== "welcome" && (
                    <button
                      type="button"
                      onClick={() => handleCopy(m.id, m.content)}
                      title="Sao chép câu trả lời"
                      aria-label="Sao chép câu trả lời"
                      className="absolute top-2 right-2 rounded p-1 text-[#8c938c] opacity-0 transition group-hover:opacity-100 hover:bg-[#f3f1ea] hover:text-[#1c241e] cursor-pointer"
                    >
                      {copiedId === m.id ? (
                        <Check className="h-3.5 w-3.5 text-[#2b5d44]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </>
              )}
            </div>

            {m.role === "assistant" &&
              m.speakSamples &&
              m.speakSamples.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pl-1">
                  {m.speakSamples.map((s, idx) => (
                    <div
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6dfd0] bg-[#f4efe2]/80 px-2.5 py-1 text-[11px]"
                    >
                      <SpeakButton text={s.text} />
                      <span className="font-semibold text-[#1c241e]">
                        {s.text}
                      </span>
                    </div>
                  ))}
                </div>
              )}

            {m.role === "assistant" && m.links && m.links.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pl-1">
                {m.links.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#cfe0cb] bg-[#e9f0e7] px-2.5 py-1 text-[11px] font-bold text-[#2b5d44] transition hover:bg-[#dce8d9]"
                  >
                    {lnk.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            )}

            {m.role === "assistant" && m.memoryUpdated && (
              <div className="inline-flex items-center gap-1 rounded-full border border-[#cfe0cb] bg-[#eef5ec] px-2.5 py-0.5 text-[10px] font-semibold text-[#26563e]">
                <Check className="h-3 w-3" />
                Đã lưu vào bộ nhớ Haru AI
              </div>
            )}
          </div>
        ))}

        {sending && (
          <div className="flex items-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#e6e4db] bg-white px-3.5 py-2.5 text-xs text-[#526053]">
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#2b5d44]" />
              Haru AI đang phân tích và soạn câu trả lời...
            </div>
          </div>
        )}

        {messages.length <= 1 && !sending && (
          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
              Gợi ý thử hỏi ngay:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-xl border border-[#d6e2d3] bg-white px-2.5 py-1.5 text-left text-[11px] font-medium text-[#2b5d44] transition hover:bg-[#e9f0e7] cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Minimalist 3D Robot Companion standing beside the pill input bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="border-t border-[#e8ebe3] bg-gradient-to-b from-[#f6f9f4] to-white px-3 pt-2 pb-2.5"
      >
        <div className="flex items-end gap-2">
          {/* Standing 3D Robot — auto-reads every answer; tap to stop or replay */}
          <button
            type="button"
            onClick={() => {
              if (readingReply) {
                stopRobotReading();
              } else if (latestAssistantMsg) {
                unlockAudioPlayback();
                void speakAnswerWithRobot(latestAssistantMsg.content);
              } else {
                toggleAutoRead();
              }
            }}
            title={
              readingReply
                ? "Haru Sensei đang đọc — Bấm để dừng"
                : latestAssistantMsg
                  ? "Bấm để Haru Sensei đọc lại câu trả lời"
                  : autoReadRobot
                    ? "Haru Sensei sẽ tự động đọc câu trả lời"
                    : "Đang tắt tự đọc — Bấm để bật"
            }
            aria-label="Haru Sensei tự đọc câu trả lời"
            className="group relative -mt-2 shrink-0 rounded-2xl p-0.5 transition hover:scale-105 active:scale-95 cursor-pointer"
          >
            <HaruRobotFull3D
              mood={sending ? "thinking" : readingReply ? "speaking" : "idle"}
              variant="dock"
            />
            {readingReply && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 items-center gap-0.5 rounded-full bg-emerald-500 px-1.5 shadow-sm">
                {[0.5, 1, 0.6].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.35, h * 1.2, 0.35] }}
                    transition={{ duration: 0.35, repeat: Infinity, delay: i * 0.08 }}
                    className="h-2.5 w-0.5 rounded-full bg-white"
                  />
                ))}
              </span>
            )}
          </button>

          <div className="mb-1 flex min-w-0 flex-1 items-end gap-1.5 rounded-2xl border border-[#d6e0d2] bg-[#f8faf6] p-1.5 shadow-[inset_0_1px_2px_rgba(31,74,52,0.04)] transition focus-within:border-[#2b5d44] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#2b5d44]/15">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Hỏi bất kỳ điều gì..."
              maxLength={1200}
              className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-2.5 py-2 text-xs text-[#1c241e] placeholder:text-[#848d85] focus:outline-none sm:text-sm"
            />
            <button
              type="button"
              onClick={toggleAutoRead}
              title={autoReadRobot ? "Đang bật tự động đọc" : "Đang tắt tự động đọc"}
              aria-label={autoReadRobot ? "Tắt tự động đọc" : "Bật tự động đọc"}
              className={cn(
                "flex h-9 w-8 shrink-0 items-center justify-center rounded-xl transition cursor-pointer",
                autoReadRobot
                  ? "text-[#2b5d44] hover:bg-[#eaf3e7]"
                  : "text-[#8c948d] hover:bg-[#eff1ec]",
              )}
            >
              {autoReadRobot ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Gửi câu hỏi"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2f6b4d] to-[#1e4632] text-white shadow-[0_4px_12px_rgba(30,70,50,0.28)] transition hover:brightness-110 active:scale-95 disabled:opacity-40 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>
        </>
      )}
    </div>
  );
}
