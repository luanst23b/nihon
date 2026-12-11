"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { z } from "zod";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  email: z.string().trim().email("Vui lòng nhập địa chỉ email hợp lệ"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

type LoginForm = z.infer<typeof loginSchema>;

function sanitizeCallbackUrl(raw: string | null): string {
  if (!raw) return "/dashboard";
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/dashboard";
}

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"));
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginForm) => {
    setError(null);
    const res = await signIn("credentials", {
      email: values.email.toLowerCase(),
      password: values.password,
      redirect: false,
    });

    if (res?.error) {
      setError(res.error);
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl items-center px-4 py-10 sm:px-6">
      <div className="grid w-full items-stretch overflow-hidden rounded-3xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-[0_18px_48px_-20px_rgba(43,29,20,0.28)] lg:grid-cols-12">
        <div className="bamboo-column-mat relative flex flex-col justify-between overflow-hidden border-b-[1.5px] border-[#a88548] p-6 text-[#1a0f08] sm:p-8 lg:col-span-5 lg:border-r-[1.5px] lg:border-b-0">
          <div className="scholar-scroll-bg relative rounded-2xl p-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <CarvedSealStamp kanji="春" tone="vermilion" size="sm" />
              <span className="text-xs font-extrabold tracking-widest text-[#b33022] uppercase">
                Thư phòng Trúc Giản Haru
              </span>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-extrabold tracking-[0.16em] text-[#8c6534] uppercase">
                おかえりなさい · Chào mừng trở lại
              </p>
              <h1 className="text-2xl leading-snug font-extrabold tracking-tight text-[#1a0f08] sm:text-3xl">
                Giữ nhịp học tiếng Nhật mỗi ngày cùng Haru
              </h1>
              <p className="text-sm leading-relaxed text-[#6b4f39]">
                Đồng bộ ngay lộ trình 80 bài JLPT N5 → N1, thẻ ghi nhớ SRS và lịch sử
                luyện đề trên mọi thiết bị.
              </p>
            </div>
          </div>

          <div className="relative mt-6 space-y-2.5 pt-2 text-xs font-bold text-[#2b1d14]">
            {[
              "Lưu tiến độ học bài và tỷ lệ nhớ từ vựng tự động",
              "Ôn tập Flashcard thông minh đúng thời điểm sắp quên",
              "Kho đề JLPT N5–N1 trộn lẫn từ vựng & ngữ pháp",
            ].map((item) => (
              <div
                key={item}
                className="bamboo-slat flex items-center gap-2.5 rounded-xl px-3 py-2"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#2a543d] text-[11px] font-bold text-[#fff9eb]">
                  ✓
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <Card className="rounded-none border-0 bg-transparent shadow-none lg:col-span-7">
          <CardHeader className="px-6 pt-8 pb-2 sm:px-9">
            <div className="text-xs font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
              Tài khoản học viên
            </div>
            <CardTitle className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a0f08]">
              Đăng nhập Haru Japanese
            </CardTitle>
            <p className="text-sm text-[#6b4f39]">
              Tiếp tục lộ trình học và ôn tập Flashcard của bạn
            </p>
          </CardHeader>
          <CardContent className="space-y-5 px-6 pb-8 pt-4 sm:px-9">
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
            <span className="px-3 font-medium">Hoặc đăng nhập bằng Email</span>
            <span className="h-px flex-1 bg-[#e6dfd5]" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[#39423a]"
              >
                <Mail className="h-3.5 w-3.5 text-[#2b5d44]" />
                Email
              </label>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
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
              <label
                htmlFor="login-password"
                className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[#39423a]"
              >
                <Lock className="h-3.5 w-3.5 text-[#2b5d44]" />
                Mật khẩu
              </label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="pr-10"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute inset-y-0 right-2.5 flex items-center text-[#7a827b] hover:text-[#1c241e] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="h-11 w-full rounded-xl text-sm font-extrabold"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập ngay →"}
            </Button>
          </form>

          <div className="flex flex-col items-center gap-2 border-t border-[#dfd2b5] pt-4 text-sm text-[#6b4f39]">
            <p>
              Chưa có tài khoản?{" "}
              <Link
                href={
                  callbackUrl !== "/dashboard"
                    ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
                    : "/register"
                }
                className="font-extrabold text-[#b33022] underline-offset-4 hover:underline"
              >
                Đăng ký miễn phí
              </Link>
            </p>
            <Link
              href="/"
              className="text-xs text-[#6b4f39] transition-colors hover:text-[#1a0f08]"
            >
              ← Quay về trang chủ Haru
            </Link>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[calc(100vh-10rem)]" />}>
      <LoginPageContent />
    </Suspense>
  );
}
