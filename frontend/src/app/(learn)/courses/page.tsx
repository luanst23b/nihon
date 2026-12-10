"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Suspense, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Crown,
  FileCheck2,
  Flame,
  Headphones,
  Search,
  Volume2,
  X,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { KanaFlip3DTile } from "@/components/japanese/Interactive3D";
import {
  HankoSeal,
  SakuraDriftLayer,
} from "@/components/japanese/HaruCraftMotifs";
import type { StickerId } from "@/components/japanese/HaruStickers";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { speakJapanese } from "@/lib/japanese";
import type { Course, JlptLevel, ProgressSummary } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const LEVELS: (JlptLevel | "ALL")[] = ["ALL", "N5", "N4", "N3", "N2", "N1"];

const LEVEL_STYLES: Record<
  JlptLevel,
  {
    shortLabel: string;
    badgeLabel: string;
    badgeVariant: "primary" | "warning";
    badgeClass?: string;
    sticker: StickerId;
    bannerClass: string;
    ctaClass: string;
    spineClass: string;
    nodeClass: string;
    chipClass: string;
    chapterPillClass: string;
    lessonNumberClass: string;
    card3dClass: string;
    examQuestions: number;
  }
> = {
  N5: {
    shortLabel: "Sơ cấp N5",
    badgeLabel: "SƠ CẤP 1 · JLPT N5",
    badgeVariant: "primary",
    sticker: "sakura",
    bannerClass:
      "border-[#cfe0cb] bg-gradient-to-r from-[#eef5ec] via-[#f8faf6] to-[#e9f0e7]",
    ctaClass: "bg-[#2b5d44]",
    spineClass: "bg-[#cfe0cb]",
    nodeClass: "bg-[#2b5d44]",
    chipClass:
      "border-[#d4e2d0] bg-[#f4f9f2] text-[#2b5d44] hover:bg-[#e4f0e0]",
    chapterPillClass: "bg-[#e9f0e7] text-[#2b5d44]",
    lessonNumberClass: "bg-[#2b5d44]",
    card3dClass:
      "border-[#cfe0cb] border-b-[#8eb58a] bg-gradient-to-b from-white via-[#fcfefb] to-[#eef6ec] hover:border-[#26563e] hover:border-b-[#1b4430] hover:shadow-[0_18px_32px_-14px_rgba(38,86,62,0.34)]",
    examQuestions: 50,
  },
  N4: {
    shortLabel: "Sơ cấp N4",
    badgeLabel: "SƠ CẤP 2 · JLPT N4",
    badgeVariant: "warning",
    sticker: "fuji",
    bannerClass:
      "border-[#e2d4b4] bg-gradient-to-r from-[#faf5e8] via-[#fdfbf6] to-[#f4efe2]",
    ctaClass: "bg-[#9b7022]",
    spineClass: "bg-[#e5d5b0]",
    nodeClass: "bg-[#b58939]",
    chipClass:
      "border-[#e5d9bc] bg-[#faf5e8] text-[#8a631b] hover:bg-[#f2e8ce]",
    chapterPillClass: "bg-[#f5efe0] text-[#8a631b]",
    lessonNumberClass: "bg-[#9b7022]",
    card3dClass:
      "border-[#e7d4a8] border-b-[#c7a562] bg-gradient-to-b from-white via-[#fffdf8] to-[#fbf3df] hover:border-[#d97706] hover:border-b-[#92400e] hover:shadow-[0_18px_32px_-14px_rgba(180,83,9,0.34)]",
    examQuestions: 50,
  },
  N3: {
    shortLabel: "Trung cấp N3",
    badgeLabel: "TRUNG CẤP · JLPT N3",
    badgeVariant: "primary",
    badgeClass: "bg-[#e6f1ee] text-[#1f5c52] border-[#b7dad0]",
    sticker: "matcha",
    bannerClass:
      "border-[#bfd8d0] bg-gradient-to-r from-[#ebf5f2] via-[#f8fbfa] to-[#e3efeb]",
    ctaClass: "bg-[#1f5c52]",
    spineClass: "bg-[#bfd8d0]",
    nodeClass: "bg-[#1f5c52]",
    chipClass:
      "border-[#c4ded6] bg-[#eef7f4] text-[#1f5c52] hover:bg-[#deeee8]",
    chapterPillClass: "bg-[#e6f1ee] text-[#1f5c52]",
    lessonNumberClass: "bg-[#1f5c52]",
    card3dClass:
      "border-[#bce0d6] border-b-[#6eb5a5] bg-gradient-to-b from-white via-[#f9fdfc] to-[#e9f6f2] hover:border-[#0d9488] hover:border-b-[#0f766e] hover:shadow-[0_18px_32px_-14px_rgba(13,148,136,0.34)]",
    examQuestions: 40,
  },
  N2: {
    shortLabel: "Trung cao cấp N2",
    badgeLabel: "TRUNG CAO CẤP · JLPT N2",
    badgeVariant: "primary",
    badgeClass: "bg-[#e8edf6] text-[#2e4870] border-[#c4d0e6]",
    sticker: "torii",
    bannerClass:
      "border-[#c9d3e4] bg-gradient-to-r from-[#eef2f8] via-[#fafbfd] to-[#e7ecf5]",
    ctaClass: "bg-[#2e4870]",
    spineClass: "bg-[#c9d3e4]",
    nodeClass: "bg-[#2e4870]",
    chipClass:
      "border-[#cbd5e6] bg-[#f1f4fa] text-[#2e4870] hover:bg-[#e4eaf4]",
    chapterPillClass: "bg-[#e8edf6] text-[#2e4870]",
    lessonNumberClass: "bg-[#2e4870]",
    card3dClass:
      "border-[#c6d4ec] border-b-[#7f9ad0] bg-gradient-to-b from-white via-[#f9fbff] to-[#ebf0fa] hover:border-[#2563eb] hover:border-b-[#1d4ed8] hover:shadow-[0_18px_32px_-14px_rgba(37,99,235,0.34)]",
    examQuestions: 40,
  },
  N1: {
    shortLabel: "Cao cấp N1",
    badgeLabel: "CAO CẤP · JLPT N1",
    badgeVariant: "warning",
    badgeClass: "bg-[#f6eaec] text-[#7c2939] border-[#e2c2c8]",
    sticker: "daruma",
    bannerClass:
      "border-[#e2c6cb] bg-gradient-to-r from-[#faf0f2] via-[#fdfafb] to-[#f4e7ea]",
    ctaClass: "bg-[#7c2939]",
    spineClass: "bg-[#e2c6cb]",
    nodeClass: "bg-[#7c2939]",
    chipClass:
      "border-[#e3c8cd] bg-[#fbf1f3] text-[#7c2939] hover:bg-[#f4e4e7]",
    chapterPillClass: "bg-[#f6eaec] text-[#7c2939]",
    lessonNumberClass: "bg-[#7c2939]",
    card3dClass:
      "border-[#e6c5cb] border-b-[#be7a88] bg-gradient-to-b from-white via-[#fffafa] to-[#faedf0] hover:border-[#be185d] hover:border-b-[#881337] hover:shadow-[0_18px_32px_-14px_rgba(190,24,93,0.34)]",
    examQuestions: 40,
  },
};

