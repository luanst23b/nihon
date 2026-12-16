"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Bell,
  BookOpen,
  ChevronRight,
  Film,
  Flame,
  Gamepad2,
  Headphones,
  LogOut,
  Menu,
  Mic,
  Search,
  Shield,
  Sparkles,
  Target,
  WifiOff,
  X,
} from "lucide-react";
import { apiGet, apiPost } from "@/lib/api-client";
import { getQueuedSrsReviews } from "@/lib/offline-sync";
import { useAuthBookTransition } from "@/components/auth/AuthBookTransitionContext";
import {
  BambooSidebarContent,
  isBambooNavItemActive,
  UPPER_BAMBOO_ITEMS,
} from "@/components/bamboo-sidebar";
import {
  ScholarChibiAvatar,
  ScholarStudyInkWashBackdrop,
} from "@/components/japanese/BambooMotifs";
import type { ProgressSummary } from "@/types";
import { cn } from "@/lib/utils";

const DynamicHaruAiChatbox = dynamic(
  () =>
    import("@/components/japanese/HaruAiChatbox").then(
      (m) => m.HaruAiChatbox,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="fixed right-3.5 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex items-center gap-2 rounded-2xl border-[1.5px] border-[#a88548] bg-[#fdf9ee] px-3.5 py-2.5 text-xs font-bold text-[#2b1d14] shadow-xl lg:right-5 lg:bottom-5">
        <Sparkles className="h-4 w-4 animate-pulse text-[#b33022]" />
        Đang mở Haru AI Sensei...
      </div>
    ),
  },
);

const DynamicDeskSakuraEmbers3D = dynamic(
  () =>
    import("@/components/japanese/ScholarShaders3D").then(
      (m) => m.DeskSakuraEmbers3D,
    ),
  { ssr: false, loading: () => null },
);

