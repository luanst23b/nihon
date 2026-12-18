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
import { ScholarChibiAvatar } from "@/components/japanese/BambooMotifs";
import {
  HaruStageSpotlight,
  PageStageTransition,
  RouteAtmosphereBadge,
  RouteColorThemeSync,
  SmoothScrollProvider,
} from "@/components/japanese/MotionEngine";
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

const DynamicHaruFullWeb3DBackdrop = dynamic(
  () =>
    import("@/components/japanese/HaruFullWeb3DBackdrop").then(
      (m) => m.HaruFullWeb3DBackdrop,
    ),
  { ssr: false, loading: () => null },
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const { justEnteredFromBook, startLogoutToBook } = useAuthBookTransition();
  const [mobileMenuOnPath, setMobileMenuOnPath] = useState<string | null>(null);
  const [desktopMenuOnPath, setDesktopMenuOnPath] = useState<string | null>(null);
  const [accountMenuOnPath, setAccountMenuOnPath] = useState<string | null>(null);
  const mobileMenu = mobileMenuOnPath === pathname;
  const desktopMenuExpanded = desktopMenuOnPath === pathname;
  const accountMenu = accountMenuOnPath === pathname;
  const setMobileMenu = (next: boolean) =>
    setMobileMenuOnPath(next ? pathname : null);
  const setDesktopMenuExpanded = (next: boolean) =>
    setDesktopMenuOnPath(next ? pathname : null);
  const setAccountMenu = (next: boolean | ((prev: boolean) => boolean)) =>
    setAccountMenuOnPath((prevPath) => {
      const prevOpen = prevPath === pathname;
      const open = typeof next === "function" ? next(prevOpen) : next;
      return open ? pathname : null;
    });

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
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!desktopMenuExpanded) return;
    const onPointerDown = (ev: PointerEvent) => {
      if (
        desktopMenuRef.current &&
        !desktopMenuRef.current.contains(ev.target as Node)
      ) {
        setDesktopMenuOnPath(null);
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setDesktopMenuOnPath(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [desktopMenuExpanded]);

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

  return (
    <>
      <RouteColorThemeSync />
      <SmoothScrollProvider enabled={!isLessonFullscreen} />
      {!isLessonFullscreen && (
        <DynamicHaruFullWeb3DBackdrop pathname={pathname} />
      )}
      {isAuthRoute ? (
        <div className="relative min-h-dvh w-full text-[#2b1d14]">
          <main className="relative z-10 min-h-dvh w-full">{children}</main>
        </div>
      ) : isLessonFullscreen ? (
        <div className="relative min-h-dvh w-full overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_#342824_0%,_#1e1716_58%,_#110c0b_100%)] text-[#f6eedb]">
          <DynamicScholarDeskShader variant="desk" className="fixed inset-0 z-0 opacity-85" />
          <DynamicDeskSakuraEmbers3D />
          <main className="relative z-10 min-h-dvh w-full">{children}</main>
        </div>
      ) : (
        <div className="relative flex min-h-screen text-[#141923]">
      {/* Desktop Auto-Collapse Click-to-Open Shoji Rail (No Close Button) */}
      <aside className="relative z-40 hidden w-[72px] shrink-0 lg:block">
        <div
          ref={desktopMenuRef}
          aria-expanded={desktopMenuExpanded}
          onClickCapture={(e) => {
            if (!desktopMenuExpanded) {
              e.preventDefault();
              e.stopPropagation();
              setDesktopMenuExpanded(true);
            }
          }}
          onKeyDown={(e) => {
            if (!desktopMenuExpanded && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setDesktopMenuExpanded(true);
            }
          }}
          className={cn(
            "no-scrollbar fixed top-0 left-0 z-40 h-dvh overflow-x-hidden overflow-y-auto transition-[width,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
            desktopMenuExpanded
              ? "w-[276px] shadow-[20px_0_52px_-14px_rgba(23,28,33,0.2)] cursor-default"
              : "w-[72px] shadow-[4px_0_20px_-8px_rgba(23,28,33,0.06)] cursor-pointer",
          )}
        >
          <BambooSidebarContent
            pathname={pathname}
            isAdmin={isAdmin}
            isPro={isPro}
            userJlptLevel={userJlptLevel}
            collapsed={!desktopMenuExpanded}
            onNavigate={() => setDesktopMenuExpanded(false)}
          />
        </div>
      </aside>

      {/* Mobile Shoji Drawer (Tap backdrop or select route to auto-close; no close button) */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#171c21]/45 backdrop-blur-xs"
            onClick={() => setMobileMenu(false)}
          />
          <div className="relative z-10 h-full w-[276px] max-w-[84vw] overflow-y-auto border-r border-[#dfd8ca] shadow-2xl">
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
          "relative z-10 flex min-w-0 flex-1 flex-col overflow-x-clip",
          justEnteredFromBook && "animate-book-content-enter",
        )}
      >
        {/* Sunlit Washi Glass Top Bar floating over bright 3D Japan landscape */}
        <header
          style={{
            borderBottomColor: "var(--haru-route-border, rgba(223, 216, 202, 0.9))",
          }}
          className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b bg-[#fffdf8]/84 px-3 text-[#141923] backdrop-blur-md transition-colors duration-300 sm:h-[60px] sm:gap-3.5 sm:px-6 lg:px-8"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              aria-label="Mở menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#dfd8ca] bg-white/85 text-[#141923] transition hover:bg-[#f5f0e6] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Washi Search Input */}
            <form
              onSubmit={handleSearch}
              className="relative flex min-w-0 flex-1 items-center sm:max-w-md"
            >
              <div className="relative flex h-9.5 w-full items-center rounded-md border border-[#dfd8ca] bg-white/85 px-2.5 transition-all focus-within:border-[#165a44] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#165a44]/16">
                <Search className="pointer-events-none h-4 w-4 shrink-0 text-[#5c636a]" />
                <input
                  ref={searchInputRef}
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Tìm từ vựng, ngữ pháp, kanji..."
                  className="h-full min-w-0 flex-1 bg-transparent px-2 text-base font-medium text-[#141923] placeholder:text-xs placeholder:text-[#6b727a] focus:outline-none sm:text-sm sm:placeholder:text-sm"
                />
                <span className="pointer-events-none hidden shrink-0 rounded-[4px] border border-[#dfd8ca] bg-[#f7f4ec] px-1.5 py-0.5 text-[10px] font-semibold text-[#4b5563] sm:inline-block">
                  ⌘K
                </span>
              </div>
            </form>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {(isOffline || queuedCount > 0) && (
              <Link
                href="/flashcard"
                title="Chế độ Offline PWA & đồng bộ thẻ SRS"
                className="inline-flex items-center gap-1 rounded-md border border-[#c9372c]/28 bg-[#fdf2f1] px-2.5 py-1 text-[11px] font-semibold text-[#b8291f]"
              >
                <WifiOff className="h-3.5 w-3.5" />
                {isOffline ? "Ngoại tuyến" : "Chờ đồng bộ"}
                {queuedCount > 0 ? ` (${queuedCount})` : ""}
              </Link>
            )}

            <RouteAtmosphereBadge className="xl:inline-flex" />

            {/* Synced JLPT Level Pill */}
            <Link
              href={session?.user ? `/courses?level=${userJlptLevel}` : "/placement-test"}
              title={
                session?.user
                  ? `Trình độ đang đồng bộ: JLPT ${userJlptLevel}`
                  : "Làm Test Đầu vào 4 Kỹ năng để đồng bộ lộ trình"
              }
              className="hidden items-center gap-1.5 rounded-md border border-[#165a44]/24 bg-[#e8f4ee] px-2.5 py-1.5 text-xs font-bold text-[#165a44] transition hover:border-[#165a44]/45 hover:bg-[#dcefe4] md:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#165a44]" />
              <span>JLPT {userJlptLevel}</span>
            </Link>

            {/* Streak Indicator */}
            <Link
              href="/dashboard"
              prefetch={false}
              className="hidden items-center gap-1.5 rounded-md border border-[#d8be89]/60 bg-[#fcf5e3] px-2.5 py-1.5 text-xs font-semibold text-[#874e10] transition hover:border-[#c29746] md:inline-flex"
            >
              <Flame className="h-3.5 w-3.5 fill-[#f4d078] text-[#c9372c]" />
              <span>{streakDays} ngày liên tiếp</span>
            </Link>

            {/* Bilingual Video Immersion Shortcut */}
            <Link
              href="/video"
              title="Học tiếng Nhật qua Video song ngữ"
              aria-label="Học tiếng Nhật qua Video song ngữ"
              className="hidden h-9 w-9 items-center justify-center rounded-md border border-[#dfd8ca] bg-white/85 text-[#3b434d] transition hover:bg-[#f5f0e6] hover:text-[#141923] sm:inline-flex"
            >
              <Film className="h-4 w-4" />
            </Link>

            {/* Matsuri Game Arcade Shortcut */}
            <Link
              href="/games"
              title="Đấu trường Game học tiếng Nhật"
              aria-label="Đấu trường Game học tiếng Nhật"
              className="hidden h-9 w-9 items-center justify-center rounded-md border border-[#dfd8ca] bg-white/85 text-[#3b434d] transition hover:border-[#c9372c]/35 hover:bg-[#fdf2f1] hover:text-[#b8291f] sm:inline-flex"
            >
              <Gamepad2 className="h-4 w-4" />
            </Link>

            {/* Flashcard & Listening Practice Shortcut */}
            <Link
              href="/flashcard"
              title="Thẻ Flashcard FSRS & Luyện nghe"
              aria-label="Thẻ Flashcard FSRS và Luyện nghe"
              className="hidden h-9 w-9 items-center justify-center rounded-md border border-[#dfd8ca] bg-white/85 text-[#3b434d] transition hover:border-[#165a44]/35 hover:bg-[#e8f4ee] hover:text-[#165a44] sm:inline-flex"
            >
              <Headphones className="h-4 w-4" />
            </Link>

            {/* Placement Test Bell Notification Shortcut */}
            {session?.user && (
              <Link
                href="/placement-test"
                title="Kiểm tra Đầu vào 4 Kỹ năng AI & Đồng bộ trình độ"
                aria-label="Thông báo Test Đầu vào 4 Kỹ năng"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#dfd8ca] bg-white/85 text-[#3b434d] transition hover:border-[#c9372c]/35 hover:text-[#b8291f]"
              >
                <Bell className="h-4 w-4" />
                {placementStatusRes?.data?.needsPlacementPrompt && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9372c] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c9372c]" />
                  </span>
                )}
              </Link>
            )}

            {/* Scholar Profile Tag */}
            {session?.user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenu((p) => !p)}
                  className="flex min-h-9 items-center gap-2 rounded-md border border-[#dfd8ca] bg-white/85 py-1 pr-2 pl-1.5 text-xs font-semibold text-[#141923] transition hover:bg-[#f5f0e6] cursor-pointer"
                >
                  <ScholarChibiAvatar initial={userInitial} isPro={isPro} />
                  <div className="hidden min-w-0 text-left leading-tight sm:block">
                    <div className="max-w-[140px] truncate text-[12px] font-bold text-[#141923]">
                      {isAdmin
                        ? `Admin · ${session.user.name || "Quản trị"}`
                        : isPro
                          ? `Pro · ${session.user.name || "Bạn"}`
                          : `${session.user.name || "Học viên"}`}
                    </div>
                    {isPro && (
                      <div className="text-[9.5px] font-semibold tracking-tight text-[#b8291f]">
                        Thành viên PRO
                      </div>
                    )}
                  </div>
                  <span className="max-w-[72px] truncate text-[11px] font-bold text-[#141923] sm:hidden">
                    {session.user.name || "Học viên"}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#5c636a]" />
                </button>

                {accountMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setAccountMenu(false)}
                    />
                    <div
                      onMouseLeave={() => setAccountMenu(false)}
                      className="absolute right-0 z-40 mt-2 w-56 rounded-lg border border-[#dfd8ca] bg-[#fffdf9]/96 p-1.5 backdrop-blur-md shadow-[0_14px_34px_-8px_rgba(20,25,35,0.16)]"
                    >
                      <Link
                        href="/dashboard"
                        prefetch={false}
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-md px-3 py-2 text-xs font-medium text-[#141923] hover:bg-[#f5f0e6]"
                      >
                        Dashboard tiến độ
                      </Link>
                      <Link
                        href="/settings"
                        prefetch={false}
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-md px-3 py-2 text-xs font-medium text-[#141923] hover:bg-[#f5f0e6]"
                      >
                        Cài đặt hồ sơ
                      </Link>
                      <Link
                        href="/pricing"
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-md px-3 py-2 text-xs font-semibold text-[#874e10] hover:bg-[#fcf5e3]"
                      >
                        {isPro ? "Quản lý Haru Pro" : "Nâng cấp Haru Pro"}
                      </Link>
                      {session.user.role === "ADMIN" && (
                        <Link
                          href="/admin/lessons"
                          onClick={() => setAccountMenu(false)}
                          className="flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold text-[#165a44] hover:bg-[#e8f4ee]"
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
                        className="mt-1 flex w-full items-center gap-1.5 rounded-md border-t border-[#e5dfd2] px-3 py-2 text-left text-xs font-semibold text-[#b8291f] hover:bg-[#fdf2f1] cursor-pointer"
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
                className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[#dfd8ca] bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#141923] transition hover:border-[#b8291f]/40 hover:bg-[#f5f0e6]"
              >
                <span className="hidden sm:inline">Đăng nhập / Tài khoản</span>
                <span className="sm:hidden">Đăng nhập</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#5c636a]" />
              </Link>
            )}
          </div>
        </header>

        <main className="haru-spatial-main relative z-10 mx-auto w-full max-w-[1600px] flex-1 px-3.5 pt-4 pb-24 sm:px-6 sm:pt-6 sm:pb-24 lg:px-8 lg:pb-8">
          <HaruStageSpotlight />
          <PageStageTransition>{children}</PageStageTransition>
        </main>

        {/* Modal to giữa màn hình mời học viên mới làm bài Test Đầu vào 4 Kỹ năng */}
        {showCenteredPlacementModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="placement-modal-title"
            data-testid="placement-test-notification"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171c21]/55 p-4 backdrop-blur-xs"
          >
            <div className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#dcd5c7] border-t-4 border-t-[#c9372c] bg-white p-6 shadow-2xl sm:p-7">
              <button
                type="button"
                onClick={() => void dismissPlacementNotice(pathname !== "/")}
                aria-label="Đóng thông báo"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#e2dcd0] bg-white text-[#5c636a] transition hover:border-[#c9372c] hover:text-[#c9372c] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-5">
                <div className="flex items-center gap-3 pr-8">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#c9372c] text-xl font-bold text-white">
                    診
                  </span>
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#fdf3f1] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#c9372c] uppercase">
                      <Sparkles className="h-3 w-3" />
                      Thông báo học viên mới · Test Đầu vào AI
                    </span>
                    <h2
                      id="placement-modal-title"
                      className="text-lg leading-snug font-bold text-[#171c21] sm:text-xl"
                    >
                      Hãy làm bài Test 4 Kỹ năng để Haru xếp đúng lộ trình cho bạn!
                    </h2>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#4f5861] sm:text-sm">
                  Chỉ mất vài phút kiểm tra đủ{" "}
                  <strong className="text-[#171c21]">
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
                      className="rounded-md border border-[#e2dcd0] bg-[#faf8f4] p-2.5 text-center"
                    >
                      <item.icon className="mx-auto h-4 w-4 text-[#c9372c]" />
                      <div className="mt-1 text-[11px] font-bold text-[#171c21]">
                        {item.label}
                      </div>
                      <div className="text-[10px] font-medium text-[#5c636a]">
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
                  <Link
                    href="/placement-test"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#c9372c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ad2b21]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Làm Test 4 Kỹ năng ngay →
                  </Link>
                  <button
                    type="button"
                    onClick={() => void dismissPlacementNotice(true)}
                    className="inline-flex items-center justify-center rounded-md border border-[#e2dcd0] bg-white px-4 py-2.5 text-xs font-semibold text-[#4a525a] transition hover:bg-[#f4f1e8] hover:text-[#171c21] cursor-pointer sm:text-sm"
                  >
                    Tắt &amp; vào Trang chủ
                  </button>
                </div>

                <p className="text-center text-[11px] font-medium text-[#5c636a]">
                  Nếu tài khoản bạn đã làm xong bài test này, thông báo sẽ không bao giờ hiện lại nữa.
                </p>
              </div>
            </div>
          </div>
        )}

        <footer className="relative z-10 border-t border-[#dfd8ca] bg-[#fffdf8]/86 px-3.5 py-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-xs text-[#3b434d] backdrop-blur-md sm:px-6 lg:px-8 lg:py-4 lg:pr-20 lg:pb-5">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-medium text-[#4b5563]">
              © 2026 Haru Japanese · Tự học tiếng Nhật JLPT N5 → N1
            </p>
            <nav
              aria-label="Liên kết pháp lý và thông tin"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-[#165a44]"
            >
              <Link href="/games" className="hover:text-[#b8291f] hover:underline">
                Game học
              </Link>
              <Link href="/about" className="hover:text-[#b8291f] hover:underline">
                Giới thiệu
              </Link>
              <Link href="/contact" className="hover:text-[#b8291f] hover:underline">
                Liên hệ
              </Link>
              <Link href="/privacy" className="hover:text-[#b8291f] hover:underline">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="hover:text-[#b8291f] hover:underline">
                Điều khoản sử dụng
              </Link>
            </nav>
          </div>
        </footer>
      </div>

      {/* Mobile Clean Architectural Bottom Navigation Dock (Responsive 390x844) */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#dfd8ca] bg-[#fffdf8]/94 px-1 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-6px_22px_-6px_rgba(20,25,35,0.10)] lg:hidden"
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
                "flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-md px-0.5 py-1 text-[10px] transition",
                active
                  ? "bg-[#fdf2f1] font-bold text-[#b8291f]"
                  : "font-medium text-[#4b5563]",
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-[#b8291f]" : "text-[#4b5563]",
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
          className="group fixed right-3 bottom-[calc(4.35rem+env(safe-area-inset-bottom))] z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-[#2d5944] bg-gradient-to-br from-[#193b2c] to-[#12261d] text-white shadow-[0_6px_18px_rgba(18,38,29,0.34)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,38,29,0.42)] active:scale-95 sm:right-4 sm:h-11 sm:w-11 lg:right-5 lg:bottom-5 cursor-pointer"
        >
          <span className="text-sm font-bold tracking-tight text-[#fdf8ec]">
            春
          </span>
          <Sparkles className="ml-0.5 h-3 w-3 text-[#ecc87c]" />
        </button>
      )}
        </div>
      )}
    </>
  );
}