const HIRAGANA_ROWS = [
  ["あ a", "い i", "う u", "え e", "お o"],
  ["か ka", "き ki", "く ku", "け ke", "こ ko"],
  ["さ sa", "し shi", "す su", "せ se", "そ so"],
  ["た ta", "ち chi", "つ tsu", "て te", "と to"],
  ["な na", "に ni", "ぬ nu", "ね ne", "の no"],
  ["は ha", "ひ hi", "ふ fu", "へ he", "ほ ho"],
  ["ま ma", "み mi", "む mu", "め me", "も mo"],
  ["や ya", "—", "ゆ yu", "—", "よ yo"],
  ["ら ra", "り ri", "る ru", "れ re", "ろ ro"],
  ["わ wa", "—", "—", "—", "を o"],
  ["ん n", "", "", "", ""],
];

const KATAKANA_ROWS = [
  ["ア a", "イ i", "ウ u", "エ e", "オ o"],
  ["カ ka", "キ ki", "ク ku", "ケ ke", "コ ko"],
  ["サ sa", "シ shi", "ス su", "セ se", "ソ so"],
  ["タ ta", "チ chi", "ツ tsu", "テ te", "ト to"],
  ["ナ na", "ニ ni", "ヌ nu", "ネ ne", "ノ no"],
  ["ハ ha", "ヒ hi", "フ fu", "ヘ he", "ホ ho"],
  ["マ ma", "ミ mi", "ム mu", "メ me", "モ mo"],
  ["ヤ ya", "—", "ユ yu", "—", "ヨ yo"],
  ["ラ ra", "リ ri", "ル ru", "レ re", "ロ ro"],
  ["ワ wa", "—", "—", "—", "ヲ o"],
  ["ン n", "", "", "", ""],
];

const CLASSROOM_GREETINGS = [
  { jp: "おはようございます", romaji: "Ohayou gozaimasu", vi: "Chào buổi sáng" },
  { jp: "こんにちは", romaji: "Konnichiwa", vi: "Xin chào (ban ngày)" },
  { jp: "こんばんは", romaji: "Konbanwa", vi: "Chào buổi tối" },
  { jp: "さようなら", romaji: "Sayounara", vi: "Tạm biệt" },
  { jp: "ありがとうございます", romaji: "Arigatou gozaimasu", vi: "Xin cảm ơn" },
  { jp: "すみません", romaji: "Sumimasen", vi: "Xin lỗi / Làm phiền" },
  { jp: "わかりましたか", romaji: "Wakarimashita ka", vi: "Các bạn hiểu chưa?" },
  {
    jp: "もういちどおねがいします",
    romaji: "Mou ichido onegaishimasu",
    vi: "Xin hãy nói lại lần nữa",
  },
];

