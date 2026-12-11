"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  BookText,
  Bot,
  ChevronRight,
  ClipboardCheck,
  Crown,
  Flame,
  GraduationCap,
  HelpCircle,
  Home,
  LogOut,
  Menu,
  PenLine,
  PenTool,
  Search,
  Settings,
  Shield,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { getQueuedSrsReviews } from "@/lib/offline-sync";
import {
  BronzeBellIcon,
  CarvedSealStamp,
  HempCordTie,
  ScholarChibiAvatar,
  ScholarStudyInkWashBackdrop,
} from "@/components/japanese/BambooMotifs";
import { BambooSlipSpring } from "@/components/japanese/ReactBitsMotion";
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

interface BambooNavItem {
  href: string;
  label: string;
  mobileLabel?: string;
  kanji: string;
  icon: typeof Home;
  matchExact?: boolean;
  prefixes?: string[];
  prefetch?: boolean;
}

const UPPER_BAMBOO_ITEMS: BambooNavItem[] = [
  {
    href: "/",
    label: "Trang chủ",
    mobileLabel: "Trang chủ",
    kanji: "春",
    icon: Home,
    matchExact: true,
  },
  {
    href: "/courses",
    label: "Học tập",
    mobileLabel: "Học tập",
    kanji: "学",
    icon: GraduationCap,
    prefixes: ["/courses", "/lessons", "/dashboard"],
  },
  {
    href: "/vocabulary",
    label: "Từ vựng",
    mobileLabel: "Từ vựng",
    kanji: "字",
    icon: BookOpen,
    prefixes: ["/vocabulary"],
  },
  {
    href: "/grammar",
    label: "Ngữ pháp",
    mobileLabel: "Ngữ pháp",
    kanji: "文",
    icon: PenLine,
    prefixes: ["/grammar"],
  },
  {
    href: "/kanji",
    label: "Kanji",
    mobileLabel: "Kanji",
    kanji: "漢",
    icon: PenTool,
    prefixes: ["/kanji"],
  },
  {
    href: "/reading",
    label: "Đọc & Dịch",
    mobileLabel: "Đọc hiểu",
    kanji: "読",
    icon: BookText,
    prefixes: ["/reading"],
  },
  {
    href: "/jlpt/N5",
    label: "Đề thi",
    mobileLabel: "Đề thi",
    kanji: "試",
    icon: ClipboardCheck,
    prefixes: ["/jlpt", "/quiz"],
  },
  {
    href: "/flashcard",
    label: "AI Tutor",
    mobileLabel: "AI Tutor",
    kanji: "師",
    icon: Bot,
    prefixes: ["/flashcard"],
  },
  {
    href: "/pricing",
    label: "Haru Pro",
    mobileLabel: "Gói Pro",
    kanji: "王",
    icon: Crown,
    prefixes: ["/pricing"],
  },
];

