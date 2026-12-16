"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { Suspense, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { z } from "zod";
import {
  BookAuthLayout,
  type BookAuthLayoutHandle,
} from "@/components/auth/BookAuthLayout";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  email: z.string().trim().email("Vui lòng nhập địa chỉ email hợp lệ"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

type LoginForm = z.infer<typeof loginSchema>;

function sanitizeCallbackUrl(raw: string | null): string {
  if (!raw) return "/";
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/";
}

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useSession();
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"));
  const oauthDone = searchParams.get("oauth_done") === "1";
  const oauthNext = sanitizeCallbackUrl(
    searchParams.get("next") || searchParams.get("callbackUrl"),
  );

  const bookRef = useRef<BookAuthLayoutHandle>(null);
  const oauthStartedRef = useRef(false);

  const [error, setError] = useState<string | null>(() => {
    const urlError = searchParams.get("error");
    if (!urlError) return null;
    if (urlError === "OAuthBridgeFailed") {
      return "Không thể đồng bộ đăng nhập Google với máy chủ Haru. Vui lòng thử lại hoặc đăng nhập bằng Email.";
    }
    return "Đăng nhập không thành công, vui lòng thử lại.";
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    router.prefetch(callbackUrl);
    if (oauthNext !== callbackUrl) {
      router.prefetch(oauthNext);
    }
  }, [callbackUrl, oauthNext, router]);

  useEffect(() => {
    if (!oauthDone || status !== "authenticated" || oauthStartedRef.current) {
      return;
    }
    oauthStartedRef.current = true;
    const t = setTimeout(() => {
      setIsRedirecting(true);
      void (async () => {
        await bookRef.current?.playFoldToSidebar(oauthNext);
        router.push(oauthNext);
        router.refresh();
      })();
    }, 90);
    return () => clearTimeout(t);
  }, [oauthDone, oauthNext, router, status]);

  const onSubmit = async (values: LoginForm) => {
    if (isRedirecting) return;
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

    setIsRedirecting(true);
    await bookRef.current?.playFoldToSidebar(callbackUrl);
    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <BookAuthLayout ref={bookRef} mode="login" callbackUrl={callbackUrl}>
      <div className="px-5 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-7">
        <div className="space-y-1">
          <div className="text-[11px] font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
            Tài khoản học viên
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#1a0f08]">
            Đăng nhập Haru Japanese
          </h1>
          <p className="text-sm text-[#6b4f39]">
            Tiếp tục lộ trình học và ôn tập Flashcard của bạn
          </p>
        </div>

        <div className="mt-4 space-y-4">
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

          <form
            onSubmit={(event) => {
              void handleSubmit(onSubmit)(event);
            }}
            className="space-y-3.5"
          >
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
              disabled={isSubmitting || isRedirecting}
            >
              {isRedirecting
                ? "Đang mở thư phòng..."
                : isSubmitting
                  ? "Đang đăng nhập..."
                  : "Đăng nhập ngay →"}
            </Button>
          </form>

          <div className="flex flex-col items-center gap-2 border-t border-[#dfd2b5] pt-4 text-sm text-[#6b4f39]">
            <p>
              Chưa có tài khoản?{" "}
              <Link
                href={
                  callbackUrl !== "/" && callbackUrl !== "/courses"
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
        </div>
      </div>
    </BookAuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <LoginPageContent />
    </Suspense>
  );
}
