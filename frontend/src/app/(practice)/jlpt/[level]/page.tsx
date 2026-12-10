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

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#cbb78c] bg-[#efe3c6] p-1">
              {LEVELS.map((lvl) => (
                <Link
                  key={lvl}
                  href={`/jlpt/${lvl}`}
                  className={cn(
                    "rounded-lg px-3 py-1 text-xs font-extrabold transition",
                    lvl === currentLevel
                      ? "bamboo-slat-active text-[#1a0f08]"
                      : "text-[#6b4f39] hover:text-[#1a0f08]",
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
      <Card className="border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#fdf9ee] via-[#faf3e1] to-[#f4e8cd]">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning">
                JLPT Adaptive &amp; Readiness
              </Badge>
              {readiness?.authenticated && (
                <Badge variant="warning">
                  Sẵn sàng {readiness.readinessScore}% · Ước tính đỗ{" "}
                  {readiness.estimatedPassProbability}%
                </Badge>
              )}
            </div>
            <h2 className="text-base font-extrabold text-[#1a0f08]">
              Kiểm tra năng lực thích ứng JLPT {currentLevel} (IRT CAT)
            </h2>
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-[#6b4f39]">
              {readiness?.adviceVi ||
                `Làm bài thi thích ứng thông minh ${currentLevel}: hệ thống tự tăng hoặc giảm độ khó theo từng câu để đo chính xác khả năng đỗ của bạn.`}
            </p>
            {readiness?.authenticated && (
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold text-[#7e541c]">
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

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d6c297] pb-3.5">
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
                "rounded-xl px-4 py-2 text-xs font-extrabold transition cursor-pointer",
                filterMode === tab.id
                  ? "bamboo-slat-active text-[#1a0f08] shadow-xs"
                  : "border border-[#cbb78c] bg-[#fdf9ee] text-[#6b4f39] hover:border-[#8c6534] hover:bg-[#f4e8cd]",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filterMode !== "mock" && (
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8c6534]" />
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
          <CardContent className="p-8 text-center text-sm text-[#6b4f39]">
            <div>Đang tải danh sách đề kiểm tra...</div>
            <ColdStartNotice active={isLoading} />
          </CardContent>
        </Card>
      ) : (
        <>
          {filterMode !== "lesson" && mockTests.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-[#1a0f08]">
                  Đề thi tổng hợp 50 câu &amp; Ôn tập 復習 ({currentLevel})
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2a543d]">
                  <Shuffle className="h-3.5 w-3.5" /> Trộn đều Từ vựng & Ngữ pháp
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {mockTests.map((test) => (
                  <Card
                    key={test.id}
                    className="rounded-2xl border-2 border-b-[5px] border-[#cbb78c] border-b-[#8c6534] bg-gradient-to-br from-[#fdf9ee] via-[#faf2dc] to-[#f2e4c2] shadow-[0_14px_26px_-20px_rgba(43,29,20,0.3)] transition-[transform,border-color,box-shadow] duration-200 hover:[transform:perspective(820px)_rotateX(1.6deg)_translateY(-3px)] hover:border-[#b33022] hover:border-b-[#7b1f15] hover:shadow-[0_22px_34px_-18px_rgba(179,48,34,0.28)] motion-reduce:hover:transform-none"
                  >
                    <CardContent className="flex h-full flex-col justify-between space-y-4 p-5">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Badge className="rounded-lg border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]">
                              {test._count.questions} CÂU TRỘN LẪN
                            </Badge>
                            <Badge variant="secondary" className="rounded-lg">
                              {test.level}
                            </Badge>
                          </div>
                          {test.isPro ? (
                            <Badge variant="warning" className="gap-1 rounded-lg">
                              <Crown className="h-3 w-3" />
                              PRO
                            </Badge>
                          ) : (
                            <Badge variant="primary" className="rounded-lg">
                              Miễn phí
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-base font-extrabold leading-snug text-[#1a0f08]">
                          {test.title}
                        </h3>
                        {test.description && (
                          <p className="text-[13px] leading-relaxed text-[#6b4f39]">
                            {test.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between border-t border-[#d8c7a0] pt-3.5">
                        <div className="flex items-center gap-3 text-xs font-bold text-[#6b4f39]">
                          <span className="flex items-center gap-1">
                            <FileCheck2 className="h-3.5 w-3.5 text-[#b33022]" />
                            {test._count.questions} câu
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#8c6534]" />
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
                <h2 className="text-lg font-extrabold tracking-tight text-[#1a0f08]">
                  Bài kiểm tra cuối mỗi bài ({lessonTests.length} bài)
                </h2>
                <span className="bamboo-slat rounded-full px-3 py-1 text-xs font-bold text-[#2b1d14]">
                  Mỗi bài gồm 16 câu Từ vựng &amp; Ngữ pháp trộn lẫn
                </span>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {lessonTests.map((test) => (
                  <Card
                    key={test.id}
                    className="rounded-2xl border-2 border-b-[5px] border-[#cbb78c] border-b-[#9a783d] bg-gradient-to-b from-[#fdf9ee] to-[#f4e8cd] shadow-[0_12px_22px_-18px_rgba(43,29,20,0.28)] transition-[transform,border-color,box-shadow] duration-200 hover:[transform:perspective(820px)_rotateX(1.6deg)_translateY(-3px)] hover:border-[#2a543d] hover:border-b-[#1b3a29] hover:shadow-[0_20px_30px_-16px_rgba(42,84,61,0.3)] motion-reduce:hover:transform-none"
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
