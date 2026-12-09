"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api-client";
import { HaruSticker } from "@/components/japanese/HaruStickers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProgressSummary } from "@/types";

export default function ProgressPage() {
  const { data: session } = useSession();

  const { data, isLoading } = useQuery({
    queryKey: ["progress-summary", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const summary = data?.data;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1c1917]">
            Tiến độ chi tiết
          </h1>
          <p className="text-sm text-[#6b645c]">
            Mục tiêu hiện tại: JLPT {summary?.jlptLevel || "N5"}
          </p>
        </div>
        <Link href="/settings">
          <Button variant="outline" size="sm">
            Cài đặt hồ sơ
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#6b645c]">
            Đang tải dữ liệu...
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tổng quan hoàn thành</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#fbfaf7] p-4">
                <div className="text-xs text-[#666e67]">Bài học đã xong</div>
                <div className="mt-1 text-xl font-bold">
                  {summary?.completedLessons ?? 0} /{" "}
                  {summary?.totalLessons ?? 80}
                </div>
              </div>
              <div className="rounded-xl bg-[#fbfaf7] p-4">
                <div className="text-xs text-[#666e67]">Từ vựng đang ôn SRS</div>
                <div className="mt-1 text-xl font-bold">
                  {summary?.learnedVocab ?? 0} đã thuộc ·{" "}
                  {summary?.dueVocab ?? 0} đến hạn
                </div>
              </div>
              <div className="rounded-xl bg-[#fbfaf7] p-4">
                <div className="text-xs text-[#666e67]">
                  Danh hiệu & Phần thưởng
                </div>
                <div className="mt-1 text-lg font-bold text-[#2b5d44]">
                  {summary?.rewards?.rankTitle || "Tân binh Sakura"} ·{" "}
                  {summary?.rewards?.xp ?? 0} XP ({summary?.rewards?.sakuraCoins ?? 0} 🌸)
                </div>
              </div>
            </div>

            {summary?.rewards && (
              <div className="rounded-2xl border border-[#d6e2d3] bg-[#e9f0e7]/40 p-4">
                <div className="mb-3 text-xs font-bold text-[#2b5d44] uppercase">
                  Sticker Thành tựu đã mở ({summary.rewards.unlockedCount}/
                  {summary.rewards.totalBadges})
                </div>
                <div className="flex flex-wrap gap-3">
                  {summary.rewards.badges.map((b) => (
                    <HaruSticker
                      key={b.id}
                      id={b.stickerId}
                      size="sm"
                      locked={!b.unlocked}
                      withLabel
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <div className="text-sm font-semibold">Lịch sử bài thi</div>
              {!summary?.recentAttempts?.length ? (
                <p className="text-sm text-[#6b645c]">
                  Chưa có lượt làm bài nào.
                </p>
              ) : (
                summary.recentAttempts.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between rounded-xl border border-[#e6dfd5] px-4 py-3 text-sm"
                  >
                    <div>
                      <span className="font-semibold">{att.test.title}</span>
                      <span className="ml-2 text-xs text-[#6b645c]">
                        ({att.correctCount}/{att.totalQuestions})
                      </span>
                    </div>
                    <Badge variant="secondary">{att.score}%</Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

