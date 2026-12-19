"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Crown, Shield, ShieldCheck, UserCheck } from "lucide-react";
import { apiGet, apiPatch } from "@/lib/api-client";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PlanTier, Role, UserProfile } from "@/types";

const ACCESS_MATRIX = [
  {
    tier: "Khách (Chưa đăng nhập)",
    badge: "GUEST",
    variant: "default" as const,
    permissions: [
      "Học đầy đủ Bài 01–03 (Từ vựng, Ngữ pháp, Bài tập, Đề kiểm tra)",
      "Luyện nghe từ vựng Bài 01–03, tra từ điển & xem trước Bài 04–80",
      "Chưa lưu tiến độ, FSRS SRS và bảng điểm cá nhân",
    ],
  },
  {
    tier: "Học viên Miễn phí",
    badge: "STUDENT · FREE",
    variant: "primary" as const,
    permissions: [
      "Mọi quyền của Khách + lưu tiến độ bài học & streak",
      "Ôn Flashcard SRS (FSRS) với bộ từ vựng Bài 01–03",
      "Làm Đề tổng hợp JLPT N5 (50 câu) & Giữa kỳ 復習 Bài 01–13",
    ],
  },
  {
    tier: "Thành viên Haru Pro",
    badge: "STUDENT · PRO",
    variant: "warning" as const,
    permissions: [
      `Mở khóa trọn bộ ${HARU_STATS.lessons} bài Haru JLPT N5 → N1 (Bài 01–${HARU_STATS.lessons})`,
      `Nạp toàn bộ ${HARU_STATS.vocabularyFormatted} từ vựng vào SRS & Nghe hội thoại cả ${HARU_STATS.lessons} bài`,
      `Mở toàn bộ ${HARU_STATS.exercisesFormatted} bài tập chi tiết, ${HARU_STATS.kanjiFormatted} KanjiVG & ${HARU_STATS.tests} bộ đề thi JLPT`,
    ],
  },
  {
    tier: "Quản trị viên hệ thống",
    badge: "ADMIN",
    variant: "secondary" as const,
    permissions: [
      "Tự động có toàn bộ quyền học tập của Haru Pro",
      "Truy cập Admin Console: Quản lý Bài học, Từ vựng & Duyệt đơn Pro",
      "Phân quyền Role (STUDENT / ADMIN) & Cấp/Thu hồi gói Pro",
    ],
  },
];