const CHAPTERS: {
  id: string;
  stageNo: number;
  level: JlptLevel;
  title: string;
  subtitle: string;
  desc: string;
  fukushu: string;
  minOrder: number;
  maxOrder: number;
}[] = [
  {
    id: "ch1",
    stageNo: 1,
    level: "N5",
    title: "Chặng 1 (Bài 01–07)",
    subtitle: "Câu danh từ, Thời gian, Di chuyển & Cho – Nhận",
    desc: "Cấu trúc N1 は N2 です, Chỉ định これ・それ・あれ, Địa điểm ここ・そこ・あそこ, Chia động từ ます, Đi đâu/Làm gì với trợ từ へ・で・を・に.",
    fukushu:
      "Mốc Ôn tập 復習 A (Sau Bài 07): Tổng hợp danh từ, trợ từ cơ bản & động từ nhóm thì ます",
    minOrder: 1,
    maxOrder: 7,
  },
  {
    id: "ch2",
    stageNo: 2,
    level: "N5",
    title: "Chặng 2 (Bài 08–13)",
    subtitle: "Tính từ い/な, Tồn tại, Lượng từ & Mong muốn",
    desc: "Tính từ い/な, Sở thích năng lực が, Sự tồn tại います・あります, Bộ đếm số lượng, Quá khứ/So sánh & Mẫu câu muốn có/muốn làm ほしい・たい.",
    fukushu:
      "Mốc Ôn tập 復習 B (Sau Bài 13): Phân biệt tính từ, trợ từ tồn tại & mục đích Vに行きます",
    minOrder: 8,
    maxOrder: 13,
  },
  {
    id: "ch3",
    stageNo: 3,
    level: "N5",
    title: "Chặng 3 (Bài 14–20)",
    subtitle: "Thể て, Thể ない, Thể từ điển & Thể thông thường",
    desc: "Hệ thống chia 4 thể động từ cốt lõi N5: Yêu cầu/Xin phép/Cấm đoán (て), Nghĩa vụ (ない), Khả năng (Vる), Kinh nghiệm (た) & Văn nói thân mật (普通形).",
    fukushu:
      "Mốc Ôn tập 復習 C (Sau Bài 20): Thành thạo biến đổi động từ 4 thể Lịch sự ↔ Thông thường",
    minOrder: 14,
    maxOrder: 20,
  },
  {
    id: "ch4",
    stageNo: 4,
    level: "N5",
    title: "Chặng 4 (Bài 21–25)",
    subtitle: "Hoàn thiện Sơ cấp 1 — Ý kiến, Định ngữ & Vたら",
    desc: "Trích dẫn と思います・と言いました, Mệnh đề bổ nghĩa danh từ, Mệnh đề thời điểm とき / と, Cho nhận hành động & Điều kiện giả định Vたら・Vても.",
    fukushu:
      "Ôn tập tổng kết Sơ cấp 1 (復習 D · Bài 01–25): Sẵn sàng thi Đề tổng hợp JLPT N5 (50 câu)",
    minOrder: 21,
    maxOrder: 25,
  },
  {
    id: "ch5",
    stageNo: 5,
    level: "N4",
    title: "Chặng 5 (Bài 26–31)",
    subtitle: "Nhấn mạnh んです, Khả năng & Tự/Ngoại động từ",
    desc: "Mở đầu Sơ cấp N4: ～んです, Thể khả năng (可能形), Hai việc song song ながら, Trạng thái tự/ngoại động từ ています・てあります & Thể ý định.",
    fukushu:
      "Mốc Ôn tập 復習 E (Sau Bài 31): Phân biệt tự động từ – ngoại động từ & dự định tương lai",
    minOrder: 26,
    maxOrder: 31,
  },
  {
    id: "ch6",
    stageNo: 6,
    level: "N4",
    title: "Chặng 6 (Bài 32–38)",
    subtitle: "Lời khuyên, Điều kiện ば, Bị động & Danh từ hóa",
    desc: "Lời khuyên ほうがいい, Suy đoán でしょう/かもしれません, Mệnh lệnh/Cấm chỉ, Điều kiện Vば, Mục đích ように, Thể bị động (受け身) & Danh từ hóa の.",
    fukushu:
      "Mốc Ôn tập 復習 F (Sau Bài 38): Thành thạo Điều kiện ば, Biến đổi ようになる & Bị động",
    minOrder: 32,
    maxOrder: 38,
  },
  {
    id: "ch7",
    stageNo: 7,
    level: "N4",
    title: "Chặng 7 (Bài 39–44)",
    subtitle: "Nguyên nhân ので, Câu hỏi lồng & Kính trọng",
    desc: "Nguyên nhân khách quan ので, Câu hỏi lồng か/かどうか, Cho nhận kính trọng いただきます・くださいます, Mục đích ために/のに, Trực quan そうです & Quá mức すぎます.",
    fukushu:
      "Mốc Ôn tập 復習 G (Sau Bài 44): Phân biệt chính xác ために vs のに và cấp bậc Cho – Nhận",
    minOrder: 39,
    maxOrder: 44,
  },
  {
    id: "ch8",
    stageNo: 8,
    level: "N4",
    title: "Chặng 8 (Bài 45–50)",
    subtitle: "Hoàn thiện Sơ cấp 2 — Sai khiến & Kính ngữ",
    desc: "Tình huống 場合は & のに, Thời điểm ところです・ばかり・はず, Nghe nói/Có vẻ そうです・ようです, Thể sai khiến (使役) & Trọn bộ Tôn kính ngữ – Khiêm nhường ngữ.",
    fukushu:
      "Ôn tập tổng kết Sơ cấp 2 (復習 H · Bài 26–50): Chinh phục Đề tổng hợp JLPT N4 (50 câu)",
    minOrder: 45,
    maxOrder: 50,
  },
  {
    id: "ch9",
    stageNo: 9,
    level: "N3",
    title: "Chặng 9 (Bài 51–55)",
    subtitle: "Trung cấp 1 — Thời điểm, Nguyên nhân & Giả định",
    desc: "Các cấu trúc diễn đạt thời điểm うちに・ところ・ばかり, nguyên nhân せい・おかげ・ため, điều kiện なら・としたら và bị động – sai khiến N3.",
    fukushu:
      "Ôn tập Trung cấp 1 (復習 I · Bài 51–55): Hệ thống hóa từ vựng & ngữ pháp JLPT N3 nền tảng",
    minOrder: 51,
    maxOrder: 55,
  },
  {
    id: "ch10",
    stageNo: 10,
    level: "N3",
    title: "Chặng 10 (Bài 56–60)",
    subtitle: "Hoàn thiện Trung cấp — Phán đoán & Diễn ngôn",
    desc: "Suy luận – khẳng định わけではない・に違いない・はずがない, trạng thái っぱなし・かけ・とおり và ngữ pháp đọc hiểu báo chí N3.",
    fukushu:
      "Ôn tập Trung cấp 2 (復習 J · Bài 56–60): Chinh phục Đề tổng hợp JLPT N3 (40 câu)",
    minOrder: 56,
    maxOrder: 60,
  },
  {
    id: "ch11",
    stageNo: 11,
    level: "N2",
    title: "Chặng 11 (Bài 61–65)",
    subtitle: "Trung cao cấp 1 — Văn phong trang trọng & Lập luận",
    desc: "Cấu trúc văn viết – tin tức において・に関して・に伴い, phạm vi – ngoại lệ 限り・に限らず và tất yếu khách quan ざるを得ない.",
    fukushu:
      "Ôn tập Trung cao cấp 1 (復習 K · Bài 61–65): Củng cố Kanji & Ngữ pháp báo chí JLPT N2",
    minOrder: 61,
    maxOrder: 65,
  },
  {
    id: "ch12",
    stageNo: 12,
    level: "N2",
    title: "Chặng 12 (Bài 66–70)",
    subtitle: "Hoàn thiện Trung cao cấp — Nhượng bộ & Phản biện",
    desc: "Nhượng bộ tinh tế ものの・にもかかわらず, phủ định mạnh わけにはいかない・どころではない và tổng hợp diễn ngôn kinh tế – xã hội N2.",
    fukushu:
      "Ôn tập Trung cao cấp 2 (復習 L · Bài 66–70): Chinh phục Đề tổng hợp JLPT N2 (40 câu)",
    minOrder: 66,
    maxOrder: 70,
  },
  {
    id: "ch13",
    stageNo: 13,
    level: "N1",
    title: "Chặng 13 (Bài 71–75)",
    subtitle: "Cao cấp 1 — Văn học, Triết luận & Văn ngôn",
    desc: "Mẫu câu trang trọng tối cao いかんによっては・を余儀なくされる・極まりない, sắc thái văn chương và lập luận học thuật chuyên sâu.",
    fukushu:
      "Ôn tập Cao cấp 1 (復習 M · Bài 71–75): Hệ thống Hán tự học thuật & thành ngữ JLPT N1",
    minOrder: 71,
    maxOrder: 75,
  },
  {
    id: "ch14",
    stageNo: 14,
    level: "N1",
    title: "Chặng 14 (Bài 76–80)",
    subtitle: "Đỉnh cao JLPT N1 — Phân tích tinh vi & Thực chiến",
    desc: "Cấu trúc bậc cao ずにはおかない・てやまない・と相まって・べからず và tổng ôn toàn diện 80 bài lộ trình Haru Japanese.",
    fukushu:
      "Tổng kết Cao cấp (復習 N · Bài 76–80): Chinh phục Đề tổng hợp JLPT N1 (40 câu)",
    minOrder: 76,
    maxOrder: 80,
  },
];