const LOWER_BAMBOO_ITEMS: BambooNavItem[] = [
  {
    href: "/settings",
    label: "Cài đặt",
    kanji: "設",
    icon: Settings,
    prefixes: ["/settings"],
    prefetch: false,
  },
  {
    href: "/contact",
    label: "Trợ giúp",
    kanji: "助",
    icon: HelpCircle,
    prefixes: ["/contact", "/about", "/privacy", "/terms"],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [accountMenu, setAccountMenu] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isOffline, setIsOffline] = useState(false);
  const [queuedCount, setQueuedCount] = useState(0);
  const [chatMounted, setChatMounted] = useState(false);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | undefined>(
    undefined,
  );
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const { data: progressRes } = useQuery({
    queryKey: ["shell-progress", session?.accessToken],
    queryFn: () =>
      apiGet<ProgressSummary>("/progress/summary", session?.accessToken),
    enabled: Boolean(session?.accessToken),
  });

  const streakDays = progressRes?.data?.streakDays ?? (session?.user ? 0 : 0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(searchValue.trim())}`);
  };

  const isActive = (item: BambooNavItem) => {
    if (item.matchExact) return pathname === item.href;
    return item.prefixes?.some((p) => pathname.startsWith(p)) ?? false;
  };

  const renderBambooSlip = (item: BambooNavItem) => {
    const active = isActive(item);
    const isProSlip = item.href === "/pricing";
    return (
      <BambooSlipSpring key={item.href} active={active} slideX={6}>
        <Link
          href={item.href}
          prefetch={item.prefetch}
          onClick={() => setMobileMenu(false)}
          className={cn(
            "group relative flex items-center justify-between gap-1.5 rounded-[11px] px-1.5 py-1.5 text-[13px] transition-[border-color,box-shadow] duration-150",
            active
              ? "bamboo-slat-active z-10 font-extrabold text-[#1a0f08]"
              : isProSlip
                ? "bamboo-slat border-[#b99b63] bg-gradient-to-b from-[#faeec9] via-[#f2db9b] to-[#e4c170] font-extrabold text-[#5d330e] hover:border-[#b33022] hover:shadow-[0_5px_12px_-3px_rgba(179,48,34,0.28)]"
                : "bamboo-slat font-bold text-[#2b1d14] hover:border-[#8c6534] hover:shadow-[0_5px_12px_-3px_rgba(43,29,20,0.28)]",
          )}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <HempCordTie active={active} />
            <item.icon
              className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
                active || isProSlip ? "text-[#b33022]" : "text-[#4e3622]",
              )}
              strokeWidth={2.2}
            />
            <span className="truncate tracking-tight">{item.label}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {active ? (
              <CarvedSealStamp kanji={item.kanji} tone="vermilion" size="xs" />
            ) : isProSlip ? (
              <span className="rounded border border-[#7b1f15] bg-[#b33022] px-1.5 py-0.5 text-[9px] leading-none font-black tracking-wider text-[#fff9eb] shadow-2xs">
                PRO
              </span>
            ) : null}
            <HempCordTie active={active} />
          </div>
        </Link>
      </BambooSlipSpring>
    );
  };

  const renderBambooSidebar = () => (
    <div className="bamboo-column-mat relative flex h-full flex-col justify-between px-3 py-3">
      {/* Continuous background vertical hemp ropes linking the bamboo slips */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-20 left-[23px] w-0 border-l-2 border-dashed border-[#6b4f39]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-20 right-[23px] w-0 border-l-2 border-dashed border-[#6b4f39]/60"
      />

      <div className="relative z-10 space-y-2.5">
        {/* Top Carved Wood Plaque with "春" + "春風" Seals */}
        <Link
          href="/"
          onClick={() => setMobileMenu(false)}
          title="Haru Japanese — Trúc giản thư phòng"
          className="wood-plaque-frame group relative mx-auto flex w-full items-center justify-center gap-2 rounded-2xl px-3 py-2 transition-transform duration-150 hover:scale-[1.02]"
        >
          {/* Decorative wooden corner pins */}
          <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />
          <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />
          <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />

          <span className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#7b1f15] bg-gradient-to-br from-[#c93d2d] via-[#b33022] to-[#8f2116] text-xl font-extrabold text-[#fff4db] shadow-[inset_0_1px_0_rgba(255,235,205,0.45),0_3px_6px_rgba(43,29,20,0.3)] transition-transform duration-200 group-hover:-rotate-3">
            春
          </span>
          <span className="inline-flex items-center justify-center rounded border-[1.5px] border-[#b33022] bg-[#f7ebd1]/90 px-1 py-1 text-[11px] leading-none font-extrabold text-[#b33022] shadow-2xs [writing-mode:vertical-rl]">
            春風
          </span>
        </Link>

        {/* Hanging Cord Divider */}
        <div className="mx-auto flex w-4/5 items-center justify-between px-2">
          <span className="h-2.5 w-0 border-l-2 border-dashed border-[#6b4f39]" />
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#5e4124]/80 uppercase">
            Trúc Giản
          </span>
          <span className="h-2.5 w-0 border-l-2 border-dashed border-[#6b4f39]" />
        </div>

        {/* Main Navigation Bamboo Slips */}
        <nav aria-label="Điều hướng chính" className="space-y-1.5">
          {UPPER_BAMBOO_ITEMS.map(renderBambooSlip)}

          {isAdmin &&
            renderBambooSlip({
              href: "/admin/users",
              label: "Quản trị",
              kanji: "管",
              icon: Shield,
              prefixes: ["/admin"],
            })}
        </nav>
      </div>

      {/* Scholar Pro Scroll Banner + Bottom Bamboo Slips */}
      <div className="relative z-10 mt-3 space-y-2.5">
        {isPro ? (
          <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#b33022]/65 bg-gradient-to-br from-[#fdf5dc] via-[#f4e0a8] to-[#e4c375] p-2.5 text-[#1a0f08] shadow-[inset_0_1px_0_rgba(255,253,246,0.8),0_6px_14px_-6px_rgba(43,29,20,0.3)]">
            <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#8c6534]/70" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#8c6534]/70" />
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-wider text-[#b33022] uppercase">
                <Crown className="h-3 w-3" /> Haru Pro
              </span>
              <CarvedSealStamp kanji="王" tone="vermilion" size="xs" />
            </div>
            <div className="mt-0.5 text-xs font-extrabold leading-snug text-[#1a0f08]">
              Đặc quyền Pro đang bật
            </div>
            <p className="mt-0.5 text-[10px] leading-snug text-[#5d3d1b]">
              Đã mở khóa lộ trình N5 → N1, 2.161 Kanji &amp; Haru AI 3D.
            </p>
            <Link
              href="/pricing"
              onClick={() => setMobileMenu(false)}
              className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#8c6534] bg-[#fdf9ee] py-1.5 text-[11px] font-extrabold text-[#2b1d14] shadow-2xs transition hover:bg-[#f2e2b8]"
            >
              Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#b99b63] bg-gradient-to-br from-[#342216] via-[#26180f] to-[#1a0f08] p-2.5 text-[#fff9eb] shadow-[inset_0_1px_0_rgba(255,235,190,0.22),0_8px_18px_-6px_rgba(26,15,8,0.45)]">
            <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#d4b776]/75" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#d4b776]/75" />
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-wider text-[#f4cf88] uppercase">
                <Crown className="h-3 w-3" /> Đặc quyền Pro
              </span>
              <span className="rounded border border-[#f5d7a3]/40 bg-[#b33022] px-1.5 py-0.5 text-[9px] leading-none font-black text-[#fff9eb]">
                VIP
              </span>
            </div>
            <div className="mt-0.5 text-xs font-extrabold leading-snug text-[#fff9eb]">
              Nâng cấp Haru Pro
            </div>
            <p className="mt-0.5 text-[10px] leading-snug text-[#e6d6b0]/85">
              Mở trọn lộ trình N5 → N1, Voice AI &amp; 95 đề JLPT.
            </p>
            <Link
              href="/pricing"
              onClick={() => setMobileMenu(false)}
              className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#7b1f15] bg-gradient-to-b from-[#eed08c] to-[#d6ae5c] py-1.5 text-[11px] font-black text-[#1a0f08] shadow-xs transition hover:brightness-105"
            >
              Nâng cấp ngay <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        )}

        <div className="space-y-1.5 border-t border-[#9d773e]/45 pt-2.5">
          {LOWER_BAMBOO_ITEMS.map(renderBambooSlip)}
        </div>
      </div>
    </div>
  );

  const userInitial = (session?.user?.name || "H").trim().charAt(0).toUpperCase();

  return (
    <div className="flex min-h-screen text-[#2b1d14]">
      {/* Desktop Persistent Hanging Bamboo Scroll Sidebar */}
      <aside className="relative z-40 hidden w-[228px] shrink-0 lg:block">
        <div className="fixed top-0 left-0 z-40 h-screen w-[228px] overflow-y-auto border-r-2 border-[#8c6534] shadow-[4px_0_18px_-4px_rgba(43,29,20,0.22)]">
          {renderBambooSidebar()}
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
            {renderBambooSidebar()}
          </div>
        </div>
      )}

      {/* Main Scholar Study Room Content Column */}
      <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip">
        <ScholarStudyInkWashBackdrop />

        {/* Antique Top Bar */}
        <header className="sticky top-0 z-30 flex h-15 items-center justify-between gap-2 border-b border-[#c9b385]/85 bg-[#f7f2e5]/92 px-3 backdrop-blur-md sm:h-[68px] sm:gap-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              aria-label="Mở menu"
              className="bamboo-slat flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#2b1d14] transition hover:border-[#8c6534] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Bamboo-Tube Search Bar */}
            <form
              onSubmit={handleSearch}
              className="relative flex min-w-0 flex-1 items-center sm:max-w-md"
            >
              {/* Left & right bamboo tube end caps + hemp wraps on >= sm */}
              <div className="bamboo-tube-grain relative flex h-10 w-full items-center rounded-2xl px-1.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none mr-1.5 hidden h-6 w-1 rounded-full border-x border-[#6b4f39]/60 bg-[#b89253] sm:block"
                />
                <Search className="pointer-events-none ml-1.5 h-4 w-4 shrink-0 text-[#6b4f39]" />
                <input
                  ref={searchInputRef}
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Tìm từ vựng, ngữ pháp, kanji..."
                  className="h-full min-w-0 flex-1 bg-transparent px-2 text-base font-medium text-[#2b1d14] placeholder:text-xs placeholder:text-[#7c5d41] focus:outline-none sm:text-sm sm:placeholder:text-sm"
                />
                <span className="pointer-events-none hidden shrink-0 rounded border border-[#a88548] bg-[#f7f2e5]/90 px-1.5 py-0.5 text-[10px] font-bold text-[#6b4f39] sm:inline-block">
                  ⌘K
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none ml-1.5 hidden h-6 w-1 rounded-full border-x border-[#6b4f39]/60 bg-[#b89253] sm:block"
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

            {/* Antique Bronze Bell */}
            <Link
              href="/flashcard"
              title="Thẻ Flashcard & Luyện nghe"
              aria-label="Thẻ Flashcard và Luyện nghe"
              className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-[#cbb78c] bg-[#f5ebd2]/80 transition hover:border-[#8c6534] hover:bg-[#ebd7a8]"
            >
              <BronzeBellIcon className="h-5 w-5" />
            </Link>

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
                        onClick={() => signOut({ callbackUrl: "/" })}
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

        <footer className="relative z-10 border-t border-[#c9b385]/80 bg-[#f1e7cf]/75 px-3.5 py-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-xs text-[#6b4f39] sm:px-6 lg:px-8 lg:py-4 lg:pb-5">
          <div className="mx-auto flex max-w-[1600px] flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-semibold text-[#6b4f39]">
              © 2026 Haru Japanese · Tự học tiếng Nhật JLPT N5 → N1
            </p>
            <nav
              aria-label="Liên kết pháp lý và thông tin"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold text-[#2a543d]"
            >
              <Link href="/about" className="hover:text-[#b33022] hover:underline">
                Giới thiệu
              </Link>
              <Link href="/contact" className="hover:text-[#b33022] hover:underline">
                Liên hệ
              </Link>
              <Link href="/privacy" className="hover:text-[#b33022] hover:underline">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="hover:text-[#b33022] hover:underline">
                Điều khoản sử dụng
              </Link>
            </nav>
          </div>
        </footer>
      </div>

      {/* Mobile Flat Bamboo Bottom Navigation Dock (Responsive 390x844) */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t-2 border-[#a88548] bg-gradient-to-b from-[#f3e7c7] to-[#e4cd93] px-1 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-6px_rgba(43,29,20,0.22)] lg:hidden"
      >
        {UPPER_BAMBOO_ITEMS.slice(0, 5).map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 text-[10px] transition",
                active
                  ? "bg-[#d4b776]/60 font-extrabold text-[#b33022] ring-1 ring-[#b33022]/40"
                  : "font-semibold text-[#4e3622]",
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-[#b33022]" : "text-[#5c4028]",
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