export default function AdminUsersPage() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-users", session?.accessToken],
    queryFn: () => apiGet<UserProfile[]>("/admin/users", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const roleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: Role }) =>
      apiPatch(`/admin/users/${id}/role`, { role }, session?.accessToken),
    onSuccess: () => {
      setStatusMsg("Đã cập nhật vai trò tài khoản.");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const planMutation = useMutation({
    mutationFn: ({
      id,
      plan,
      durationDays,
    }: {
      id: string;
      plan: PlanTier;
      durationDays?: number;
    }) =>
      apiPatch(
        `/admin/users/${id}/plan`,
        { plan, durationDays },
        session?.accessToken,
      ),
    onSuccess: () => {
      setStatusMsg("Đã cập nhật gói cước (Free / Pro).");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const users = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1c241e]">
            Phân cấp & Phân quyền người dùng
          </h1>
          <p className="text-sm text-[#666e67]">
            Quản lý vai trò hệ thống (ADMIN / STUDENT) và cấp quyền truy cập gói
            Haru Pro (30 ngày / 1 năm / Free).
          </p>
        </div>
        <Badge variant="primary" className="gap-1">
          <ShieldCheck className="h-3.5 w-3.5" />
          Tổng: {users.length} tài khoản
        </Badge>
      </div>

      {/* Ma trận phân quyền 4 cấp */}
      <div className="grid gap-3 md:grid-cols-2">
        {ACCESS_MATRIX.map((item) => (
          <Card key={item.badge}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm">{item.tier}</CardTitle>
                <Badge variant={item.variant}>{item.badge}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-1 text-xs text-[#526053]">
              {item.permissions.map((perm) => (
                <div key={perm}>• {perm}</div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-[#cfe0cb] bg-[#e9f0e7] px-4 py-2.5 text-xs font-semibold text-[#2b5d44]">
          {statusMsg}
        </div>
      )}

      <Card>
        <CardContent className="overflow-x-auto p-5">
          {isLoading ? (
            <p className="text-sm text-[#666e67]">Đang tải danh sách tài khoản...</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e6e4db] text-[10px] font-bold tracking-wider text-[#7a827b] uppercase">
                  <th className="py-2 pr-3">Tài khoản</th>
                  <th className="py-2 pr-3">Mục tiêu</th>
                  <th className="py-2 pr-3">Vai trò</th>
                  <th className="py-2 pr-3">Gói cước & Hạn</th>
                  <th className="py-2 text-right">Phân quyền nhanh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#efede6]">
                {users.map((u) => {
                  const isSelf = u.id === session?.user?.id;
                  const isPro = u.plan === "PRO" || u.role === "ADMIN";
                  return (
                    <tr key={u.id} className="hover:bg-[#fbfaf7]">
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-[#1c241e]">
                          {u.name || "—"} {isSelf && "(Bạn)"}
                        </div>
                        <div className="text-xs text-[#666e67]">{u.email}</div>
                      </td>
                      <td className="py-3 pr-3">
                        <Badge variant="secondary">{u.jlptLevel}</Badge>
                      </td>
                      <td className="py-3 pr-3">
                        <Badge
                          variant={u.role === "ADMIN" ? "secondary" : "default"}
                          className="gap-1"
                        >
                          {u.role === "ADMIN" ? (
                            <Shield className="h-3 w-3" />
                          ) : (
                            <UserCheck className="h-3 w-3" />
                          )}
                          {u.role}
                        </Badge>
                      </td>
                      <td className="py-3 pr-3">
                        <div className="flex flex-col gap-0.5">
                          <Badge
                            variant={isPro ? "warning" : "default"}
                            className="w-fit gap-1"
                          >
                            {isPro && <Crown className="h-3 w-3" />}
                            {u.role === "ADMIN" ? "PRO (Admin)" : u.plan}
                          </Badge>
                          {u.plan === "PRO" && u.proExpiresAt && (
                            <span className="text-[11px] text-[#7a827b]">
                              Hết hạn:{" "}
                              {new Date(u.proExpiresAt).toLocaleDateString(
                                "vi-VN",
                              )}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {u.role !== "ADMIN" &&
                            (u.plan === "PRO" ? (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={planMutation.isPending}
                                onClick={() =>
                                  planMutation.mutate({
                                    id: u.id,
                                    plan: "FREE",
                                  })
                                }
                              >
                                Hạ về Free
                              </Button>
                            ) : (
                              <>
                                <Button
                                  size="sm"
                                  disabled={planMutation.isPending}
                                  onClick={() =>
                                    planMutation.mutate({
                                      id: u.id,
                                      plan: "PRO",
                                      durationDays: 30,
                                    })
                                  }
                                >
                                  Cấp Pro 30 ngày
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={planMutation.isPending}
                                  onClick={() =>
                                    planMutation.mutate({
                                      id: u.id,
                                      plan: "PRO",
                                      durationDays: 365,
                                    })
                                  }
                                >
                                  Pro 1 năm
                                </Button>
                              </>
                            ))}

                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isSelf || roleMutation.isPending}
                            onClick={() =>
                              roleMutation.mutate({
                                id: u.id,
                                role: u.role === "ADMIN" ? "STUDENT" : "ADMIN",
                              })
                            }
                          >
                            {u.role === "ADMIN" ? "Đổi → STUDENT" : "Đổi → ADMIN"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
