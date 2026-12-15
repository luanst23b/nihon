"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import { apiPost } from "@/lib/api-client";
import {
  BookAuthLayout,
  type BookAuthLayoutHandle,
} from "@/components/auth/BookAuthLayout";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { Button } from "@/components/ui/button";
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
  if (!raw) return "/courses";
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/courses";
}

function RegisterPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"));
  const bookRef = useRef<BookAuthLayoutHandle>(null);

  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    router.prefetch(callbackUrl);
  }, [callbackUrl, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { jlptLevel: "N5", acceptedPrivacy: false },
  });

  const onSubmit = async (values: RegisterForm) => {
    if (isRedirecting) return;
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
          callbackUrl !== "/courses"
            ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
            : "/login",
        );
        return;
      }
      setIsRedirecting(true);
      await bookRef.current?.playFoldToSidebar(callbackUrl);
      router.push(callbackUrl);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng ký thất bại");
    }
  };

  return (
    <BookAuthLayout ref={bookRef} mode="register" callbackUrl={callbackUrl}>
      <div className="px-5 pt-4 pb-5 sm:px-7 sm:pt-5 sm:pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CarvedSealStamp kanji="記" tone="vermilion" size="xs" />
            <span className="text-[11px] font-extrabold tracking-widest text-[#b33022] uppercase">
              Ghi danh Thư phòng
            </span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#1a0f08] sm:text-2xl">
            Tạo tài khoản học tiếng Nhật
          </h1>
          <p className="text-xs text-[#6b4f39] sm:text-sm">
            Lưu tiến độ bài học, streak và thẻ Flashcard SRS
          </p>
        </div>

        <div className="mt-3.5 space-y-3">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700 sm:text-sm">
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

          <form
            onSubmit={(event) => {
              void handleSubmit(onSubmit)(event);
            }}
            className="space-y-2.5"
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#39423a]">
                  Họ tên
                </label>
                <Input placeholder="Minh Anh" {...register("name")} />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#39423a]">
                  Email
                </label>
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
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#39423a]">
                  Mật khẩu
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Ít nhất 8 ký tự (gồm chữ cái và số)"
                    className="pr-9"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    className="absolute inset-y-0 right-2 flex items-center text-[#7a827b] hover:text-[#1c241e] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#39423a]">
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
            </div>

            <div className="space-y-1">
              <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-[#cbb78c] bg-[#f8f1dd] p-2.5 text-[11.5px] leading-relaxed text-[#6b4f39]">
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

            <Button
              type="submit"
              className="h-10.5 w-full rounded-xl text-sm font-extrabold"
              disabled={isSubmitting || isRedirecting}
            >
              {isRedirecting
                ? "Đang mở thư phòng..."
                : isSubmitting
                  ? "Đang tạo tài khoản..."
                  : "Đăng ký miễn phí"}
            </Button>
          </form>

          <div className="flex flex-col items-center gap-1.5 border-t border-[#dfd2b5] pt-3 text-xs text-[#6b4f39] sm:text-sm">
            <p>
              Đã có tài khoản?{" "}
              <Link
                href={
                  callbackUrl !== "/courses"
                    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                    : "/login"
                }
                className="font-extrabold text-[#b33022] hover:underline"
              >
                Đăng nhập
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

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <RegisterPageContent />
    </Suspense>
  );
}

