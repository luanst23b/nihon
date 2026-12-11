"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiPost } from "@/lib/api-client";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const registerSchema = z.object({
  name: z.string().min(2, "Tên tối thiểu 2 ký tự").max(80),
  email: z.string().email("Email không hợp lệ"),
  password: z
    .string()
    .min(8, "Mật khẩu tối thiểu 8 ký tự")
    .refine((val) => /[a-zA-Z]/.test(val) && /\d/.test(val), {
      message: "Mật khẩu phải gồm ít nhất 1 chữ cái và 1 chữ số",
    }),
  jlptLevel: z.enum(["N5", "N4", "N3", "N2", "N1"]),
  acceptedPrivacy: z.boolean().refine((v) => v === true, {
    message:
      "Vui lòng đồng ý với Chính sách quyền riêng tư & Điều khoản sử dụng",
  }),
});

type RegisterForm = z.infer<typeof registerSchema>;

function sanitizeCallbackUrl(raw: string | null): string {
  if (!raw) return "/dashboard";
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/dashboard";
}

function RegisterPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"));
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { jlptLevel: "N5", acceptedPrivacy: false },
  });

  const onSubmit = async (values: RegisterForm) => {
    setError(null);
    try {
      await apiPost("/auth/register", values);
      const loginRes = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });
      if (loginRes?.error) {
        router.push(
          callbackUrl !== "/dashboard"
            ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
            : "/login",
        );
        return;
      }
      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng ký thất bại");
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12">
      <Card className="scholar-scroll-bg border-[1.5px] border-[#b99b63] shadow-[0_14px_34px_-14px_rgba(43,29,20,0.28)]">
        <CardHeader className="text-center">
          <div className="mx-auto mb-1 flex items-center justify-center gap-2">
            <CarvedSealStamp kanji="記" tone="vermilion" size="sm" />
            <span className="text-[11px] font-extrabold tracking-widest text-[#b33022] uppercase">
              Ghi danh Thư phòng
            </span>
          </div>
          <CardTitle className="text-center text-2xl font-extrabold text-[#1a0f08]">
            Tạo tài khoản học tiếng Nhật
          </CardTitle>
          <p className="text-center text-sm text-[#6b4f39]">
            Lưu tiến độ bài học, streak và thẻ Flashcard SRS
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <GoogleAuthButton
            callbackUrl={callbackUrl}
            onUnavailable={(msg) => setError(msg)}
          />

          <div className="relative flex items-center py-0.5 text-xs text-[#7a827b]">
            <span className="h-px flex-1 bg-[#e6dfd5]" />
            <span className="px-3 font-medium">Hoặc đăng ký bằng Email</span>
            <span className="h-px flex-1 bg-[#e6dfd5]" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium">Họ tên</label>
              <Input placeholder="Minh Anh" {...register("name")} />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Email</label>
              <Input
                type="email"
                placeholder="email@example.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Mật khẩu</label>
              <Input
                type="password"
                placeholder="Ít nhất 8 ký tự (gồm chữ cái và số)"
                {...register("password")}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Trình độ mục tiêu
              </label>
              <select
                {...register("jlptLevel")}
                className="flex h-10 w-full rounded-xl border-[1.5px] border-[#cbb78c] bg-[#fffdf7] px-3 text-sm font-medium text-[#2b1d14] focus:border-[#2a543d] focus:outline-none"
              >
                <option value="N5">N5 — Nhập môn</option>
                <option value="N4">N4 — Sơ cấp</option>
                <option value="N3">N3 — Trung cấp</option>
                <option value="N2">N2 — Trung cao cấp</option>
                <option value="N1">N1 — Cao cấp</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-[#cbb78c] bg-[#f8f1dd] p-3 text-xs leading-relaxed text-[#6b4f39]">
                <input
                  type="checkbox"
                  {...register("acceptedPrivacy")}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#2a543d] cursor-pointer"
                />
                <span>
                  Tôi đồng ý cho Haru Japanese thu thập và lưu trữ tên, email,
                  tiến độ học tập theo{" "}
                  <Link
                    href="/terms#privacy"
                    target="_blank"
                    className="font-bold text-[#2a543d] underline"
                  >
                    Chính sách quyền riêng tư &amp; Điều khoản sử dụng
                  </Link>{" "}
                  (có thể xóa tài khoản bất kỳ lúc nào).
                </span>
              </label>
              {errors.acceptedPrivacy && (
                <p className="text-xs text-red-600">
                  {errors.acceptedPrivacy.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Đang tạo tài khoản..." : "Đăng ký miễn phí"}
            </Button>
          </form>

          <p className="text-center text-sm text-[#6b645c]">
            Đã có tài khoản?{" "}
            <Link
              href={
                callbackUrl !== "/dashboard"
                  ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                  : "/login"
              }
              className="font-semibold text-[#c83e37] hover:underline"
            >
              Đăng nhập
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-[calc(100vh-10rem)]" />}>
      <RegisterPageContent />
    </Suspense>
  );
}

