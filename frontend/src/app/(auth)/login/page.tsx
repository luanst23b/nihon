"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { z } from "zod";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  email: z.string().trim().email("Vui lòng nhập địa chỉ email hợp lệ"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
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

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl items-center px-4 py-10 sm:px-6">
      <div className="grid w-full items-stretch overflow-hidden rounded-3xl border border-[#e4dfd1] bg-[#ffffff]/95 shadow-[0_24px_60px_-28px_rgba(24,58,41,0.22)] lg:grid-cols-12">
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#183a29] via-[#214c37] to-[#2c6248] p-7 text-white sm:p-9 lg:col-span-5">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#b58939]/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#4a966e]/20 blur-2xl" />

          <div className="relative space-y-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-[#f4efe2] backdrop-blur-sm">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#b58939] text-[10px] font-bold text-white">
                春
              </span>
              Washi &amp; Matcha Studio
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c398]">
                おかえりなさい · Chào mừng trở lại
              </p>
              <h1 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                Giữ nhịp học tiếng Nhật mỗi ngày cùng Haru
              </h1>
              <p className="text-sm leading-relaxed text-[#dce6df]">
                Đồng bộ ngay lộ trình 80 bài JLPT N5 → N1, thẻ ghi nhớ SRS và lịch sử
                luyện đề trên mọi thiết bị.
              </p>
            </div>
          </div>

          <div className="relative mt-8 space-y-3 border-t border-white/15 pt-6 text-xs text-[#e7efe9]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/15 text-[11px] font-bold text-[#f3d89b]">
                ✓
              </span>
              <span>Lưu tiến độ học bài và tỷ lệ nhớ từ vựng tự động</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/15 text-[11px] font-bold text-[#f3d89b]">
                ✓
              </span>
              <span>Ôn tập Flashcard thông minh đúng thời điểm sắp quên</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/15 text-[11px] font-bold text-[#f3d89b]">
                ✓
              </span>
              <span>Kho đề JLPT N5–N1 trộn lẫn từ vựng &amp; ngữ pháp</span>
            </div>
          </div>
        </div>

        <Card className="rounded-none border-0 bg-transparent shadow-none lg:col-span-7">
          <CardHeader className="px-6 pt-8 pb-2 sm:px-9">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b58939]">
              Tài khoản học viên
            </div>
            <CardTitle className="mt-1 text-2xl font-bold tracking-tight text-[#1a231c]">
              Đăng nhập Haru Japanese
            </CardTitle>
            <p className="text-sm text-[#626b63]">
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
            callbackUrl="/dashboard"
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
              className="h-11 w-full rounded-xl bg-[#26563e] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1d4430]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập ngay →"}
            </Button>
          </form>

          <div className="flex flex-col items-center gap-2 border-t border-[#ece7da] pt-4 text-sm text-[#626b63]">
            <p>
              Chưa có tài khoản?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#26563e] underline-offset-4 hover:underline"
              >
                Đăng ký miễn phí
              </Link>
            </p>
            <Link
              href="/"
              className="text-xs text-[#626b63] transition-colors hover:text-[#1a231c]"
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