const DynamicScholarDeskShader = dynamic(
  () =>
    import("@/components/japanese/ScholarShaders3D").then(
      (m) => m.ScholarInkWindShader,
    ),
  { ssr: false, loading: () => null },
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const { justEnteredFromBook, startLogoutToBook } = useAuthBookTransition();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [accountMenu, setAccountMenu] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isOffline, setIsOffline] = useState(false);
  const [queuedCount, setQueuedCount] = useState(0);
  const [chatMounted, setChatMounted] = useState(false);
  const [scrollModeLessonPath, setScrollModeLessonPath] = useState<
    string | null
  >(null);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | undefined>(
    undefined,
  );
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onLessonViewToggle = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{ mode?: "notebook" | "scroll"; path?: string }>
      ).detail;
      if (detail?.mode === "scroll" && detail.path) {
        setScrollModeLessonPath(detail.path);
      } else {
        setScrollModeLessonPath(null);
      }
    };
    window.addEventListener("haru-lesson-view-mode", onLessonViewToggle);
    return () =>
      window.removeEventListener("haru-lesson-view-mode", onLessonViewToggle);
  }, []);

  useEffect(() => {
    const onOpenSenseiPrompt = (ev: Event) => {
      const prompt = (ev as CustomEvent<string>).detail;
      if (typeof prompt === "string" && prompt.trim()) {
        setPendingChatPrompt(prompt.trim());
      }
      setChatMounted(true);
    };
    window.addEventListener("haru-open-sensei-prompt", onOpenSenseiPrompt);
    return () =>
      window.removeEventListener("haru-open-sensei-prompt", onOpenSenseiPrompt);
  }, []);

  useEffect(() => {
    const syncNetworkState = () => {
      setIsOffline(typeof navigator !== "undefined" && !navigator.onLine);
      setQueuedCount(getQueuedSrsReviews().length);
    };
    syncNetworkState();
    window.addEventListener("online", syncNetworkState);
    window.addEventListener("offline", syncNetworkState);
    window.addEventListener("haru-offline-queue-change", syncNetworkState);
    return () => {
      window.removeEventListener("online", syncNetworkState);
      window.removeEventListener("offline", syncNetworkState);
      window.removeEventListener("haru-offline-queue-change", syncNetworkState);
    };
  }, []);

  const isAdmin = session?.user?.role === "ADMIN";
  const isPro = session?.user?.plan === "PRO" || isAdmin;
  const userJlptLevel = session?.user?.jlptLevel ?? "N5";
  const isAuthRoute = pathname === "/login" || pathname === "/register";
  const isLessonFullscreen =
    Boolean(pathname?.startsWith("/lessons/")) &&
    scrollModeLessonPath !== pathname;

  const { data: progressRes } = useQuery({
    queryKey: ["progress-summary", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken) && !isAuthRoute && !isLessonFullscreen,
  });

  const [placementBannerHidden, setPlacementBannerHidden] = useState(false);
  const { data: placementStatusRes, refetch: refetchPlacement } = useQuery({
    queryKey: ["placement-status", session?.accessToken],
    queryFn: () =>
      apiGet<{
        completed: boolean;
        dismissed: boolean;
        needsPlacementPrompt: boolean;
        currentLevel: string;
      }>("/ai/placement-test/status", session?.accessToken),
    enabled:
      Boolean(session?.accessToken) &&
      !isAuthRoute &&
      !isLessonFullscreen &&
      pathname !== "/placement-test",
  });

  const needsPlacement = Boolean(
    placementStatusRes?.data?.needsPlacementPrompt && !placementBannerHidden,
  );
  const showCenteredPlacementModal =
    needsPlacement &&
    pathname !== "/placement-test" &&
    pathname !== "/pricing" &&
    !pathname?.startsWith("/admin");

  const dismissPlacementNotice = async (goHome = false) => {
    setPlacementBannerHidden(true);
    if (session?.accessToken) {
      await apiPost("/ai/placement-test/dismiss", {}, session.accessToken).catch(
        () => undefined,
      );
      void refetchPlacement();
    }
    if (goHome && pathname !== "/") {
      router.push("/");
    }
  };

  const streakDays = progressRes?.data?.streakDays ?? (session?.user ? 0 : 0);

  useEffect(() => {
    if (isAuthRoute) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAuthRoute]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(searchValue.trim())}`);
  };

  const userInitial = (session?.user?.name || "H").trim().charAt(0).toUpperCase();

  if (isAuthRoute) {
    return (
      <div className="relative min-h-dvh w-full text-[#2b1d14]">
        <ScholarStudyInkWashBackdrop />
        <main className="relative z-10 min-h-dvh w-full">{children}</main>
      </div>
    );
  }

  if (isLessonFullscreen) {
    return (
      <div className="relative min-h-dvh w-full overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_#342824_0%,_#1e1716_58%,_#110c0b_100%)] text-[#f6eedb]">
        <DynamicScholarDeskShader variant="desk" className="fixed inset-0 z-0 opacity-85" />
        <DynamicDeskSakuraEmbers3D />
        <main className="relative z-10 min-h-dvh w-full">{children}</main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen text-[#1b2228]">
      {/* Desktop Persistent Bright Shoji & Hinoki Sidebar */}
      <aside className="relative z-40 hidden w-[228px] shrink-0 lg:block">
        <div className="fixed top-0 left-0 z-40 h-screen w-[228px] overflow-y-auto border-r border-[#e5dac5] shadow-[4px_0_24px_-8px_rgba(27,34,40,0.08)]">
          <BambooSidebarContent
            pathname={pathname}
            isAdmin={isAdmin}
            isPro={isPro}
            userJlptLevel={userJlptLevel}
          />
        </div>
      </aside>

      {/* Mobile Bamboo Drawer */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#1a0f08]/45 backdrop-blur-xs"
            onClick={() => setMobileMenu(false)}
          />
          <div className="relative z-10 h-full w-64 max-w-[82vw] overflow-y-auto border-r-2 border-[#8c6534] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenu(false)}
              aria-label="Đóng menu"
              className="absolute top-3 right-3 z-20 rounded-lg border border-[#a88548] bg-[#f7f2e5] p-1.5 text-[#2b1d14] shadow-xs hover:bg-[#efe3c6]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <BambooSidebarContent
              pathname={pathname}
              isAdmin={isAdmin}
              isPro={isPro}
              userJlptLevel={userJlptLevel}
              onNavigate={() => setMobileMenu(false)}
            />
          </div>
        </div>
      )}

      {/* Main Scholar Study Room Content Column */}
      <div
        className={cn(
          "relative flex min-w-0 flex-1 flex-col overflow-x-clip",
          justEnteredFromBook && "animate-book-content-enter",
        )}
      >
        <ScholarStudyInkWashBackdrop />

        {/* Bright Japanese Washi Top Bar */}
        <header className="sticky top-0 z-30 flex h-15 items-center justify-between gap-2 border-b border-[#e5dac5]/90 bg-[#fffdf9]/88 px-3 backdrop-blur-xl sm:h-[68px] sm:gap-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              aria-label="Mở menu"
              className="bamboo-slat flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#1b2228] transition hover:border-[#cfa96b] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Bright Ivory Search Pill */}
            <form
              onSubmit={handleSearch}
              className="relative flex min-w-0 flex-1 items-center sm:max-w-md"
            >
              <div className="bamboo-tube-grain relative flex h-10 w-full items-center rounded-2xl px-1.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none mr-1.5 hidden h-5 w-1 rounded-full bg-[#e3cfa9] sm:block"
                />
                <Search className="pointer-events-none ml-1.5 h-4 w-4 shrink-0 text-[#5c636a]" />
                <input
                  ref={searchInputRef}
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Tìm từ vựng, ngữ pháp, kanji..."
                  className="h-full min-w-0 flex-1 bg-transparent px-2 text-base font-medium text-[#1b2228] placeholder:text-xs placeholder:text-[#7c838a] focus:outline-none sm:text-sm sm:placeholder:text-sm"
                />
                <span className="pointer-events-none hidden shrink-0 rounded border border-[#e5dac5] bg-[#faf5ea] px-1.5 py-0.5 text-[10px] font-bold text-[#5c636a] sm:inline-block">
                  ⌘K
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none ml-1.5 hidden h-5 w-1 rounded-full bg-[#e3cfa9] sm:block"
                />
              </div>
            </form>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {(isOffline || queuedCount > 0) && (
              <Link
                href="/flashcard"
                title="Chế độ Offline PWA & đồng bộ thẻ SRS"
                className="inline-flex items-center gap-1 rounded-xl border border-[#b33022] bg-[#fae8e3] px-2.5 py-1 text-[11px] font-bold text-[#b33022] shadow-2xs"
              >
                <WifiOff className="h-3.5 w-3.5" />
                {isOffline ? "Ngoại tuyến" : "Chờ đồng bộ"}
                {queuedCount > 0 ? ` (${queuedCount})` : ""}
              </Link>
            )}

            {/* Streak Wooden Tag tied with crimson cords */}
            <Link
              href="/dashboard"
              prefetch={false}
              className="bamboo-slat hidden items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-extrabold text-[#2b1d14] transition hover:border-[#8c6534] md:inline-flex"
            >
              <span className="h-3.5 w-[2px] rounded-full bg-[#b33022]/80" />
              <Flame className="h-3.5 w-3.5 fill-[#2b1d14] text-[#b33022]" />
              <span>{streakDays} ngày liên tiếp</span>
              <span className="h-3.5 w-[2px] rounded-full bg-[#b33022]/80" />
            </Link>

            {/* Bilingual Video Immersion Shortcut */}
            <Link
              href="/video"
              title="Học tiếng Nhật qua Video song ngữ"
              aria-label="Học tiếng Nhật qua Video song ngữ"
              className="hidden h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#c4d5e8] bg-[#eef4fa] text-[#1f3a5f] transition hover:border-[#1f3a5f] hover:bg-[#dce8f5] sm:inline-flex"
            >
              <Film className="h-4.5 w-4.5" />
            </Link>

            {/* Matsuri Game Arcade Shortcut */}
            <Link
              href="/games"
              title="Đấu trường Game học tiếng Nhật"
              aria-label="Đấu trường Game học tiếng Nhật"
              className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#f2c6d1] bg-[#fff3f6] text-[#c9372c] transition hover:border-[#c9372c] hover:bg-[#fde4ea]"
            >
              <Gamepad2 className="h-4.5 w-4.5" />
            </Link>

            {/* Flashcard & Listening Practice Shortcut */}
            <Link
              href="/flashcard"
              title="Thẻ Flashcard FSRS & Luyện nghe"
              aria-label="Thẻ Flashcard FSRS và Luyện nghe"
              className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#e5dac5] bg-white text-[#1e6b52] transition hover:border-[#1e6b52] hover:bg-[#e9f5ef]"
            >
              <Headphones className="h-4.5 w-4.5" />
            </Link>

            {/* Placement Test Bell Notification Shortcut */}
            {session?.user && (
              <Link
                href="/placement-test"
                title="Kiểm tra Đầu vào 4 Kỹ năng AI & Đồng bộ trình độ"
                aria-label="Thông báo Test Đầu vào 4 Kỹ năng"
                className="relative inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#e5dac5] bg-[#fffdf9] text-[#8c6534] transition hover:border-[#c9372c] hover:text-[#c9372c]"
              >
                <Bell className="h-4.5 w-4.5" />
                {placementStatusRes?.data?.needsPlacementPrompt && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9372c] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c9372c]" />
                  </span>
                )}
              </Link>
            )}

            {/* Scholar Profile Wooden Tag */}
            {session?.user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenu((p) => !p)}
                  className="bamboo-slat flex items-center gap-2 rounded-xl py-1 pr-2 pl-1.5 text-xs font-bold text-[#1a0f08] transition hover:border-[#8c6534] cursor-pointer"
                >
                  <ScholarChibiAvatar initial={userInitial} isPro={isPro} />
                  <div className="hidden min-w-0 text-left leading-tight sm:block">
                    <div className="max-w-[140px] truncate text-[12px] font-extrabold text-[#2b1d14]">
                      {isAdmin
                        ? `Admin · ${session.user.name || "Quản trị"}`
                        : isPro
                          ? `Pro · ${session.user.name || "Bạn"}`
                          : `${session.user.name || "Học viên"}`}
                    </div>
                    {isPro && (
                      <div className="text-[9.5px] font-extrabold tracking-tight text-[#b33022]">
                        Thành viên PRO
                      </div>
                    )}
                  </div>
                  <span className="max-w-[72px] truncate text-[11px] font-extrabold text-[#2b1d14] sm:hidden">
                    {session.user.name || "Học viên"}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#6b4f39]" />
                </button>

                {accountMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setAccountMenu(false)}
                    />
                    <div
                      onMouseLeave={() => setAccountMenu(false)}
                      className="absolute right-0 z-40 mt-2 w-56 rounded-2xl border-[1.5px] border-[#a88548] bg-[#fdf9ee] p-1.5 shadow-[0_14px_34px_-10px_rgba(43,29,20,0.28)]"
                    >
                      <Link
                        href="/dashboard"
                        prefetch={false}
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#2b1d14] hover:bg-[#efe3c6]"
                      >
                        Dashboard tiến độ
                      </Link>
                      <Link
                        href="/settings"
                        prefetch={false}
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#2b1d14] hover:bg-[#efe3c6]"
                      >
                        Cài đặt hồ sơ
                      </Link>
                      <Link
                        href="/pricing"
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#8c6534] hover:bg-[#f2e2b8]/70"
                      >
                        {isPro ? "Quản lý Haru Pro" : "Nâng cấp Haru Pro"}
                      </Link>
                      {session.user.role === "ADMIN" && (
                        <Link
                          href="/admin/lessons"
                          onClick={() => setAccountMenu(false)}
                          className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#2a543d] hover:bg-[#e6efe5]"
                        >
                          <Shield className="h-3.5 w-3.5" />
                          Quản trị Admin
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setAccountMenu(false);
                          startLogoutToBook({ pathname, isAdmin, isPro });
                        }}
                        className="mt-1 flex w-full items-center gap-1.5 rounded-xl border-t border-[#dfd3b8] px-3 py-2 text-left text-xs font-semibold text-[#b33022] hover:bg-[#fae8e3] cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Đăng xuất
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="bamboo-slat flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold text-[#2b1d14] transition hover:border-[#8c6534]"
              >
                <span className="hidden sm:inline">Đăng nhập / Tài khoản</span>
                <span className="sm:hidden">Đăng nhập</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#8c6534]" />
              </Link>
            )}
          </div>
        </header>

        <main className="relative z-10 mx-auto w-full max-w-[1600px] flex-1 px-3.5 pt-4 pb-6 sm:px-6 sm:py-6 lg:px-8 lg:pb-8">
          <div key={pathname} className="animate-page-enter">
            {children}
          </div>
        </main>

        {/* Modal to giữa màn hình mời học viên mới làm bài Test Đầu vào 4 Kỹ năng */}
        {showCenteredPlacementModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="placement-modal-title"
            data-testid="placement-test-notification"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a0f08]/65 p-4 backdrop-blur-md"
          >
            <div className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[28px] border-2 border-[#c9372c]/55 bg-gradient-to-br from-[#fffdf8] via-[#fff7f3] to-[#fdf1d6] p-6 shadow-[0_30px_80px_-15px_rgba(26,15,8,0.58)] sm:p-8">
              <button
                type="button"
                onClick={() => void dismissPlacementNotice(pathname !== "/")}
                aria-label="Đóng thông báo"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5dac5] bg-white/90 text-[#5c636a] shadow-xs transition hover:border-[#c9372c] hover:text-[#c9372c] cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="space-y-5">
                <div className="flex items-center gap-3 pr-8">
                  <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#b33022] bg-[#c9372c] text-xl font-black text-white shadow-sm">
                    診
                  </span>
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#c9372c] px-2.5 py-0.5 text-[10px] font-black tracking-wide text-white uppercase">
                      <Sparkles className="h-3 w-3" />
                      Thông báo học viên mới · Test Đầu vào AI
                    </span>
                    <h2
                      id="placement-modal-title"
                      className="text-lg leading-snug font-black text-[#1b2228] sm:text-xl"
                    >
                      Hãy làm bài Test 4 Kỹ năng để Haru xếp đúng lộ trình cho bạn!
                    </h2>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#4f463f] sm:text-sm">
                  Chỉ mất vài phút kiểm tra đủ{" "}
                  <strong className="text-[#1b2228]">
                    Ngữ pháp/Từ vựng, Đọc hiểu, Nghe hiểu và Viết/Nói AI
                  </strong>{" "}
                  (phần N5 dùng chữ Kana thân thiện, ít Kanji). Kết quả sẽ tự động{" "}
                  <strong className="text-[#1e6b52]">
                    đồng bộ toàn bộ Lộ trình Học tập, Đề thi, Bài nghe &amp; AI Sensei
                  </strong>{" "}
                  đúng cấp độ thực tế của bạn (N5 → N1).
                </p>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    { icon: Target, label: "Ngữ pháp & Từ", sub: "13 câu N5–N1" },
                    { icon: BookOpen, label: "Đọc hiểu", sub: "6 đoạn thực tế" },
                    { icon: Headphones, label: "Nghe hiểu", sub: "6 hội thoại" },
                    { icon: Mic, label: "Viết & Nói AI", sub: "Chấm trực tiếp" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#e5dac5] bg-white/90 p-2.5 text-center shadow-2xs"
                    >
                      <item.icon className="mx-auto h-4.5 w-4.5 text-[#c9372c]" />
                      <div className="mt-1 text-[11px] font-extrabold text-[#1b2228]">
                        {item.label}
                      </div>
                      <div className="text-[10px] font-semibold text-[#5c636a]">
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
                  <Link
                    href="/placement-test"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#c9372c] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#ad2b21]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Làm Test 4 Kỹ năng ngay →
                  </Link>
                  <button
                    type="button"
                    onClick={() => void dismissPlacementNotice(true)}
                    className="inline-flex items-center justify-center rounded-2xl border border-[#e5dac5] bg-white px-4 py-3 text-xs font-extrabold text-[#5c636a] transition hover:border-[#cfa96b] hover:text-[#1b2228] cursor-pointer sm:text-sm"
                  >
                    Tắt &amp; vào Trang chủ
                  </button>
                </div>

                <p className="text-center text-[11px] font-medium text-[#7b6752]">
                  Nếu tài khoản bạn đã làm xong bài test này, thông báo sẽ không bao giờ hiện lại nữa.
                </p>
              </div>
            </div>
          </div>
        )}

        <footer className="relative z-10 border-t border-[#e5dac5] bg-[#fffdf9]/85 px-3.5 py-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-xs text-[#5c636a] backdrop-blur-md sm:px-6 lg:px-8 lg:py-4 lg:pb-5">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-semibold text-[#5c636a]">
              © 2026 Haru Japanese · Tự học tiếng Nhật JLPT N5 → N1
            </p>
            <nav
              aria-label="Liên kết pháp lý và thông tin"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold text-[#1e6b52]"
            >
              <Link href="/games" className="hover:text-[#c9372c] hover:underline">
                Game học
              </Link>
              <Link href="/about" className="hover:text-[#c9372c] hover:underline">
                Giới thiệu
              </Link>
              <Link href="/contact" className="hover:text-[#c9372c] hover:underline">
                Liên hệ
              </Link>
              <Link href="/privacy" className="hover:text-[#c9372c] hover:underline">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="hover:text-[#c9372c] hover:underline">
                Điều khoản sử dụng
              </Link>
            </nav>
          </div>
        </footer>
      </div>

      {/* Mobile Clean Sakura Washi Bottom Navigation Dock (Responsive 390x844) */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#e5dac5] bg-white/95 px-1 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-xl shadow-[0_-8px_24px_-8px_rgba(27,34,40,0.12)] lg:hidden"
      >
          {UPPER_BAMBOO_ITEMS.slice(0, 5).map((item) => {
            const href =
              item.href === "/jlpt/N5" ? `/jlpt/${userJlptLevel}` : item.href;
            const resolvedItem = { ...item, href };
            const active = isBambooNavItemActive(resolvedItem, pathname);
            return (
              <Link
                key={href}
                href={href}
              className={cn(
                "flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 text-[10px] transition",
                active
                  ? "bg-[#fff2f0] font-extrabold text-[#c9372c] ring-1 ring-[#c9372c]/25"
                  : "font-semibold text-[#5c636a]",
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-[#c9372c]" : "text-[#5c636a]",
                )}
              />
              <span className="max-w-full truncate">
                {item.mobileLabel || item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Haru AI Sensei Launcher */}
      {chatMounted ? (
        <DynamicHaruAiChatbox
          defaultOpen
          initialPrompt={pendingChatPrompt}
        />
      ) : (
        <button
          type="button"
          onClick={() => setChatMounted(true)}
          title="Mở trợ lý Haru Sensei AI"
          aria-label="Mở hộp thoại Haru AI Sensei"
          className="group fixed right-3.5 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 flex h-12.5 w-12.5 items-center justify-center rounded-full border-2 border-[#e6d09a] bg-gradient-to-br from-[#2a543d] via-[#224632] to-[#1a3425] text-[#fff8e7] shadow-[0_8px_22px_rgba(43,29,20,0.38)] transition duration-200 hover:-translate-y-0.5 hover:scale-108 active:scale-95 sm:h-13 sm:w-13 lg:right-5 lg:bottom-5 cursor-pointer"
        >
          <span className="text-base font-extrabold tracking-tight text-[#fdf2d6]">
            春
          </span>
          <Sparkles className="ml-0.5 h-3.5 w-3.5 text-[#f4cf88]" />
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d44230] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#fdf2d6] bg-[#b33022]" />
          </span>
        </button>
      )}
    </div>
  );
}
