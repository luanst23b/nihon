"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiDelete, apiGet, apiPatch } from "@/lib/api-client";
import { saveLocalAiMemory } from "@/lib/ai-memory";
import { ScholarHeroScroll } from "@/components/japanese/BambooMotifs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { JlptLevel } from "@/types";

interface FullUserProfile {
  name?: string | null;
  age?: number | null;
  location?: string | null;
  hometown?: string | null;
  aiMemoryNote?: string | null;
  jlptLevel?: JlptLevel;
}

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");
  const [hometown, setHometown] = useState("");
  const [aiMemoryNote, setAiMemoryNote] = useState("");
  const [jlptLevel, setJlptLevel] = useState<JlptLevel>(
    session?.user?.jlptLevel || "N5",
  );
  const [saved, setSaved] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const deleteMutation = useMutation({
    mutationFn: () => apiDelete("/users/me", session?.accessToken),
    onSuccess: async () => {
      saveLocalAiMemory({});
      await signOut({ callbackUrl: "/" });
    },
    onError: (err) => {
      setDeleteError(
        err instanceof Error ? err.message : "Không thể xóa tài khoản lúc này",
      );
    },
  });

  useEffect(() => {
    if (!session?.accessToken) return;
    let cancelled = false;
    void apiGet<FullUserProfile>("/users/me", session.accessToken)
      .then((res) => {
        if (cancelled || !res?.data) return;
        const u = res.data;
        if (u.name) setName(u.name);
        if (typeof u.age === "number") setAge(String(u.age));
        if (u.location) setLocation(u.location);
        if (u.hometown) setHometown(u.hometown);
        if (u.aiMemoryNote) setAiMemoryNote(u.aiMemoryNote);
        if (u.jlptLevel) setJlptLevel(u.jlptLevel);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [session?.accessToken]);

  const mutation = useMutation({
    mutationFn: () => {
      const parsedAge = age.trim() ? Number(age.trim()) : null;
      return apiPatch(
        "/users/me",
        {
          name: name.trim() || undefined,
          age:
            parsedAge && parsedAge >= 5 && parsedAge <= 120
              ? Math.round(parsedAge)
              : null,
          location: location.trim() || null,
          hometown: hometown.trim() || null,
          aiMemoryNote: aiMemoryNote.trim() || null,
          jlptLevel,
        },
        session?.accessToken,
      );
    },
    onSuccess: async () => {
      const parsedAge = age.trim() ? Number(age.trim()) : undefined;
      saveLocalAiMemory({
        ...(name.trim() ? { name: name.trim() } : {}),
        ...(parsedAge && parsedAge >= 5 && parsedAge <= 120
          ? { age: Math.round(parsedAge) }
          : {}),
        ...(location.trim() ? { location: location.trim() } : {}),
        ...(hometown.trim() ? { hometown: hometown.trim() } : {}),
        ...(aiMemoryNote.trim() ? { note: aiMemoryNote.trim() } : {}),
      });
      setSaved(true);
      await update();
    },
  });

  const isPro = session?.user?.plan === "PRO" || session?.user?.role === "ADMIN";
  const proExpiresLabel = session?.user?.proExpiresAt
    ? new Date(session.user.proExpiresAt).toLocaleDateString("vi-VN")
    : null;

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 py-8 sm:px-6">
      <ScholarHeroScroll
        sealKanji="設"
        eyebrow="HỒ SƠ CÁ NHÂN & BỘ NHỚ AI"
        title="Cài đặt tài khoản"
        description="Haru AI sẽ ghi nhớ các thông tin này để cá nhân hóa ví dụ tiếng Nhật và trò chuyện tự nhiên hơn với bạn."
      />
      <Card className="border-[#cbb78c] bg-[#fdf9ee]">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
          <div>
            <div className="text-[11px] font-bold tracking-wider text-[#8c6534] uppercase">
              Gói học tập hiện tại
            </div>
            <div className="mt-0.5 text-base font-extrabold text-[#1a0f08]">
              {isPro ? "Haru Pro (Đang hoạt động)" : "Haru Free (Cơ bản)"}
            </div>
            <p className="text-xs text-[#6b4f39]">
              {isPro
                ? proExpiresLabel
                  ? `Hiệu lực đến hết ngày ${proExpiresLabel} · Gia hạn linh hoạt theo gói 1 Tháng / 1 Năm.`
                  : "Đang mở trọn bộ lộ trình N5 → N1."
                : "Đang mở miễn phí 3 bài N5 đầu tiên (Bài 01–03). Nâng cấp Pro 1 Tháng hoặc 1 Năm để mở khóa trọn 80 bài."}
            </p>
          </div>
          <Link href="/pricing">
            <Button variant={isPro ? "outline" : "vermilion"} size="sm">
              {isPro ? "Gia hạn Haru Pro →" : "Nâng cấp Haru Pro →"}
            </Button>
          </Link>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Thông tin học viên &amp; Mục tiêu JLPT</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {saved && (
            <div className="rounded-xl border border-[#a8c0a8] bg-[#e6efe5] p-3 text-xs font-semibold text-[#2a543d]">
              Đã lưu thay đổi hồ sơ &amp; đồng bộ với bộ nhớ Haru AI!
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium">Email</label>
            <Input value={session?.user?.email || ""} disabled />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Tên hiển thị / AI gọi tên
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ví dụ: Luân"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Tuổi</label>
              <Input
                type="number"
                min={5}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Ví dụ: 22"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Nơi ở hiện tại
              </label>
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ví dụ: Tokyo / Hà Nội / TP.HCM"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Quê quán</label>
              <Input
                value={hometown}
                onChange={(e) => setHometown(e.target.value)}
                placeholder="Ví dụ: Nghệ An / Nam Định"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Ghi chú riêng cho Haru AI (sở thích, nghề nghiệp, mục tiêu)
            </label>
            <Input
              value={aiMemoryNote}
              onChange={(e) => setAiMemoryNote(e.target.value)}
              placeholder="Ví dụ: Kỹ sư IT, thích anime, chuẩn bị thi JLPT N4"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Cấp độ JLPT mục tiêu
            </label>
            <select
              value={jlptLevel}
              onChange={(e) => setJlptLevel(e.target.value as JlptLevel)}
              className="flex h-10 w-full rounded-xl border border-[#e2ddd0] bg-white px-3 text-sm"
            >
              {(["N5", "N4", "N3", "N2", "N1"] as const).map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <Button
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Đang lưu..." : "Lưu thay đổi"}
          </Button>
        </CardContent>
      </Card>

      <Card className="mt-6 border-red-200 bg-red-50/40">
        <CardHeader>
          <CardTitle className="text-base text-red-700">
            Lưu trữ &amp; Xóa tài khoản vĩnh viễn
          </CardTitle>
          <p className="text-xs leading-relaxed text-[#586059]">
            Theo chính sách quyền riêng tư, bạn có toàn quyền xóa tài khoản cùng
            toàn bộ tiến độ bài học, thẻ SRS, kết quả thi và bộ nhớ Haru AI
            khỏi hệ thống. Hành động này không thể hoàn tác. Chi tiết xem tại{" "}
            <Link
              href="/terms#account-deletion"
              className="font-semibold text-[#26563e] underline"
            >
              Chính sách xóa tài khoản
            </Link>
            .
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          {deleteError && (
            <div className="rounded-lg border border-red-200 bg-white p-2.5 text-xs text-red-600">
              {deleteError}
            </div>
          )}
          <div>
            <label className="mb-1 block text-xs font-medium text-[#454d46]">
              Nhập <strong>XOA TAI KHOAN</strong> để xác nhận xóa
            </label>
            <Input
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="XOA TAI KHOAN"
              className="bg-white"
            />
          </div>
          <Button
            variant="destructive"
            disabled={
              deleteConfirmText.trim() !== "XOA TAI KHOAN" ||
              deleteMutation.isPending
            }
            onClick={() => deleteMutation.mutate()}
          >
            {deleteMutation.isPending
              ? "Đang xóa toàn bộ dữ liệu..."
              : "Xóa tài khoản vĩnh viễn"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