function CoursesContent() {
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const initialLevel = (searchParams.get("level") as JlptLevel) || "ALL";
  const [level, setLevel] = useState<JlptLevel | "ALL">(initialLevel);
  const [lessonSearch, setLessonSearch] = useState("");
  const [showIntro, setShowIntro] = useState(false);
  const [kanaTab, setKanaTab] = useState<
    "hiragana" | "katakana" | "greetings"
  >("hiragana");
  const [collapsedChapters, setCollapsedChapters] = useState<
    Record<string, boolean>
  >({});

  const { data, isLoading, error } = useQuery({
    queryKey: ["courses", level],
    queryFn: () =>
      apiGet<Course[]>(level === "ALL" ? "/courses" : `/courses?level=${level}`),
  });

  const { data: progressRes } = useQuery({
    queryKey: ["courses-progress", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const courses = useMemo(() => data?.data ?? [], [data?.data]);

  const visibleChapters = useMemo(
    () =>
      CHAPTERS.filter((ch) => (level === "ALL" ? true : ch.level === level)),
    [level],
  );

  const completedCount = progressRes?.data?.completedLessons ?? 0;
  const totalLessonsCount = 80;
  const overallPct = Math.min(
    100,
    Math.round((completedCount / totalLessonsCount) * 100),
  );
  const streakDays = progressRes?.data?.streakDays ?? 0;

  const firstLesson = courses[0]?.lessons?.[0];
  const normalizedQuery = lessonSearch.trim().toLowerCase();

  const toggleChapter = (id: string) => {
    setCollapsedChapters((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Scenic Sakura Plum & Rose Roadmap Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#8f1f47]/40 bg-gradient-to-br from-[#56132b] via-[#8b1e44] to-[#be2d59] p-5 text-white shadow-[0_22px_50px_rgba(91,20,45,0.34)] sm:p-8">
        <div className="haru-seigaiha pointer-events-none absolute inset-0 opacity-65" />
        <SakuraDriftLayer />
        <div
          aria-hidden="true"
          className="pointer-events-none -top-16 -right-16 absolute h-56 w-56 rounded-full bg-[#fda4af]/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none -bottom-16 -left-10 absolute h-48 w-48 rounded-full bg-[#fde68a]/18 blur-2xl"
        />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <HankoSeal kanji="道" label="80 BÀI N5–N1" tone="ivory" size="sm" />
              {session?.user && (
                <div className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-100">
                  <Flame className="h-3.5 w-3.5 text-amber-300" />
                  Chuỗi {streakDays} ngày
                </div>
              )}
            </div>

            <div className="flex items-start gap-3">
              <div className="hidden shrink-0 rounded-2xl border border-white/25 bg-white/12 p-1.5 backdrop-blur-xs sm:block">
                <HaruSticker id="sakura" size="md" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Lộ trình chinh phục tiếng Nhật N5 → N1
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-[#ffe6ed]">
                  Bám sát từng bước từ Nhập môn bảng chữ cái → Sơ cấp (N5–N4 · Bài 01–50) → Trung &amp; Cao cấp (N3–N1 · Bài 51–80) với 14 chặng ôn tập 復習 và 89 bài kiểm tra.
                </p>
              </div>
            </div>

            {/* Live Progress Track & Quick CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {session?.user && (
                <div className="w-full space-y-1.5 rounded-2xl border border-white/20 bg-white/12 px-3.5 py-2.5 backdrop-blur-xs sm:w-auto sm:min-w-[210px] sm:flex-1 sm:max-w-xs">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#ffd9e4]">Tiến độ toàn khóa</span>
                    <span className="font-bold text-white">
                      {completedCount}/{totalLessonsCount} bài ({overallPct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#fde68a] to-[#fda4af] transition-all duration-500"
                      style={{ width: `${Math.max(4, overallPct)}%` }}
                    />
                  </div>
                </div>
              )}

              <Link
                href={
                  firstLesson
                    ? `/lessons/${firstLesson.slug}`
                    : "/lessons/n5-bai-01"
                }
                className="inline-flex items-center gap-2 rounded-2xl bg-[#fff7ed] px-5 py-2.5 text-sm font-extrabold text-[#7f1d3a] shadow-md transition hover:-translate-y-0.5 hover:bg-white"
              >
                Vào học ngay <ArrowRight className="h-4 w-4 text-[#be185d]" />
              </Link>
              <Link
                href="/flashcard"
                className="inline-flex items-center gap-1.5 rounded-2xl border border-white/30 bg-white/12 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <Headphones className="h-4 w-4 text-[#fde6b7]" />
                Luyện nghe
              </Link>
            </div>
          </div>

          {/* Stats Summary Tile */}
          <div className="grid grid-cols-3 gap-2.5 lg:w-64 lg:shrink-0 lg:grid-cols-1">
            {[
              { label: "Bài học N5 → N1", value: "80 bài", sub: "50 N5–N4 + 30 N3–N1" },
              { label: "Chặng & Mốc ôn tập", value: "14 chặng", sub: "復習 A → N" },
              { label: "Từ vựng & Ngữ pháp", value: "2.190+", sub: "400 mẫu · 1.116 Kanji" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-xs"
              >
                <div className="text-[10px] font-medium text-emerald-100/80">
                  {stat.label}
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="text-sm font-bold text-white sm:text-base">
                    {stat.value}
                  </span>
                  <span className="hidden text-[10px] text-emerald-200 sm:inline">
                    {stat.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Bar: Level Tabs + Quick Lesson Search + Jump Chips */}
      <div className="space-y-3 rounded-2xl border border-[#e6e4db] bg-white p-3.5 shadow-2xs sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex w-full overflow-x-auto rounded-xl border border-[#e6e4db] bg-[#f4f1ea] p-1 sm:inline-flex sm:w-auto">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={cn(
                  "flex-1 rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition sm:flex-none cursor-pointer",
                  level === lvl
                    ? "bg-white text-[#2b5d44] shadow-xs"
                    : "text-[#666e67] hover:text-[#1c241e]",
                )}
              >
                {lvl === "ALL" ? "Trọn bộ 80 bài" : LEVEL_STYLES[lvl].shortLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8c938c]" />
            <input
              type="text"
              value={lessonSearch}
              onChange={(e) => setLessonSearch(e.target.value)}
              placeholder="Tìm nhanh bài, ngữ pháp (vd: thể て, bài 14)..."
              className="h-10 w-full rounded-xl border border-[#e6e4db] bg-[#fbfaf7] pr-8 pl-9 text-base text-[#1c241e] placeholder:text-xs placeholder:text-[#8c938c] focus:border-[#2b5d44] focus:bg-white focus:outline-none sm:text-sm sm:placeholder:text-sm"
            />
            {lessonSearch && (
              <button
                type="button"
                onClick={() => setLessonSearch("")}
                aria-label="Xóa tìm kiếm"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[#7a827b] hover:bg-[#efede6] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Chapter Jump Bar */}
        <div className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-[#f0eee6] pt-2.5">
          <span className="shrink-0 text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
            Đi nhanh:
          </span>
          {visibleChapters.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              onClick={() =>
                setCollapsedChapters((prev) => ({ ...prev, [ch.id]: false }))
              }
              className={cn(
                "shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap transition",
                LEVEL_STYLES[ch.level].chipClass,
              )}
            >
              Chặng {ch.stageNo} ({String(ch.minOrder).padStart(2, "0")}–
              {String(ch.maxOrder).padStart(2, "0")})
            </a>
          ))}
        </div>
      </div>

      {/* Bài 00: Phần Mở đầu Nhập môn trước Bài 01 */}
      {(level === "ALL" || level === "N5") && !normalizedQuery && (
        <Card className="overflow-hidden border-[#cfe0cb] bg-gradient-to-r from-[#f6faf4] via-[#fbfaf7] to-[#faf4e4] shadow-xs">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f0e7] px-2.5 py-0.5 text-[10px] font-bold text-[#2b5d44]">
                  BÀI 00 · NHẬP MÔN BẮT BUỘC
                </div>
                <h2 className="text-base font-bold text-[#1c241e] sm:text-lg">
                  Bảng chữ cái Hiragana, Katakana &amp; Câu chào hỏi trên lớp
                </h2>
                <p className="text-xs text-[#666e67]">
                  Nắm chắc 46 chữ cái lật thẻ 3D cùng phát âm chuẩn bản xứ trước khi vào Bài 01.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIntro((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#2b5d44]/30 bg-white px-4 py-2 text-xs font-bold text-[#2b5d44] shadow-2xs transition hover:bg-[#e9f0e7] cursor-pointer"
              >
                {showIntro ? "Thu gọn bảng chữ cái" : "Mở bảng chữ cái 3D"}
                {showIntro ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>

            {showIntro && (
              <div className="mt-4 space-y-4 border-t border-[#e8e4d8] pt-4">
                <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto">
                  {[
                    { id: "hiragana", label: "Bảng Hiragana (46 âm)" },
                    { id: "katakana", label: "Bảng Katakana (46 âm)" },
                    { id: "greetings", label: "Chào hỏi & Câu trên lớp" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setKanaTab(t.id as typeof kanaTab)}
                      className={cn(
                        "shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition cursor-pointer",
                        kanaTab === t.id
                          ? "bg-[#2b5d44] text-white"
                          : "border border-[#e6e4db] bg-white text-[#586059]",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {kanaTab === "greetings" ? (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {CLASSROOM_GREETINGS.map((item) => (
                      <button
                        key={item.jp}
                        type="button"
                        onClick={() => speakJapanese(item.jp)}
                        className="flex items-center justify-between rounded-2xl border border-[#e6e4db] bg-white p-3.5 text-left transition hover:border-[#8fb59c] hover:shadow-xs cursor-pointer"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#1c241e]">
                            {item.jp}
                          </div>
                          <div className="text-xs font-medium text-[#2b5d44]">
                            {item.romaji}
                          </div>
                          <div className="text-xs text-[#666e67]">{item.vi}</div>
                        </div>
                        <Volume2 className="h-4 w-4 shrink-0 text-[#2b5d44]" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-[#666e67]">
                      Chạm vào từng ô chữ để lật thẻ 3D và nghe phát âm chuẩn.
                    </p>
                    <div className="overflow-x-auto pb-1">
                      <div className="min-w-[290px] space-y-1.5">
                        {(kanaTab === "hiragana"
                          ? HIRAGANA_ROWS
                          : KATAKANA_ROWS
                        ).map((row, rIdx) => (
                          <div key={rIdx} className="grid grid-cols-5 gap-1.5">
                            {row.map((cell, cIdx) => {
                              if (!cell || cell === "—") {
                                return (
                                  <div
                                    key={cIdx}
                                    className="flex h-14 items-center justify-center rounded-xl bg-[#f3f1ea]/50 text-xs text-[#9aa09a]"
                                  >
                                    {cell}
                                  </div>
                                );
                              }
                              const [char, romaji] = cell.split(" ");
                              return (
                                <KanaFlip3DTile
                                  key={cIdx}
                                  kana={char}
                                  romaji={romaji}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {isLoading && (
        <div className="rounded-2xl border border-[#e6e4db] bg-white p-8 text-center text-sm text-[#666e67]">
          <div>Đang tải lộ trình 80 bài JLPT N5 → N1...</div>
          <ColdStartNotice active={isLoading} />
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          Không thể kết nối API backend ({(error as Error).message}).
        </div>
      )}

      {/* Courses + Visual Timeline Roadmap */}
      <div className="space-y-10">
        {courses.map((course) => {
          const levelMeta = LEVEL_STYLES[course.level] ?? LEVEL_STYLES.N5;
          const courseChapters = CHAPTERS.filter(
            (ch) => ch.level === course.level,
          );

          return (
            <section key={course.id} className="space-y-5">
              {/* Level Section Banner */}
              <div
                className={cn(
                  "flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-4 shadow-2xs sm:px-6",
                  levelMeta.bannerClass,
                )}
              >
                <div className="flex items-center gap-3">
                  <HaruSticker id={levelMeta.sticker} size="md" />
                  <div>
                    <Badge
                      variant={levelMeta.badgeVariant}
                      className={levelMeta.badgeClass}
                    >
                      {levelMeta.badgeLabel}
                    </Badge>
                    <h2 className="mt-1 text-lg font-bold text-[#1c241e] sm:text-xl">
                      {course.title}
                    </h2>
                    {course.description && (
                      <p className="mt-0.5 text-xs text-[#526053]">
                        {course.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-bold text-[#1c241e] shadow-2xs">
                    {course.lessons.length} bài · {courseChapters.length} chặng
                  </span>
                  <Link
                    href={`/jlpt/${course.level}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:brightness-110",
                      levelMeta.ctaClass,
                    )}
                  >
                    <FileCheck2 className="h-3.5 w-3.5" />
                    Đề {levelMeta.examQuestions} câu {course.level}
                  </Link>
                </div>
              </div>

              {/* Timeline Stepper across Chapters */}
              <div className="relative space-y-5 sm:pl-6">
                {/* Vertical Spine Line on sm+ */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute top-4 bottom-4 left-[11px] hidden w-0.5 sm:block",
                    levelMeta.spineClass,
                  )}
                />

                {courseChapters.map((ch) => {
                  const rawChapterLessons = course.lessons.filter(
                    (l) => l.order >= ch.minOrder && l.order <= ch.maxOrder,
                  );
                  const chapterLessons = normalizedQuery
                    ? rawChapterLessons.filter((l) => {
                        const haystack =
                          `bài ${l.order} ${String(l.order).padStart(2, "0")} ${l.title} ${l.summary ?? ""} ${ch.subtitle} ${ch.desc}`.toLowerCase();
                        return haystack.includes(normalizedQuery);
                      })
                    : rawChapterLessons;

                  if (chapterLessons.length === 0) return null;

                  const totalVocab = chapterLessons.reduce(
                    (acc, l) => acc + (l._count?.vocabulary ?? 0),
                    0,
                  );
                  const totalGrammar = chapterLessons.reduce(
                    (acc, l) => acc + (l._count?.grammar ?? 0),
                    0,
                  );
                  const isCollapsed =
                    Boolean(collapsedChapters[ch.id]) && !normalizedQuery;

                  return (
                    <div key={ch.id} id={ch.id} className="relative scroll-mt-20">
                      {/* Milestone Node on Vertical Timeline */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute top-5 -left-6 hidden h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white shadow-sm sm:flex",
                          levelMeta.nodeClass,
                        )}
                      >
                        {ch.stageNo}
                      </div>

                      <Card className="overflow-hidden border-[#e4dfd3] bg-white shadow-xs transition hover:border-[#c8d8c4]">
                        {/* Chapter Header */}
                        <button
                          type="button"
                          onClick={() => toggleChapter(ch.id)}
                          className="flex w-full items-start justify-between gap-3 border-b border-[#f0ede4] bg-[#fcfbf8] px-4 py-3.5 text-left transition hover:bg-[#f6f8f3] sm:px-5 sm:py-4 cursor-pointer"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  "inline-flex items-center rounded-lg px-2 py-0.5 text-[10px] font-bold uppercase",
                                  levelMeta.chapterPillClass,
                                )}
                              >
                                {ch.title}
                              </span>
                              <span className="text-[11px] font-semibold text-[#7a827b]">
                                {chapterLessons.length} bài · {totalVocab} từ ·{" "}
                                {totalGrammar} ngữ pháp
                              </span>
                            </div>
                            <h3 className="text-sm font-bold text-[#1c241e] sm:text-base">
                              {ch.subtitle}
                            </h3>
                            <p className="text-xs leading-relaxed text-[#666e67]">
                              {ch.desc}
                            </p>
                          </div>
                          <span className="mt-1 shrink-0 rounded-lg border border-[#e6e4db] bg-white p-1.5 text-[#586059]">
                            {isCollapsed ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronUp className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        {!isCollapsed && (
                          <CardContent className="space-y-4 p-4 sm:p-5">
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                              {chapterLessons.map((lesson) => (
                                <Link
                                  key={lesson.id}
                                  href={`/lessons/${lesson.slug}`}
                                  className={cn(
                                    "group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-b-[5px] p-4 transition-all duration-200",
                                    "shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_20px_-14px_rgba(24,58,41,0.22)]",
                                    "hover:-translate-y-1.5 hover:[transform:perspective(820px)_rotateX(3.5deg)_rotateY(-2.5deg)] active:translate-y-[2px] active:border-b-[2px]",
                                    levelMeta.card3dClass,
                                  )}
                                >
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-white/0 via-white/80 to-white/0 opacity-60"
                                  />
                                  <div>
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={cn(
                                            "flex h-8 w-8 items-center justify-center rounded-xl border border-white/40 text-xs font-black text-white shadow-[0_6px_14px_-4px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3",
                                            lesson.isPro
                                              ? levelMeta.lessonNumberClass
                                              : "bg-gradient-to-br from-emerald-500 to-emerald-700",
                                          )}
                                        >
                                          {String(lesson.order).padStart(2, "0")}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#3c4a3f]">
                                          <BookOpen className="h-3.5 w-3.5 text-[#26563e]" />
                                          Bài {String(lesson.order).padStart(2, "0")}
                                        </span>
                                      </div>

                                      {lesson.isPro ? (
                                        <Badge
                                          variant="warning"
                                          className="gap-1 shadow-2xs"
                                        >
                                          <Crown className="h-3 w-3" />
                                          PRO
                                        </Badge>
                                      ) : (
                                        <Badge variant="primary" className="shadow-2xs">
                                          MIỄN PHÍ
                                        </Badge>
                                      )}
                                    </div>

                                    <h4 className="mt-3 line-clamp-2 text-[14.5px] leading-snug font-extrabold text-[#18211a] transition group-hover:text-[#26563e]">
                                      {lesson.title}
                                    </h4>
                                    {lesson.summary && (
                                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#58635a]">
                                        {lesson.summary}
                                      </p>
                                    )}
                                  </div>

                                  <div className="mt-4 space-y-2 border-t border-black/[0.06] pt-2.5 text-[11px] text-[#58635a]">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-1.5">
                                        <span className="rounded-lg border border-black/[0.06] bg-white/85 px-2 py-0.5 text-[11px] font-extrabold text-[#2a332b] shadow-2xs">
                                          {lesson._count?.vocabulary ?? 0} từ mới
                                        </span>
                                        <span className="rounded-lg border border-[#cfe0cb] bg-[#eef6ec] px-2 py-0.5 text-[11px] font-extrabold text-[#26563e] shadow-2xs">
                                          {lesson._count?.grammar ?? 0} mẫu
                                        </span>
                                      </div>
                                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#26563e] shadow-2xs transition group-hover:translate-x-0.5 group-hover:bg-[#26563e] group-hover:text-white">
                                        <ArrowRight className="h-3.5 w-3.5" />
                                      </span>
                                    </div>
                                  </div>
                                </Link>
                              ))}
                            </div>

                            {/* Checkpoint Review Banner */}
                            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#e3d7ba] bg-gradient-to-r from-[#faf5e7] to-[#f4efe2] px-4 py-3 text-xs">
                              <div className="flex items-center gap-2 font-semibold text-[#6a501e]">
                                <Award className="h-4 w-4 shrink-0 text-[#b58939]" />
                                <span>{ch.fukushu}</span>
                              </div>
                              <Link
                                href={`/jlpt/${course.level}`}
                                className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 font-bold text-[#2b5d44] shadow-2xs transition hover:bg-[#e9f0e7]"
                              >
                                Luyện đề {course.level} →
                              </Link>
                            </div>
                          </CardContent>
                        )}
                      </Card>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-[#666e67]">Đang tải lộ trình...</div>
      }
    >
      <CoursesContent />
    </Suspense>
  );
}
