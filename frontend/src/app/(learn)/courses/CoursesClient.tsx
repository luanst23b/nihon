"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Suspense, useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BookText,
  ChevronDown,
  ChevronUp,
  Compass,
  Crown,
  FileCheck2,
  Flame,
  Gamepad2,
  Headphones,
  Lock,
  Mic,
  Search,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { SearchParamsSync } from "@/components/common/SearchParamsSync";
import { KanaFlip3DTile } from "@/components/japanese/Interactive3D";
import type { StickerId } from "@/components/japanese/HaruStickers";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { speakJapanese } from "@/lib/japanese";
import type { ApiEnvelope, Course, JlptLevel, ProgressSummary } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const LEVELS: (JlptLevel | "ALL")[] = ["ALL", "N5", "N4", "N3", "N2", "N1"];

const LEVEL_PAVILION_META: Record<
  JlptLevel,
  {
    jpRank: string;
    kanjiSeal: string;
    tagline: string;
    milestoneVi: string;
    vocabEstimate: string;
    grammarEstimate: string;
    gradientCard: string;
  }
> = {
  N5: {
    jpRank: "入門・初級",
    kanjiSeal: "初",
    tagline: "Nền tảng vững chắc · Bảng chữ cái & Giao tiếp sinh hoạt",
    milestoneVi: "Đọc thông Kana, tự giới thiệu, hỏi đường, mua sắm & chia thể cơ bản.",
    vocabEstimate: "1.200+ từ",
    grammarEstimate: "150 mẫu",
    gradientCard:
      "from-[#f4fbf6] via-[#fffdf9] to-[#e9f5ed] border-[#9ec3ae] hover:border-[#1e6b52]",
  },
  N4: {
    jpRank: "初中級",
    kanjiSeal: "基",
    tagline: "Phản xạ hội thoại đời sống & Chia thể nâng cao",
    milestoneVi: "Làm chủ Khả năng, Bị động, Sai khiến, Kính ngữ sơ cấp & kể trải nghiệm.",
    vocabEstimate: "1.300+ từ",
    grammarEstimate: "180 mẫu",
    gradientCard:
      "from-[#fffaf0] via-[#fffdf9] to-[#f8ebd0] border-[#d6b779] hover:border-[#8c6534]",
  },
  N3: {
    jpRank: "中級",
    kanjiSeal: "中",
    tagline: "Cầu nối trung cấp · Đọc báo, phim ảnh & Công sở",
    milestoneVi: "Diễn đạt sắc thái nguyên nhân, suy đoán, văn hóa Honne–Tatemae tự nhiên.",
    vocabEstimate: "1.800+ từ",
    grammarEstimate: "210 mẫu",
    gradientCard:
      "from-[#eef7f6] via-[#fffdf9] to-[#dfeeec] border-[#8bbab3] hover:border-[#1f5c55]",
  },
  N2: {
    jpRank: "上級",
    kanjiSeal: "上",
    tagline: "Chinh phục doanh nghiệp Nhật · Tin tức & Lập luận",
    milestoneVi: "Phỏng vấn công ty Nhật, đọc văn bản hành chính, phân biệt mẫu đồng nghĩa.",
    vocabEstimate: "2.100+ từ",
    grammarEstimate: "220 mẫu",
    gradientCard:
      "from-[#f5f3fb] via-[#fffdf9] to-[#eae4f7] border-[#b7a5dc] hover:border-[#5b3b9c]",
  },
  N1: {
    jpRank: "最上級",
    kanjiSeal: "極",
    tagline: "Đỉnh cao bản xứ · Nghị luận học thuật & Văn chương",
    milestoneVi: "Đọc hiểu trường văn phức tạp, sắc thái cổ ngữ trang trọng & diễn đạt như người Nhật.",
    vocabEstimate: "2.200+ từ",
    grammarEstimate: "190 mẫu",
    gradientCard:
      "from-[#fff3f2] via-[#fffdf9] to-[#fde2df] border-[#e0a9a2] hover:border-[#c9372c]",
  },
};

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
      "border-[#a8c0a8] bg-gradient-to-r from-[#e6efe5] via-[#fdf9ee] to-[#f4ebd3]",
    ctaClass: "bg-[#2a543d]",
    spineClass: "bg-[#a8c0a8]",
    nodeClass: "bg-[#2a543d]",
    chipClass:
      "border-[#a8c0a8] bg-[#eef5ec] text-[#2a543d] hover:bg-[#dfece0]",
    chapterPillClass: "bg-[#e6efe5] text-[#2a543d]",
    lessonNumberClass: "bg-[#2a543d]",
    card3dClass:
      "border-[#e2dcd0] hover:border-[#1e6b52] hover:shadow-[0_12px_26px_-14px_rgba(30,107,82,0.2)]",
    examQuestions: 50,
  },
  N4: {
    shortLabel: "Sơ cấp N4",
    badgeLabel: "SƠ CẤP 2 · JLPT N4",
    badgeVariant: "warning",
    sticker: "fuji",
    bannerClass:
      "border-[#d1b479] bg-gradient-to-r from-[#f6ebd0] via-[#fdf9ee] to-[#f2e4c2]",
    ctaClass: "bg-[#8c6534]",
    spineClass: "bg-[#d1b479]",
    nodeClass: "bg-[#8c6534]",
    chipClass:
      "border-[#d1b479] bg-[#f8efd7] text-[#6b4f39] hover:bg-[#efe0bb]",
    chapterPillClass: "bg-[#f6ebd0] text-[#7e541c]",
    lessonNumberClass: "bg-[#8c6534]",
    card3dClass:
      "border-[#e2dcd0] hover:border-[#b8872f] hover:shadow-[0_12px_26px_-14px_rgba(184,135,47,0.22)]",
    examQuestions: 50,
  },
  N3: {
    shortLabel: "Trung cấp N3",
    badgeLabel: "TRUNG CẤP · JLPT N3",
    badgeVariant: "primary",
    badgeClass: "bg-[#e5f0ec] text-[#225243] border-[#a8c7bc]",
    sticker: "matcha",
    bannerClass:
      "border-[#a8c7bc] bg-gradient-to-r from-[#eaf4f0] via-[#fdf9ee] to-[#efe3c6]",
    ctaClass: "bg-[#225243]",
    spineClass: "bg-[#a8c7bc]",
    nodeClass: "bg-[#225243]",
    chipClass:
      "border-[#a8c7bc] bg-[#edf6f2] text-[#225243] hover:bg-[#dceee6]",
    chapterPillClass: "bg-[#e5f0ec] text-[#225243]",
    lessonNumberClass: "bg-[#225243]",
    card3dClass:
      "border-[#e2dcd0] hover:border-[#1f5c55] hover:shadow-[0_12px_26px_-14px_rgba(31,92,85,0.2)]",
    examQuestions: 40,
  },
  N2: {
    shortLabel: "Trung cao cấp N2",
    badgeLabel: "TRUNG CAO CẤP · JLPT N2",
    badgeVariant: "primary",
    badgeClass: "bg-[#efe3c6] text-[#2b1d14] border-[#b99b63]",
    sticker: "torii",
    bannerClass:
      "border-[#b99b63] bg-gradient-to-r from-[#f4e8cd] via-[#fdf9ee] to-[#ead9b4]",
    ctaClass: "bg-[#513a23]",
    spineClass: "bg-[#b99b63]",
    nodeClass: "bg-[#513a23]",
    chipClass:
      "border-[#cbb78c] bg-[#f7eed7] text-[#2b1d14] hover:bg-[#ecdcba]",
    chapterPillClass: "bg-[#efe3c6] text-[#2b1d14]",
    lessonNumberClass: "bg-[#513a23]",
    card3dClass:
      "border-[#e2dcd0] hover:border-[#5b3b9c] hover:shadow-[0_12px_26px_-14px_rgba(91,59,156,0.2)]",
    examQuestions: 40,
  },
  N1: {
    shortLabel: "Cao cấp N1",
    badgeLabel: "CAO CẤP · JLPT N1",
    badgeVariant: "warning",
    badgeClass: "bg-[#fae8e3] text-[#b33022] border-[#e2b3aa]",
    sticker: "daruma",
    bannerClass:
      "border-[#e2b3aa] bg-gradient-to-r from-[#fbeee9] via-[#fdf9ee] to-[#f4e4d0]",
    ctaClass: "bg-[#b33022]",
    spineClass: "bg-[#e2b3aa]",
    nodeClass: "bg-[#b33022]",
    chipClass:
      "border-[#e2b3aa] bg-[#fcf2ef] text-[#b33022] hover:bg-[#f6dfd9]",
    chapterPillClass: "bg-[#fae8e3] text-[#b33022]",
    lessonNumberClass: "bg-[#b33022]",
    card3dClass:
      "border-[#e2dcd0] hover:border-[#c9372c] hover:shadow-[0_12px_26px_-14px_rgba(201,55,44,0.2)]",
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

export function CoursesClient({
  initialEnvelope,
}: {
  initialEnvelope: ApiEnvelope<Course[]> | null;
}) {
  const { data: session } = useSession();
  const [viewMode, setViewMode] = useState<"pavilion" | "roadmap">("pavilion");
  const [level, setLevel] = useState<JlptLevel | "ALL">("ALL");
  const [lessonSearch, setLessonSearch] = useState("");
  const [accessFilter, setAccessFilter] = useState<"all" | "free" | "pro">("all");
  const [showIntro, setShowIntro] = useState(false);
  const [kanaTab, setKanaTab] = useState<
    "hiragana" | "katakana" | "dakuten" | "greetings"
  >("hiragana");
  const [collapsedChapters, setCollapsedChapters] = useState<
    Record<string, boolean>
  >({});

  const userSyncedLevel: JlptLevel = session?.user?.jlptLevel ?? "N5";

  const syncFromParams = useCallback((sp: URLSearchParams) => {
    const lvl = sp.get("level") as JlptLevel | null;
    if (lvl && ["N5", "N4", "N3", "N2", "N1"].includes(lvl)) {
      setLevel(lvl);
      setViewMode("roadmap");
    } else if (sp.get("view") === "all") {
      setLevel("ALL");
      setViewMode("roadmap");
    }
  }, []);

  const enterLevelRoadmap = (target: JlptLevel | "ALL") => {
    setLevel(target);
    setViewMode("roadmap");
    setLessonSearch("");
    if (typeof window !== "undefined") {
      const nextUrl = target === "ALL" ? "/courses?view=all" : `/courses?level=${target}`;
      window.history.replaceState(null, "", nextUrl);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const returnToPavilion = () => {
    setViewMode("pavilion");
    setLevel("ALL");
    setLessonSearch("");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/courses");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isDefaultFilter = level === "ALL";

  const { data, isLoading, error } = useQuery({
    queryKey: ["courses", level],
    queryFn: () =>
      apiGet<Course[]>(level === "ALL" ? "/courses" : `/courses?level=${level}`),
    initialData: isDefaultFilter ? initialEnvelope ?? undefined : undefined,
    placeholderData: (prev) =>
      prev ?? (isDefaultFilter ? initialEnvelope ?? undefined : undefined),
  });

  const { data: progressRes } = useQuery({
    queryKey: ["progress-summary", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const courses = useMemo(
    () =>
      data?.data ?? (isDefaultFilter ? initialEnvelope?.data ?? [] : []),
    [data?.data, isDefaultFilter, initialEnvelope?.data],
  );
  const showLoading = isLoading && courses.length === 0;
  const isProUser =
    session?.user?.plan === "PRO" || session?.user?.role === "ADMIN";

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
      <Suspense fallback={null}>
        <SearchParamsSync onSync={syncFromParams} />
      </Suspense>
      {/* Unrolled Bamboo Scholar Roadmap Hero Banner */}
      <ScholarHeroScroll
        sealKanji="道"
        eyebrow="80 BÀI N5 → N1 · 14 CHẶNG"
        badges={
          session?.user ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#e2dcd0] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#171c21]">
              <Flame className="h-3.5 w-3.5 text-[#c9372c]" />
              Chuỗi {streakDays} ngày
            </span>
          ) : undefined
        }
        title="Lộ trình chinh phục tiếng Nhật N5 → N1"
        description="Bám sát từng bước từ Nhập môn bảng chữ cái → Sơ cấp (N5–N4 · Bài 01–50) → Trung & Cao cấp (N3–N1 · Bài 51–80) với 14 chặng ôn tập 復習 và 95 bài kiểm tra."
        actions={
          <>
            {session?.user && (
              <div className="w-full space-y-1 rounded-xl border border-[#e2dcd0] bg-white px-3 py-2 sm:w-auto sm:min-w-[200px]">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[#5c636a]">Tiến độ toàn khóa</span>
                  <span className="font-extrabold text-[#171c21]">
                    {completedCount}/{totalLessonsCount} ({overallPct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full border border-[#e2dcd0] bg-[#f4f1e8]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#23775b] to-[#1e6b52] transition-all duration-500"
                    style={{ width: `${Math.max(4, overallPct)}%` }}
                  />
                </div>
              </div>
            )}
            <Link
              href={
                firstLesson
                  ? `/lessons/${firstLesson.slug}`
                  : `/courses?level=${userSyncedLevel}`
              }
              onClick={(e) => {
                if (viewMode === "pavilion" && !firstLesson) return;
                if (viewMode === "pavilion") {
                  e.preventDefault();
                  enterLevelRoadmap(userSyncedLevel);
                }
              }}
              className="inline-flex items-center gap-2 rounded-md border border-[#15523e] bg-gradient-to-b from-[#23775b] to-[#195a44] px-4 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_6px_-2px_rgba(25,90,68,0.45)] transition-all hover:-translate-y-0.5 sm:text-sm"
            >
              {viewMode === "pavilion"
                ? `Vào lộ trình ${userSyncedLevel} của bạn`
                : "Vào học ngay"}{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/placement-test"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#dcd5c7] bg-white px-4 py-2.5 text-xs font-semibold text-[#171c21] shadow-[0_1px_2px_rgba(23,28,33,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#c9372c] sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-[#c9372c]" />
              Test trình độ 4 Kỹ năng
            </Link>
            <Link
              href="/flashcard"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#dcd5c7] bg-white px-4 py-2.5 text-xs font-semibold text-[#171c21] shadow-[0_1px_2px_rgba(23,28,33,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#1e6b52] sm:text-sm"
            >
              <Headphones className="h-4 w-4 text-[#1e6b52]" />
              Luyện nghe
            </Link>
          </>
        }
        rightPanel={
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {[
              { label: "Bài học N5 → N1", value: "80 bài", sub: "50 N5–N4 + 30 N3–N1" },
              { label: "Chặng & Mốc ôn tập", value: "14 chặng", sub: "復習 A → N" },
              { label: "Từ vựng & Ngữ pháp", value: "8.660+", sub: "480 mẫu bài học · 2.161 Kanji" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[#e2dcd0] bg-white/95 px-3 py-2 shadow-[0_1px_2px_rgba(23,28,33,0.04)]"
              >
                <div className="text-[10px] font-medium text-[#5c636a]">
                  {stat.label}
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="text-sm font-bold text-[#171c21] sm:text-base">
                    {stat.value}
                  </span>
                  <span className="hidden text-[10px] font-medium text-[#8a5216] lg:inline">
                    {stat.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        }
      />

      {!isProUser && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#e5d5b3] border-l-[3px] border-l-[#c9372c] bg-gradient-to-r from-[#fbf6ea] to-white px-4 py-3.5 shadow-[0_1px_2px_rgba(23,28,33,0.04)] sm:px-5">
          <div className="flex items-start gap-2.5 sm:items-center">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c] sm:mt-0">
              <Lock className="h-4 w-4" />
            </span>
            <div className="text-xs leading-relaxed text-[#171c21] sm:text-sm">
              <strong>Miễn phí 3 bài N5 đầu tiên (Bài 01–03).</strong> Các bài
              từ <strong>Bài 04 trở đi</strong> thuộc quyền lợi{" "}
              <span className="font-bold text-[#c9372c]">Haru Pro</span> (chỉ từ
              99.000đ/tháng).
            </div>
          </div>
          <Link
            href="/pricing"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-gradient-to-b from-[#d94136] to-[#be3025] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:brightness-105"
          >
            <Crown className="h-3.5 w-3.5 text-[#f4cf88]" />
            Nâng cấp Haru Pro →
          </Link>
        </div>
      )}

      {/* TẦNG 1: ĐẠI SẢNH CHỌN CẤP ĐỘ N5 -> N1 ĐỈNH CAO */}
      {viewMode === "pavilion" && (
        <section className="space-y-5" data-testid="courses-level-pavilion">
          <div className="flex flex-wrap items-end justify-between gap-3 rounded-xl border border-[#e2dcd0] bg-[#fffcf6]/82 px-4 py-3 shadow-xs">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#e2dcd0] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#1e6b52]">
                <Compass className="h-3.5 w-3.5 text-[#c9372c]" />
                CHỌN CẤP ĐỘ HỌC TẬP (N5 → N1)
              </div>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#171c21] sm:text-2xl">
                Bạn muốn chinh phục cấp độ nào hôm nay?
              </h2>
              <p className="text-xs text-[#5c636a] sm:text-sm">
                Bấm vào từng ngôi đền JLPT để mở trọn lộ trình bài giảng vở 3D, luyện nghe, đọc hiểu và đề thi chuyên biệt của cấp độ đó.
              </p>
            </div>
            <button
              type="button"
              onClick={() => enterLevelRoadmap("ALL")}
              className="rounded-md border border-[#dcd5c7] bg-white px-3.5 py-2 text-xs font-semibold text-[#171c21] shadow-[0_1px_2px_rgba(23,28,33,0.04)] transition hover:border-[#cfa96b] hover:bg-[#faf8f4] cursor-pointer"
            >
              Xem toàn bộ 80 bài (N5 → N1) →
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(["N5", "N4", "N3", "N2", "N1"] as JlptLevel[]).map((lvl) => {
              const style = LEVEL_STYLES[lvl];
              const pMeta = LEVEL_PAVILION_META[lvl];
              const courseMatch = courses.find((c) => c.level === lvl);
              const levelLessons = courseMatch?.lessons ?? [];
              const levelChapters = CHAPTERS.filter((c) => c.level === lvl);
              const isSyncedHere = Boolean(session?.user) && userSyncedLevel === lvl;
              const topStripeCls =
                lvl === "N5"
                  ? "border-t-[#1e6b52]"
                  : lvl === "N4"
                    ? "border-t-[#b8872f]"
                    : lvl === "N3"
                      ? "border-t-[#1f5c55]"
                      : lvl === "N2"
                        ? "border-t-[#5b3b9c]"
                        : "border-t-[#c9372c]";

              return (
                <div key={lvl}>
                  <button
                    type="button"
                    onClick={() => enterLevelRoadmap(lvl)}
                    data-testid={`level-pavilion-${lvl}`}
                    className={cn(
                      "group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg border border-t-[3px] bg-gradient-to-br p-5 text-left shadow-[0_1px_2px_rgba(23,28,33,0.04),0_8px_22px_-12px_rgba(24,58,41,0.09)] transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(24,58,41,0.18)]",
                      topStripeCls,
                      pMeta.gradientCard,
                      isSyncedHere && "ring-1 ring-[#c9372c]/35",
                    )}
                  >
                    {/* Calligraphic JLPT Watermark */}
                    <span
                      aria-hidden="true"
                      className="font-jp pointer-events-none absolute -right-2 -bottom-4 text-[92px] font-bold opacity-[0.05] transition-all duration-300 group-hover:scale-105 group-hover:opacity-[0.09]"
                    >
                      {pMeta.kanjiSeal}
                    </span>

                    <div className="relative z-10 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "flex h-11 w-11 items-center justify-center rounded-md text-lg font-bold text-white",
                              style.ctaClass,
                            )}
                          >
                            {lvl}
                          </span>
                          <div>
                            <div className="font-jp text-[11px] font-semibold text-[#8a5216]">
                              {pMeta.jpRank} · Con dấu「{pMeta.kanjiSeal}」
                            </div>
                            <div className="text-lg font-bold text-[#171c21]">
                              {style.shortLabel}
                            </div>
                          </div>
                        </div>
                        <HaruSticker id={style.sticker} size="sm" />
                      </div>

                      {isSyncedHere && (
                        <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#c9372c] px-2 py-0.5 text-[10.5px] font-semibold text-white">
                          <Sparkles className="h-3 w-3" /> Đang đồng bộ với trình độ của bạn
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="text-xs font-bold text-[#171c21]">
                          {pMeta.tagline}
                        </div>
                        <p className="text-xs leading-relaxed text-[#5c636a]">
                          {pMeta.milestoneVi}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 mt-5 space-y-3 border-t border-black/10 pt-3.5">
                      <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                        <span className="rounded-[4px] border border-[#e2dcd0] bg-white/95 px-2 py-1 text-[#171c21]">
                          {levelLessons.length || (lvl === "N5" || lvl === "N4" ? 25 : 10)} bài · {levelChapters.length} chặng
                        </span>
                        <span className="rounded-[4px] border border-[#b5d8c9] bg-white/95 px-2 py-1 text-[#1e6b52]">
                          {pMeta.vocabEstimate}
                        </span>
                        <span className="rounded-[4px] border border-[#e5d5b3] bg-white/95 px-2 py-1 text-[#8a5216]">
                          {pMeta.grammarEstimate}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[#5c636a]">
                          Đề thi {lvl}: {style.examQuestions} câu chuẩn
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-white transition-transform group-hover:translate-x-0.5",
                            style.ctaClass,
                          )}
                        >
                          Vào học {lvl} <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}

            {/* Card thứ 6 cân đối lưới 3x2: Thư viện Test đầu vào AI 4 Kỹ năng */}
            <Link
              href="/placement-test"
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-dashed border-[#c9372c]/55 bg-[#fdf8f7] p-5 text-left transition-colors hover:border-[#c9372c] hover:bg-[#fdf3f1]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#c9372c] text-white">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <Badge variant="warning">CHƯA BIẾT BẮT ĐẦU TỪ ĐÂU?</Badge>
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#171c21] group-hover:text-[#c9372c]">
                    Test Đầu vào 4 Kỹ năng AI
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5c636a]">
                    Kiểm tra nhanh Nghe · Nói · Đọc · Viết trong 3 phút để AI đánh giá chính xác trình độ và tự động đồng bộ toàn bộ lộ trình khớp với bạn.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#e2dcd0] pt-3.5 text-xs font-semibold text-[#c9372c]">
                <span>Phân tích năng lực N5–N1</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#c9372c] px-3 py-1.5 text-white">
                  Làm bài Test ngay <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* TẦNG 2: KHÔNG GIAN HỌC TẬP CHI TIẾT CỦA CẤP ĐỘ ĐÃ CHỌN */}
      {viewMode === "roadmap" && (
        <>
          {/* Level Bar + Back to Pavilion */}
          <div className="space-y-3 rounded-xl border border-[#e2dcd0] bg-white/95 p-3.5 shadow-2xs sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={returnToPavilion}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#e2dcd0] bg-[#faf8f4] px-3 py-1.5 text-xs font-bold text-[#171c21] transition hover:border-[#c9372c] hover:text-[#c9372c] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Chọn cấp độ khác
                </button>
                <div className="no-scrollbar flex overflow-x-auto rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
                  {LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => enterLevelRoadmap(lvl)}
                      className={cn(
                        "min-h-8.5 rounded-lg px-3 py-1 text-xs font-extrabold whitespace-nowrap transition cursor-pointer",
                        level === lvl
                          ? "bg-white text-[#171c21] shadow-2xs ring-1 ring-[#e2dcd0]"
                          : "text-[#5c636a] hover:text-[#171c21]",
                      )}
                    >
                      {lvl === "ALL" ? "Trọn bộ 80" : lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="inline-flex rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
                  {(
                    [
                      { id: "all", label: "Tất cả" },
                      { id: "free", label: "Miễn phí" },
                      { id: "pro", label: "Haru Pro" },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setAccessFilter(f.id)}
                      className={cn(
                        "min-h-8 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer",
                        accessFilter === f.id
                          ? "bg-white text-[#171c21] shadow-2xs"
                          : "text-[#5c636a] hover:text-[#171c21]",
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c636a]" />
                  <input
                    type="text"
                    value={lessonSearch}
                    onChange={(e) => setLessonSearch(e.target.value)}
                    placeholder="Tìm nhanh bài, ngữ pháp (vd: thể て)..."
                    className="h-10 w-full rounded-xl border border-[#e2dcd0] bg-[#faf8f4] pr-8 pl-9 text-base text-[#171c21] placeholder:text-xs placeholder:text-[#7c838a] focus:border-[#1e6b52] focus:bg-white focus:outline-none sm:text-sm sm:placeholder:text-sm"
                  />
                  {lessonSearch && (
                    <button
                      type="button"
                      onClick={() => setLessonSearch("")}
                      aria-label="Xóa tìm kiếm"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[#5c636a] hover:bg-[#f4f1e8] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Thanh công cụ 4 kỹ năng đồng bộ theo cấp độ đang mở */}
            {level !== "ALL" && (
              <div className="flex flex-wrap items-center gap-2 border-t border-[#f0eee6] pt-2.5">
                <span className="text-[10.5px] font-extrabold tracking-wider text-[#6b4f39] uppercase">
                  Khu thực hành {level}:
                </span>
                <Link
                  href={`/reading?level=${level}`}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#b5d8c9] bg-[#eef7f2] px-2.5 py-1 text-[11px] font-extrabold text-[#1e6b52] hover:bg-[#dff0e7]"
                >
                  <BookText className="h-3 w-3" /> Đọc &amp; Dịch {level}
                </Link>
                <Link
                  href="/flashcard"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#c4d5e8] bg-[#eef4fa] px-2.5 py-1 text-[11px] font-extrabold text-[#1f3a5f] hover:bg-[#e1ebf6]"
                >
                  <Headphones className="h-3 w-3" /> Nghe &amp; FSRS {level}
                </Link>
                <Link
                  href={`/games?level=${level}`}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#f2c4be] bg-[#fff2f0] px-2.5 py-1 text-[11px] font-extrabold text-[#c9372c] hover:bg-[#fde3df]"
                >
                  <Gamepad2 className="h-3 w-3" /> Game 3D {level}
                </Link>
                <Link
                  href="/ai-tutor"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#d1b479] bg-[#faf3e0] px-2.5 py-1 text-[11px] font-extrabold text-[#8c6534] hover:bg-[#f4e8cd]"
                >
                  <Mic className="h-3 w-3" /> Luyện nói Sensei {level}
                </Link>
              </div>
            )}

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
                <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1">
                  {[
                    { id: "hiragana", label: "Hiragana (46 âm)" },
                    { id: "katakana", label: "Katakana (46 âm)" },
                    { id: "dakuten", label: "Biến âm, Âm ghép & Bẫy chữ" },
                    { id: "greetings", label: "Chào hỏi & Câu trên lớp" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setKanaTab(t.id as typeof kanaTab)}
                      className={cn(
                        "min-h-9 shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition cursor-pointer",
                        kanaTab === t.id
                          ? "bg-[#1e6b52] text-white shadow-xs"
                          : "border border-[#e2dcd0] bg-white text-[#5c636a] hover:text-[#171c21]",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {kanaTab === "dakuten" ? (
                  <div className="space-y-4">
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-xl border border-[#e2dcd0] bg-white p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#171c21]">
                            Biến âm Đục &amp; Bán đục (濁音・半濁音)
                          </span>
                          <span className="text-[10.5px] font-semibold text-[#1e6b52]">
                            Bấm chữ để nghe
                          </span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5">
                          {[
                            "が ga", "ざ za", "だ da", "ば ba", "ぱ pa",
                            "ぎ gi", "じ ji", "ぢ ji", "び bi", "ぴ pi",
                            "ぐ gu", "ず zu", "づ zu", "ぶ bu", "ぷ pu",
                            "げ ge", "ぜ ze", "で de", "べ be", "ぺ pe",
                            "ご go", "ぞ zo", "ど do", "ぼ bo", "ぽ po",
                          ].map((cell) => {
                            const [jp, ro] = cell.split(" ");
                            return (
                              <button
                                key={jp}
                                type="button"
                                onClick={() => void speakJapanese(jp)}
                                className="flex min-h-11 flex-col items-center justify-center rounded-lg border border-[#e2dcd0] bg-[#faf8f4] py-1 text-center transition hover:border-[#c9372c] hover:bg-[#fdf2f0] cursor-pointer"
                              >
                                <span className="font-jp text-sm font-bold text-[#171c21]">{jp}</span>
                                <span className="text-[10px] font-medium text-[#5c636a]">{ro}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="rounded-xl border border-[#e2dcd0] bg-white p-3.5 space-y-2.5">
                          <div className="text-xs font-extrabold text-[#171c21]">
                            Quy tắc Trường âm &amp; Âm ngắt hay sai
                          </div>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {[
                              { jp: "おばさん", vi: "Cô / dì (âm ngắn)", hint: "ば = 1 nhịp" },
                              { jp: "おばあさん", vi: "Bà (trường âm あ)", hint: "ばあ = 2 nhịp" },
                              { jp: "きて", vi: "Hãy đến (来る)", hint: "Không có っ" },
                              { jp: "きって", vi: "Tem thư (âm ngắt っ)", hint: "Dừng 1 nhịp trước て" },
                            ].map((rule) => (
                              <button
                                key={rule.jp}
                                type="button"
                                onClick={() => void speakJapanese(rule.jp)}
                                className="flex items-center justify-between gap-2 rounded-lg border border-[#e2dcd0] bg-[#faf8f4] px-2.5 py-2 text-left transition hover:border-[#1e6b52] cursor-pointer"
                              >
                                <div>
                                  <div className="font-jp text-sm font-bold text-[#171c21]">{rule.jp}</div>
                                  <div className="text-[10.5px] font-semibold text-[#1e6b52]">{rule.vi}</div>
                                  <div className="text-[10px] text-[#5c636a]">{rule.hint}</div>
                                </div>
                                <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#c9372c]" />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-xl border border-[#ead4a7] bg-[#fcf6e6]/80 p-3 text-xs text-[#6b481b]">
                          <strong>Mẹo phân biệt cặp chữ giống nhau:</strong>{" "}
                          <code>ぬ</code> (nối đuôi tròn như chữ &ldquo;nu&rdquo;) ≠ <code>め</code>;{" "}
                          <code>シ</code> (shi, nét gạch dựng lên) ≠ <code>ツ</code> (tsu, nét gạch đổ xuống);{" "}
                          <code>ソ</code> ≠ <code>ン</code>.
                        </div>
                      </div>
                    </div>
                  </div>
                ) : kanaTab === "greetings" ? (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {CLASSROOM_GREETINGS.map((item) => (
                      <button
                        key={item.jp}
                        type="button"
                        onClick={() => speakJapanese(item.jp)}
                        className="bamboo-slat flex items-center justify-between rounded-2xl p-3.5 text-left transition hover:-translate-y-0.5 cursor-pointer"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#1a0f08]">
                            {item.jp}
                          </div>
                          <div className="text-xs font-medium text-[#2a543d]">
                            {item.romaji}
                          </div>
                          <div className="text-xs text-[#6b4f39]">{item.vi}</div>
                        </div>
                        <Volume2 className="h-4 w-4 shrink-0 text-[#2a543d]" />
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

      {showLoading && (
        <div className="min-h-[560px] rounded-xl border border-[#e2dcd0] bg-white p-8 text-center text-sm text-[#5c636a]">
          <div>Đang tải lộ trình 80 bài JLPT N5 → N1...</div>
          <ColdStartNotice active={showLoading} />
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
                  const accessFilteredLessons =
                    accessFilter === "all"
                      ? rawChapterLessons
                      : rawChapterLessons.filter((l) => {
                          const isProLesson = l.isPro || l.order > 3;
                          return accessFilter === "pro" ? isProLesson : !isProLesson;
                        });
                  const chapterLessons = normalizedQuery
                    ? accessFilteredLessons.filter((l) => {
                        const haystack =
                          `bài ${l.order} ${String(l.order).padStart(2, "0")} ${l.title} ${l.summary ?? ""} ${ch.subtitle} ${ch.desc}`.toLowerCase();
                        return haystack.includes(normalizedQuery);
                      })
                    : accessFilteredLessons;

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

                      <Card className="overflow-hidden border border-[#e2dcd0] bg-white shadow-[0_8px_24px_-14px_rgba(23,28,33,0.1)] transition hover:border-[#cfa96b]">
                        {/* Chapter Header */}
                        <button
                          type="button"
                          onClick={() => toggleChapter(ch.id)}
                          className="flex w-full items-start justify-between gap-3 border-b border-[#e2dcd0] bg-gradient-to-r from-[#faf8f4] via-[#fcfbf8] to-white px-4 py-3.5 text-left transition hover:from-[#f4f1e8] sm:px-5 sm:py-4 cursor-pointer"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  "inline-flex items-center rounded-md border border-black/10 px-2 py-0.5 text-[10px] font-bold uppercase",
                                  levelMeta.chapterPillClass,
                                )}
                              >
                                {ch.title}
                              </span>
                              <span className="text-[11px] font-semibold text-[#5c636a]">
                                {chapterLessons.length} bài · {totalVocab} từ ·{" "}
                                {totalGrammar} ngữ pháp
                              </span>
                            </div>
                            <h3 className="text-sm font-extrabold text-[#171c21] sm:text-base">
                              {ch.subtitle}
                            </h3>
                            <p className="text-xs leading-relaxed text-[#5c636a]">
                              {ch.desc}
                            </p>
                          </div>
                          <span className="mt-1 shrink-0 rounded-lg border border-[#e2dcd0] bg-white p-1.5 text-[#5c636a]">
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
                              {chapterLessons.map((lesson) => {
                                const isLessonPro =
                                  lesson.isPro || lesson.order > 3;
                                const isLessonLocked =
                                  !isProUser && isLessonPro;
                                return (
                                <Link
                                  key={lesson.id}
                                  href={`/lessons/${lesson.slug}`}
                                  className={cn(
                                    "group relative flex flex-col justify-between overflow-hidden rounded-lg border bg-white p-4 shadow-[0_1px_2px_rgba(23,28,33,0.04),0_6px_16px_-10px_rgba(24,58,41,0.08)] transition-all duration-200 hover:-translate-y-0.5",
                                    levelMeta.card3dClass,
                                  )}
                                >
                                  <div>
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={cn(
                                            "flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold text-white",
                                            isLessonPro
                                              ? levelMeta.lessonNumberClass
                                              : "bg-[#1e6b52]",
                                          )}
                                        >
                                          {String(lesson.order).padStart(2, "0")}
                                        </span>
                                        <div>
                                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#2b1d14]">
                                            <BookOpen className="h-3.5 w-3.5 text-[#2a543d]" />
                                            Bài {String(lesson.order).padStart(2, "0")}
                                          </span>
                                          <div className="text-[10px] font-bold text-[#8c6534]">
                                            Vở bìa cứng 3D
                                          </div>
                                        </div>
                                      </div>

                                      {!isLessonPro ? (
                                        <Badge variant="primary" className="shadow-2xs">
                                          MIỄN PHÍ
                                        </Badge>
                                      ) : isLessonLocked ? (
                                        <Badge
                                          variant="warning"
                                          className="gap-1 shadow-2xs"
                                        >
                                          <Lock className="h-3 w-3" />
                                          PRO
                                        </Badge>
                                      ) : (
                                        <Badge
                                          variant="primary"
                                          className="gap-1 shadow-2xs"
                                        >
                                          <Crown className="h-3 w-3" />
                                          ĐÃ MỞ PRO
                                        </Badge>
                                      )}
                                    </div>

                                    <div className="bamboo-joint-divider mt-3 mb-2.5" />
                                    <h4 className="line-clamp-2 text-[14.5px] leading-snug font-extrabold text-[#1a0f08] transition group-hover:text-[#2a543d]">
                                      {lesson.title}
                                    </h4>
                                    {lesson.summary && (
                                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6b4f39]">
                                        {lesson.summary}
                                      </p>
                                    )}
                                  </div>

                                  <div className="mt-4 space-y-2 border-t border-[#d8c498]/70 pt-2.5 text-[11px] text-[#6b4f39]">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-1.5">
                                        <span className="rounded-lg border border-[#d6c297] bg-[#fdf9ee]/90 px-2 py-0.5 text-[11px] font-extrabold text-[#2b1d14] shadow-2xs">
                                          {lesson._count?.vocabulary ?? 0} từ mới
                                        </span>
                                        <span className="rounded-lg border border-[#a8c0a8] bg-[#e6efe5] px-2 py-0.5 text-[11px] font-extrabold text-[#234832] shadow-2xs">
                                          {lesson._count?.grammar ?? 0} mẫu
                                        </span>
                                      </div>
                                      <span
                                        title={
                                          isLessonLocked
                                            ? "Mở vở bài học (Xem trước & nâng cấp Pro)"
                                            : "Mở vở bài học để lật từng trang"
                                        }
                                        className={cn(
                                          "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-extrabold shadow-2xs transition",
                                          isLessonLocked
                                            ? "border-[#d1b479] bg-[#f6ebd0] text-[#8c6534] group-hover:border-[#b33022] group-hover:bg-[#b33022] group-hover:text-[#fff9eb]"
                                            : "border-[#cbb78c] bg-[#fdf9ee] text-[#2a543d] group-hover:translate-x-0.5 group-hover:border-[#1d3a29] group-hover:bg-[#2a543d] group-hover:text-[#fff9eb]",
                                        )}
                                      >
                                        {isLessonLocked ? (
                                          <>
                                            <Lock className="h-3 w-3" />
                                            <span>Xem trước</span>
                                          </>
                                        ) : (
                                          <>
                                            <span>Mở vở</span>
                                            <ArrowRight className="h-3 w-3" />
                                          </>
                                        )}
                                      </span>
                                    </div>
                                  </div>
                                </Link>
                                );
                              })}
                            </div>

                            {/* Checkpoint Review Banner */}
                            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#cbb78c] bg-gradient-to-r from-[#f7ecd0] to-[#f1e3c0] px-4 py-3 text-xs">
                              <div className="flex items-center gap-2 font-semibold text-[#6b4f39]">
                                <Award className="h-4 w-4 shrink-0 text-[#b33022]" />
                                <span>{ch.fukushu}</span>
                              </div>
                              <Link
                                href={`/jlpt/${course.level}`}
                                className="inline-flex items-center gap-1 rounded-xl border border-[#cbb78c] bg-[#fdf9ee] px-3 py-1.5 font-bold text-[#2a543d] shadow-2xs transition hover:bg-[#e6efe5]"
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
      {/* Closing wrapper for viewMode === 'roadmap' */}
        </>
      )}
    </div>
  );
}
