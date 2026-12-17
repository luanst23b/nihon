"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Clock, Crown, FileCheck2, Gauge, Search, Shuffle } from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { ColdStartNotice } from "@/components/japanese/ColdStartNotice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { JlptLevel, JlptReadinessSummary, TestSummary } from "@/types";
import { cn } from "@/lib/utils";

const LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

const JLPT_BLUEPRINT: Record<
  JlptLevel,
  {
    totalMinutes: string;
    passScore: string;
    sections: { name: string; duration: string; minScore: string }[];
    traps: string[];
  }
> = {
  N5: {
    totalMinutes: "90 phút (3 phần)",
    passScore: "80 / 180 điểm",
    sections: [
      { name: "Chữ Hán & Từ vựng", duration: "20 phút", minScore: "19/60" },
      { name: "Ngữ pháp & Đọc hiểu", duration: "40 phút", minScore: "19/60" },
      { name: "Nghe hiểu (Chōkai)", duration: "30 phút", minScore: "19/60" },
    ],
    traps: [
      "Nhầm は vs が khi trả lời câu hỏi ai/cái gì (Từ để hỏi luôn đi với が).",
      "Quên biến âm số đếm & trợ số từ (ひとつ, ついたち, じゅっさい).",
      "Nhầm trạng thái đang diễn ra và kết quả còn tồn tại với Vています.",
    ],
  },
  N4: {
    totalMinutes: "115 phút (3 phần)",
    passScore: "90 / 180 điểm",
    sections: [
      { name: "Chữ Hán & Từ vựng", duration: "25 phút", minScore: "19/60" },
      { name: "Ngữ pháp & Đọc hiểu", duration: "55 phút", minScore: "19/60" },
      { name: "Nghe hiểu (Chōkai)", duration: "35 phút", minScore: "19/60" },
    ],
    traps: [
      "Ngược chiều Cho – Nhận: あげる · もらう · くれる · ～てあげる／くれる.",
      "Nhầm Tự động từ (が) với Tha động từ (を) khi diễn tả cửa mở/đèn tắt.",
      "Phân biệt Kính ngữ Tôn kính (いらっしゃる) và Khiêm nhường (まいる・いたす).",
    ],
  },
  N3: {
    totalMinutes: "140 phút (3 phần)",
    passScore: "95 / 180 điểm",
    sections: [
      { name: "Từ vựng & Kanji", duration: "30 phút", minScore: "19/60" },
      { name: "Ngữ pháp & Đọc hiểu", duration: "70 phút", minScore: "19/60" },
      { name: "Nghe hiểu (Chōkai)", duration: "40 phút", minScore: "19/60" },
    ],
    traps: [
      "4 dạng suy đoán dễ lẫn: ～そうだ · ～ようだ · ～らしい · ～はずだ.",
      "Khác biệt ý nghĩa giữa うちに (tranh thủ trước khi đổi) và あいだに (trong lúc).",
      "Đọc hiểu trung văn hay bẫy ở phần phủ định ở cuối câu (～とは限らない).",
    ],
  },
  N2: {
    totalMinutes: "155 phút (2 phần lớn)",
    passScore: "90 / 180 điểm",
    sections: [
      { name: "Kiến thức ngôn ngữ & Đọc", duration: "105 phút", minScore: "19/60" },
      { name: "Nghe hiểu (Chōkai)", duration: "50 phút", minScore: "19/60" },
      { name: "Chiến lược tốc độ", duration: "~1.2 phút/câu", minScore: "Không liệt môn" },
    ],
    traps: [
      "Cặp đồng nghĩa dễ mất điểm: わけがない vs わけではない vs わけにはいかない.",
      "Phân biệt văn viết báo chí において · に関して · に伴い · に基づいて.",
      "Bẫy sắc thái chủ quan trong bài so sánh 2 đoạn văn (AB比較読解).",
    ],
  },
  N1: {
    totalMinutes: "170 phút (2 phần lớn)",
    passScore: "100 / 180 điểm",
    sections: [
      { name: "Kiến thức ngôn ngữ & Đọc", duration: "110 phút", minScore: "19/60" },
      { name: "Nghe hiểu (Chōkai)", duration: "60 phút", minScore: "19/60" },
      { name: "Chiến lược tốc độ", duration: "~1.4 phút/câu", minScore: "Không liệt môn" },
    ],
    traps: [
      "Phủ định kép mang nghĩa tất yếu: ～ざるを得ない · ～ずにはおかない · ～ないでもない.",
      "Văn ngôn trang trọng hiếm gặp: ～極まりない · ～いかんによって · ～をもって.",
      "Đọc hiểu lập luận đòi hỏi nắm đúng lập trường tác giả (筆者主張) chứ không dịch từng chữ.",
    ],
  },
};

export default function JlptLevelPage() {
  const params = useParams<{ level: string }>();
  const currentLevel = (params?.level?.toUpperCase() as JlptLevel) || "N5";
  const { data: session } = useSession();
  const [filterMode, setFilterMode] = useState<"all" | "mock" | "lesson">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["tests", currentLevel],
    queryFn: () => apiGet<TestSummary[]>(`/tests?level=${currentLevel}`),
  });

  const { data: readinessRes } = useQuery({
    queryKey: ["jlpt-readiness", currentLevel, session?.accessToken],
    queryFn: () =>
      apiGet<JlptReadinessSummary>(
        `/tests/readiness/${currentLevel}`,
        session?.accessToken,
      ),
  });
  const readiness = readinessRes?.data;

  const tests = useMemo(() => data?.data ?? [], [data?.data]);
  const mockTests = useMemo(
    () =>
      tests
        .filter((t) => !t.lesson)
        .sort((a, b) => b._count.questions - a._count.questions),
    [tests],
  );
  const lessonTests = useMemo(() => {
    const base = tests.filter((t) => Boolean(t.lesson));
    if (!searchTerm.trim()) return base;
    const lower = searchTerm.trim().toLowerCase();
    return base.filter(
      (t) =>
        t.title.toLowerCase().includes(lower) ||
        String(t.lesson?.order ?? "").includes(lower),
    );
  }, [tests, searchTerm]);

  return (
    <div className="space-y-8">
      {/* Bamboo Scholar JLPT Examination Hero */}
      <ScholarHeroScroll
        sealKanji={currentLevel}
        eyebrow="模擬試験 · THI THẬT · TRỘN TỪ VỰNG & NGỮ PHÁP"
        title={`Luyện thi JLPT ${currentLevel} & Kiểm tra sau mỗi bài`}
        description={`Đề tổng hợp Từ vựng & Ngữ pháp trộn lẫn cho từng cấp độ JLPT ${currentLevel} và bài kiểm tra củng cố ngay sau mỗi bài học.`}
        rightPanel={
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="grid w-full grid-cols-3 gap-2">
              {[
                { val: `${tests.length} đề`, label: `Tổng hợp ${currentLevel}` },
                { val: "復習", label: "Ôn từng chặng" },
                { val: "IRT CAT", label: "Đo năng lực đỗ" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bamboo-slat rounded-xl px-2.5 py-2 text-center"
                >
                  <div className="text-sm font-extrabold text-[#1a0f08] sm:text-base">
                    {stat.val}
                  </div>
                  <div className="text-[10.5px] font-semibold text-[#6b4f39]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#e2dcd0] bg-[#f4f1e8] p-1">
              {LEVELS.map((lvl) => (
                <Link
                  key={lvl}
                  href={`/jlpt/${lvl}`}
                  className={cn(
                    "min-h-9 inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-extrabold transition",
                    lvl === currentLevel
                      ? "bg-white text-[#171c21] shadow-2xs ring-1 ring-[#e2dcd0]"
                      : "text-[#5c636a] hover:text-[#171c21]",
                  )}
                >
                  JLPT {lvl}
                </Link>
              ))}
            </div>
          </div>
        }
      />

      {/* Adaptive JLPT Readiness Banner */}
      <Card className="border border-[#e2dcd0] border-l-[3px] border-l-[#c9372c] bg-gradient-to-br from-white via-[#fcfbf7] to-[#faf5e7]">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning">
                JLPT Adaptive &amp; Readiness
              </Badge>
              {readiness?.authenticated && (
                <Badge variant="primary">
                  Sẵn sàng {readiness.readinessScore}% · Ước tính đỗ{" "}
                  {readiness.estimatedPassProbability}%
                </Badge>
              )}
            </div>
            <h2 className="text-base font-extrabold text-[#171c21]">
              Kiểm tra năng lực thích ứng JLPT {currentLevel} (IRT CAT)
            </h2>
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-[#5c636a]">
              {readiness?.adviceVi ||
                `Làm bài thi thích ứng thông minh ${currentLevel}: hệ thống tự tăng hoặc giảm độ khó theo từng câu để đo chính xác khả năng đỗ của bạn.`}
            </p>
            {readiness?.authenticated && (
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold text-[#1e6b52]">
                <span>
                  Bài học: {readiness.breakdown.completedLessons}/
                  {readiness.breakdown.totalLessons} ({readiness.breakdown.lessonsPct}%)
                </span>
                <span>
                  Từ vựng SRS: {readiness.breakdown.masteredVocab}/
                  {readiness.breakdown.totalVocab}
                </span>
                <span>
                  Đề đã làm: {readiness.breakdown.attemptCount} (TB {readiness.breakdown.quizAvg}%)
                </span>
              </div>
            )}
          </div>
          <Link href={`/quiz/adaptive/${currentLevel}`} className="shrink-0">
            <Button variant="vermilion" className="w-full sm:w-auto">
              <Gauge className="h-4 w-4" />
              Thi thích ứng {currentLevel} ngay
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* JLPT Official Exam Blueprint & Traps */}
      {(() => {
        const bp = JLPT_BLUEPRINT[currentLevel] ?? JLPT_BLUEPRINT.N5;
        return (
          <Card className="border border-[#e2dcd0] bg-white">
            <CardContent className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e2dcd0] pb-3">
                <div>
                  <h2 className="text-sm font-extrabold text-[#171c21] sm:text-base">
                    Cấu trúc Đề thi &amp; Bẫy cần tránh — JLPT {currentLevel}
                  </h2>
                  <p className="text-xs text-[#5c636a]">
                    Tổng thời gian: <strong>{bp.totalMinutes}</strong> · Điểm đỗ chuẩn:{" "}
                    <strong className="text-[#c9372c]">{bp.passScore}</strong> (không môn nào dưới 19/60)
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Link
                    href={`/reading?level=${currentLevel}`}
                    className="inline-flex min-h-8 items-center rounded-lg border border-[#e2dcd0] bg-[#faf8f4] px-2.5 py-1 text-[11px] font-bold text-[#1e6b52] hover:border-[#1e6b52]"
                  >
                    Đọc hiểu {currentLevel} →
                  </Link>
                  <Link
                    href={`/reading?tab=translate&level=${currentLevel}`}
                    className="inline-flex min-h-8 items-center rounded-lg border border-[#e2dcd0] bg-[#faf8f4] px-2.5 py-1 text-[11px] font-bold text-[#c9372c] hover:border-[#c9372c]"
                  >
                    Luyện dịch {currentLevel} →
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-12">
                <div className="grid gap-2 sm:grid-cols-3 md:col-span-6">
                  {bp.sections.map((sec) => (
                    <div
                      key={sec.name}
                      className="rounded-lg border border-[#e2dcd0] bg-[#faf8f4] p-3"
                    >
                      <div className="text-[11px] font-bold text-[#1e6b52]">
                        {sec.name}
                      </div>
                      <div className="mt-1 text-base font-extrabold text-[#171c21]">
                        {sec.duration}
                      </div>
                      <div className="text-[10.5px] font-medium text-[#5c636a]">
                        Liệt: {sec.minScore}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-[#f0d0cb] bg-[#fdf6f5] p-3.5 md:col-span-6">
                  <div className="text-xs font-extrabold text-[#c9372c]">
                    3 Bẫy hay mất điểm ở cấp {currentLevel}:
                  </div>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[#4a525a]">
                    {bp.traps.map((t) => (
                      <li key={t} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9372c]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })()}

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2dcd0] pb-3.5">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: `Tất cả (${tests.length})` },
            { id: "mock", label: `Đề tổng hợp & 復習 (${mockTests.length})` },
            {
              id: "lesson",
              label: `Kiểm tra sau mỗi bài (${tests.filter((t) => Boolean(t.lesson)).length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id as typeof filterMode)}
              className={cn(
                "min-h-9 rounded-xl border px-4 py-2 text-xs font-bold transition cursor-pointer",
                filterMode === tab.id
                  ? "border-[#c9372c] bg-[#fdf2f0] text-[#171c21] shadow-2xs"
                  : "border-[#e2dcd0] bg-white text-[#5c636a] hover:border-[#cfa96b] hover:text-[#171c21]",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filterMode !== "mock" && (
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#5c636a]" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm số bài hoặc tên bài..."
              className="h-9 pl-8 text-xs"
            />
          </div>
        )}
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#5c636a]">
            <div>Đang tải danh sách đề kiểm tra...</div>
            <ColdStartNotice active={isLoading} />
          </CardContent>
        </Card>
      ) : (
        <>
          {filterMode !== "lesson" && mockTests.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-[#171c21]">
                  Đề thi tổng hợp 50 câu &amp; Ôn tập 復習 ({currentLevel})
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1e6b52]">
                  <Shuffle className="h-3.5 w-3.5" /> Trộn đều Từ vựng & Ngữ pháp
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {mockTests.map((test) => (
                  <Card
                    key={test.id}
                    className="relative overflow-hidden border border-[#e2dcd0] bg-white transition-colors hover:border-[#c9372c]"
                  >
                    <CardContent className="flex h-full flex-col justify-between space-y-4 p-5">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Badge className="border-[#f0d0cb] bg-[#fdf3f1] text-[#c9372c]">
                              {test._count.questions} CÂU TRỘN LẪN
                            </Badge>
                            <Badge variant="secondary">
                              {test.level}
                            </Badge>
                          </div>
                          {test.isPro ? (
                            <Badge variant="warning" className="gap-1">
                              <Crown className="h-3 w-3" />
                              PRO
                            </Badge>
                          ) : (
                            <Badge variant="primary">
                              Miễn phí
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-base font-extrabold leading-snug text-[#171c21]">
                          {test.title}
                        </h3>
                        {test.description && (
                          <p className="text-[13px] leading-relaxed text-[#5c636a]">
                            {test.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#e2dcd0] pt-3.5">
                        <div className="flex items-center gap-3 text-xs font-bold text-[#5c636a]">
                          <span className="flex items-center gap-1">
                            <FileCheck2 className="h-3.5 w-3.5 text-[#c9372c]" />
                            {test._count.questions} câu
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#b8872f]" />
                            {Math.round(test.timeLimit / 60)} phút
                          </span>
                        </div>
                        <Link href={`/quiz/${test.id}`}>
                          <Button variant="vermilion" size="sm" className="rounded-xl">
                            Làm đề ngay →
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {filterMode !== "mock" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold tracking-tight text-[#171c21]">
                  Bài kiểm tra cuối mỗi bài ({lessonTests.length} bài)
                </h2>
                <span className="rounded-full border border-[#e2dcd0] bg-white px-3 py-1 text-xs font-bold text-[#5c636a]">
                  Mỗi bài gồm 16 câu Từ vựng &amp; Ngữ pháp trộn lẫn
                </span>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {lessonTests.map((test) => (
                  <Card
                    key={test.id}
                    className="relative overflow-hidden rounded-lg border border-[#e2dcd0] bg-white transition-colors hover:border-[#1e6b52]"
                  >
                    <CardContent className="flex h-full flex-col justify-between space-y-3.5 p-4.5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Badge className="rounded-lg border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]">
                            Bài {String(test.lesson?.order ?? 1).padStart(2, "0")}
                          </Badge>
                          {test.isPro ? (
                            <Badge variant="warning" className="rounded-lg">
                              PRO
                            </Badge>
                          ) : (
                            <Badge variant="primary" className="rounded-lg">
                              Miễn phí
                            </Badge>
                          )}
                        </div>
                        <h4 className="line-clamp-2 text-[14.5px] font-extrabold leading-snug text-[#1a0f08]">
                          {test.title}
                        </h4>
                        <p className="text-xs text-[#6b4f39]">
                          復習 · Từ vựng &amp; Ngữ pháp trộn lẫn
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#d8c7a0] pt-3 text-xs">
                        <span className="font-semibold text-[#6b4f39]">
                          {test._count.questions} câu ·{" "}
                          {Math.round(test.timeLimit / 60)} phút
                        </span>
                        <Link href={`/quiz/${test.id}`}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-xl font-bold"
                          >
                            Kiểm tra →
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
