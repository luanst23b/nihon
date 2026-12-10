"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  Crown,
  FileText,
  Flame,
  GitBranch,
  Headphones,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Menu,
  PenTool,
  Search,
  Shield,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import { apiGet } from "@/lib/api-client";
import { getQueuedSrsReviews } from "@/lib/offline-sync";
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
      <div className="fixed right-3.5 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex items-center gap-2 rounded-2xl border border-[#cfe0cb] bg-white px-3.5 py-2.5 text-xs font-bold text-[#2b5d44] shadow-xl lg:right-5 lg:bottom-5">
        <Sparkles className="h-4 w-4 animate-pulse text-[#2b5d44]" />
        Đang mở Haru AI Sensei...
      </div>
    ),
  },
);

const SIDEBAR_ITEMS = [
  {
    href: "/",
    label: "Tổng quan",
    kanji: "春",
    icon: LayoutGrid,
    matchExact: true,
    iconBg: "from-[#2d6a4c] to-[#1b4732]",
    activeRow: "bg-[#e7f2ea] text-[#1a4932] ring-1 ring-[#26563e]/20",
    hoverRow: "hover:bg-[#edf5ef]",
    stripe: "from-[#2d6a4c] to-[#4ca176]",
    kanjiTag: "bg-[#d8ebde] text-[#1c4a33]",
    mobileActivePill: "bg-[#e3ede1]",
    mobileActiveText: "text-[#1b4a33]",
  },
  {
    href: "/courses",
    label: "Lộ trình học",
    kanji: "道",
    icon: GitBranch,
    prefixes: ["/courses", "/lessons"],
    iconBg: "from-[#ec4899] to-[#be185d]",
    activeRow: "bg-[#fdf0f6] text-[#9d174d] ring-1 ring-[#db2777]/25",
    hoverRow: "hover:bg-[#fdf4f8]",
    stripe: "from-[#f43f5e] to-[#be185d]",
    kanjiTag: "bg-[#fce0ee] text-[#9d174d]",
    mobileActivePill: "bg-[#fce7f3]",
    mobileActiveText: "text-[#be185d]",
  },
  {
    href: "/vocabulary",
    label: "Từ vựng",
    kanji: "単",
    icon: FileText,
    prefixes: ["/vocabulary"],
    iconBg: "from-[#f59e0b] to-[#d97706]",
    activeRow: "bg-[#fef6e5] text-[#9a4a06] ring-1 ring-[#d97706]/25",
    hoverRow: "hover:bg-[#fefaf0]",
    stripe: "from-[#f59e0b] to-[#c2410c]",
    kanjiTag: "bg-[#fdeac2] text-[#9a4a06]",
    mobileActivePill: "bg-[#fef3c7]",
    mobileActiveText: "text-[#b45309]",
  },
  {
    href: "/kanji",
    label: "Kanji 3D",
    kanji: "漢",
    icon: PenTool,
    prefixes: ["/kanji"],
    iconBg: "from-[#ef4444] to-[#b91c1c]",
    activeRow: "bg-[#fef1ef] text-[#991b1b] ring-1 ring-[#dc2626]/25",
    hoverRow: "hover:bg-[#fef4f2]",
    stripe: "from-[#ef4444] to-[#b91c1c]",
    kanjiTag: "bg-[#fee0dc] text-[#991b1b]",
    mobileActivePill: "bg-[#fee2e2]",
    mobileActiveText: "text-[#b91c1c]",
  },
  {
    href: "/grammar",
    label: "Ngữ pháp",
    kanji: "文",
    icon: BookOpen,
    prefixes: ["/grammar"],
    iconBg: "from-[#3b82f6] to-[#1d4ed8]",
    activeRow: "bg-[#eff4ff] text-[#1e40af] ring-1 ring-[#2563eb]/25",
    hoverRow: "hover:bg-[#f4f7ff]",
    stripe: "from-[#3b82f6] to-[#1d4ed8]",
    kanjiTag: "bg-[#dbeafe] text-[#1e40af]",
    mobileActivePill: "bg-[#dbeafe]",
    mobileActiveText: "text-[#1d4ed8]",
  },
  {
    href: "/flashcard",
    label: "Luyện nghe & SRS",
    kanji: "聴",
    icon: Headphones,
    prefixes: ["/flashcard"],
    iconBg: "from-[#14b8a6] to-[#0f766e]",
    activeRow: "bg-[#eafbf8] text-[#0f5952] ring-1 ring-[#0d9488]/25",
    hoverRow: "hover:bg-[#f0fcf9]",
    stripe: "from-[#14b8a6] to-[#0f766e]",
    kanjiTag: "bg-[#ccfbf1] text-[#0f5952]",
    mobileActivePill: "bg-[#ccfbf1]",
    mobileActiveText: "text-[#0f766e]",
  },
  {
    href: "/jlpt/N5",
    label: "Luyện thi JLPT",
    kanji: "試",
    icon: Sparkles,
    prefixes: ["/jlpt", "/quiz"],
    iconBg: "from-[#8b5cf6] to-[#6d28d9]",
    activeRow: "bg-[#f4f0ff] text-[#5b21b6] ring-1 ring-[#7c3aed]/25",
    hoverRow: "hover:bg-[#f7f4ff]",
    stripe: "from-[#8b5cf6] to-[#6d28d9]",
    kanjiTag: "bg-[#ede9fe] text-[#5b21b6]",
    mobileActivePill: "bg-[#ede9fe]",
    mobileActiveText: "text-[#6d28d9]",
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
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

  const streakDays = progressRes?.data?.streakDays ?? (session?.user ? 5 : 0);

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

  const isActive = (item: (typeof SIDEBAR_ITEMS)[number]) => {
    if (item.matchExact) return pathname === item.href;
    return item.prefixes?.some((p) => pathname.startsWith(p)) ?? false;
  };

  const renderSidebarContent = (expanded: boolean) => (
    <div
      className={cn(
        "flex h-full flex-col justify-between bg-[#fbfaf7]/95 py-5 backdrop-blur-xl transition-all duration-200",
        expanded ? "px-4" : "px-2.5",
      )}
    >
      <div className="space-y-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileMenu(false)}
          title="Haru Japanese"
          className={cn(
            "group flex items-center px-1",
            expanded ? "gap-3" : "justify-center",
          )}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#f3d8a3]/50 bg-gradient-to-br from-[#c5422d] via-[#b83b27] to-[#982d1c] text-lg font-extrabold text-[#fffcf4] shadow-[0_6px_16px_-6px_rgba(197,66,45,0.55)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
            春
          </span>
          {expanded && (
            <div className="min-w-0 leading-none">
              <div className="flex items-center gap-1.5">
                <span className="block truncate text-xl font-bold tracking-tight text-[#1a231c]">
                  haru
                </span>
                <span className="rounded-full bg-[#e9f0e7] px-1.5 py-0.5 text-[9px] font-bold text-[#26563e]">
                  JP
                </span>
              </div>
              <span className="mt-1 block truncate text-[9px] font-semibold tracking-widest text-[#767e77] uppercase">
                MỖI NGÀY MỘT CHÚT NHẬT
              </span>
            </div>
          )}
        </Link>

        {/* Nav Section */}
        <div className="space-y-1.5">
          {expanded ? (
            <div className="px-3 text-[10px] font-bold tracking-wider text-[#8c938c] uppercase">
              Không gian học tập
            </div>
          ) : (
            <div className="mx-auto h-px w-6 bg-[#e4dfd1]" />
          )}
          <nav className="space-y-1.5">
            {SIDEBAR_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenu(false)}
                  title={!expanded ? item.label : undefined}
                  className={cn(
                    "group relative flex items-center rounded-xl py-2 text-sm font-semibold whitespace-nowrap transition-all duration-150",
                    expanded ? "justify-between px-2.5" : "justify-center px-0",
                    active
                      ? cn("font-bold shadow-2xs", item.activeRow)
                      : cn("text-[#424b44] hover:text-[#18211a]", item.hoverRow),
                  )}
                >
                  {active && expanded && (
                    <span
                      className={cn(
                        "absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-gradient-to-b",
                        item.stripe,
                      )}
                    />
                  )}
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-3",
                        item.iconBg,
                        active && "ring-2 ring-white/80 shadow-md",
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                    </span>
                    {expanded && <span className="truncate">{item.label}</span>}
                  </span>
                  {expanded && (
                    <span
                      className={cn(
                        "ml-1.5 shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-extrabold transition",
                        active
                          ? item.kanjiTag
                          : "bg-[#f0ede3] text-[#7a827b] group-hover:bg-white",
                      )}
                    >
                      {item.kanji}
                    </span>
                  )}
                </Link>
              );
            })}

            <Link
              href="/pricing"
              onClick={() => setMobileMenu(false)}
              title={!expanded ? "Haru Pro" : undefined}
              className={cn(
                "group relative flex items-center rounded-xl py-2 text-sm font-semibold whitespace-nowrap transition-all duration-150",
                expanded ? "justify-between px-2.5" : "justify-center px-0",
                pathname === "/pricing"
                  ? "bg-[#fef7e4] font-bold text-[#92400e] ring-1 ring-[#d97706]/25 shadow-2xs"
                  : "text-[#424b44] hover:bg-[#fefaf0] hover:text-[#18211a]",
              )}
            >
              {pathname === "/pricing" && expanded && (
                <span className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#f59e0b] to-[#b45309]" />
              )}
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#b45309] text-white shadow-sm transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-3",
                    pathname === "/pricing" && "ring-2 ring-white/80 shadow-md",
                  )}
                >
                  <Crown className="h-4 w-4 shrink-0" />
                </span>
                {expanded && <span className="truncate">Haru Pro</span>}
              </span>
              {expanded && (
                <span className="ml-1.5 shrink-0 rounded-md bg-[#fdeac2] px-1.5 py-0.5 text-[10px] font-extrabold text-[#9a4a06]">
                  PRO
                </span>
              )}
            </Link>

            {isAdmin && (
              <Link
                href="/admin/users"
                onClick={() => setMobileMenu(false)}
                title={!expanded ? "Quản trị Admin" : undefined}
                className={cn(
                  "flex items-center rounded-xl py-2.5 text-sm font-medium whitespace-nowrap transition",
                  expanded ? "gap-3 px-3" : "justify-center px-0",
                  pathname.startsWith("/admin")
                    ? "bg-[#e7efe5] font-semibold text-[#24533c]"
                    : "text-[#24533c] hover:bg-[#e7efe5]/60",
                )}
              >
                <Shield className="h-4 w-4 shrink-0 text-[#24533c]" />
                {expanded && <span className="truncate">Quản trị Admin</span>}
              </Link>
            )}
          </nav>
        </div>

        {/* Bottom Promo Card (shown only when expanded to avoid duplicate collapsed badge) */}
        {expanded &&
          (isPro ? (
            <div className="relative overflow-hidden rounded-2xl border border-[#cfe0cb] bg-gradient-to-br from-[#ecf4ea] via-[#f7faf6] to-[#faf6ea] p-4 shadow-xs">
              <div className="text-[10px] font-bold tracking-wider text-[#26563e] uppercase">
                HARU PRO ĐANG HOẠT ĐỘNG
              </div>
              <div className="mt-1 text-sm font-bold text-[#1a231c]">
                Trọn vẹn hành trình.
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#526053]">
                Đã mở khóa toàn bộ 80 bài N5 → N1, 1.116 Kanji &amp; Đối thoại AI.
              </p>
              <Link
                href="/pricing"
                onClick={() => setMobileMenu(false)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2 text-xs font-semibold text-[#26563e] shadow-xs transition hover:bg-[#f7f5ee]"
              >
                Quản lý gói <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1f4934] via-[#285a41] to-[#326b4e] p-4 text-white shadow-[0_10px_24px_-10px_rgba(31,73,52,0.5)]">
              <div className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full bg-white/10 blur-xl" />
              <div className="text-[10px] font-bold tracking-wider text-white/75 uppercase">
                HỌC KHÔNG GIỚI HẠN
              </div>
              <div className="mt-1 text-sm font-bold">
                Tiến xa cùng Haru Pro
              </div>
              <p className="mt-1 text-xs leading-relaxed text-white/80">
                Mở khóa trọn bộ 80 bài N5 → N1, luyện nghe AI &amp; 89 đề JLPT.
              </p>
              <Link
                href="/pricing"
                onClick={() => setMobileMenu(false)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-white py-2 text-xs font-semibold text-[#1a231c] shadow-xs transition hover:bg-[#f4efe2]"
              >
                Nâng cấp ngay <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
      </div>

      {/* Sidebar Footer */}
      <div className="space-y-2 border-t border-[#e4dfd1] pt-4 text-xs text-[#767e77]">
        <Link
          href="/grammar/practice"
          onClick={() => setMobileMenu(false)}
          title={!expanded ? "Bài tập & hỗ trợ" : undefined}
          className={cn(
            "flex items-center rounded-lg py-1.5 transition hover:bg-[#f0ede3] hover:text-[#1a231c]",
            expanded ? "gap-2 px-2" : "justify-center px-0",
          )}
        >
          <HelpCircle className="h-3.5 w-3.5 shrink-0" />
          {expanded && <span className="truncate">Bài tập & hỗ trợ</span>}
        </Link>
        {expanded && (
          <div className="flex items-center justify-between px-2 text-[11px] text-[#969c96]">
            <span>© 2026 Haru JP</span>
            <Link href="/terms" onClick={() => setMobileMenu(false)} className="hover:text-[#26563e] hover:underline">
              Điều khoản
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  const userInitial = (session?.user?.name || "H").trim().charAt(0).toUpperCase();

  return (
    <div className="flex min-h-screen text-[#1a231c]">
      {/* Desktop Auto-Collapse Sidebar (expands on hover without shifting layout) */}
      <aside className="relative z-40 hidden w-[68px] shrink-0 lg:block">
        <div
          onMouseEnter={() => setSidebarHovered(true)}
          onMouseLeave={() => setSidebarHovered(false)}
          className={cn(
            "fixed top-0 left-0 z-40 h-screen overflow-y-auto border-r border-[#e4dfd1]/90 bg-[#fbfaf7]/95 backdrop-blur-xl transition-all duration-200 ease-out",
            sidebarHovered
              ? "w-62 shadow-[16px_0_40px_-10px_rgba(24,58,41,0.16)]"
              : "w-[68px]",
          )}
        >
          {renderSidebarContent(sidebarHovered)}
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/35 backdrop-blur-xs"
            onClick={() => setMobileMenu(false)}
          />
          <div className="relative z-10 w-68 max-w-[82vw] border-r border-[#e4dfd1] bg-[#fbfaf7] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenu(false)}
              aria-label="Đóng menu"
              className="absolute top-4 right-3 rounded-lg p-1.5 text-[#586059] hover:bg-[#f0ede3]"
            >
              <X className="h-5 w-5" />
            </button>
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip">
        {/* Ambient Japanese Studio Framing on Outer Desktop Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 right-0 left-[68px] z-0 hidden overflow-hidden lg:block"
        >
          {/* Left Washi Edge Accent */}
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#2b5d44]/[0.045] blur-3xl" />
          <div
            className="absolute top-28 left-3 hidden select-none text-[13px] font-semibold tracking-[0.55em] text-[#2b5d44]/[0.09] 2xl:block"
            style={{ writingMode: "vertical-rl" }}
          >
            毎日、少しずつ・一歩ずつ
          </div>
          <svg
            className="absolute bottom-14 left-2 h-36 w-36 text-[#2b5d44]/[0.055]"
            viewBox="0 0 160 160"
            fill="none"
          >
            <circle cx="80" cy="80" r="68" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="80" cy="80" r="46" stroke="currentColor" strokeWidth="1" />
            <path d="M24 114 C52 88, 108 88, 136 114" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          {/* Right Sakura & Horizon Edge Accent */}
          <div className="absolute top-24 -right-20 h-96 w-96 rounded-full bg-[#d4922a]/[0.055] blur-3xl" />
          <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-[#df8c96]/[0.05] blur-3xl" />
          <div
            className="absolute top-32 right-3 hidden select-none text-[13px] font-semibold tracking-[0.55em] text-[#9b7022]/[0.09] 2xl:block"
            style={{ writingMode: "vertical-rl" }}
          >
            春・日本語の旅・Ｎ５とＮ４
          </div>
          <svg
            className="absolute top-24 right-4 h-28 w-28 text-[#d97c87]/[0.14]"
            viewBox="0 0 120 120"
            fill="currentColor"
          >
            <path d="M58 18c4 8 2 16-4 20-4-6-4-14 4-20zM86 38c-7 5-15 3-20-3 6-5 14-4 20 3zM78 72c-8-2-13-9-11-17 7 1 13 8 11 17zM36 68c1-8 7-14 15-15 1 8-6 14-15 15zM30 34c8-2 15 3 17 11-8 2-15-3-17-11z" />
            <circle cx="58" cy="48" r="4" opacity="0.6" />
          </svg>
        </div>

        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-[#e4dfd1]/85 bg-[#f6f4ed]/85 px-3 backdrop-blur-xl sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              aria-label="Mở menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#1a231c] transition hover:bg-[#ebe7db] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <form
              onSubmit={handleSearch}
              className="relative min-w-0 flex-1 sm:max-w-md"
            >
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#858d85]" />
              <input
                ref={searchInputRef}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Tìm từ vựng, ngữ pháp, kanji..."
                className="h-10 w-full rounded-2xl border border-[#e2ddd0] bg-white/95 pr-3 pl-9.5 text-base text-[#1a231c] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] transition placeholder:text-xs placeholder:text-[#858d85] focus:border-[#26563e] focus:bg-white focus:shadow-[0_0_0_3px_rgba(38,86,62,0.12)] focus:outline-none sm:pr-12 sm:text-sm sm:placeholder:text-sm"
              />
              <span className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border border-[#e4dfd1] bg-[#f6f4ed] px-1.5 py-0.5 text-[10px] font-semibold text-[#7b837b] sm:inline-block">
                ⌘K
              </span>
            </form>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {(isOffline || queuedCount > 0) && (
              <Link
                href="/flashcard"
                title="Chế độ Offline PWA & đồng bộ thẻ SRS"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 shadow-2xs"
              >
                <WifiOff className="h-3.5 w-3.5" />
                {isOffline ? "Ngoại tuyến" : "Chờ đồng bộ"}
                {queuedCount > 0 ? ` (${queuedCount})` : ""}
              </Link>
            )}
            <Link
              href="/dashboard"
              prefetch={false}
              className="hidden items-center gap-1.5 rounded-full border border-[#f2dec0] bg-gradient-to-r from-[#fff8ec] to-[#fef1d8] px-3 py-1.5 text-xs font-bold text-[#ad621f] shadow-2xs transition hover:border-[#e6c592] md:inline-flex"
            >
              <Flame className="h-3.5 w-3.5 text-[#df741c]" />
              {streakDays} ngày liên tiếp
            </Link>

            <Link
              href="/flashcard"
              title="Thẻ Flashcard & Luyện nghe"
              aria-label="Thẻ Flashcard và Luyện nghe"
              className="inline-flex h-9.5 w-9.5 items-center justify-center rounded-full border border-transparent text-[#545d55] transition hover:border-[#e2ddd0] hover:bg-white"
            >
              <Bell className="h-4.5 w-4.5" />
            </Link>

            {session?.user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenu((p) => !p)}
                  className="flex items-center gap-2 rounded-full border border-[#e2ddd0] bg-white/90 py-1 pr-2.5 pl-1 text-xs font-semibold text-[#1a231c] shadow-2xs transition hover:border-[#c6d3c4] hover:bg-white cursor-pointer"
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white",
                      isPro
                        ? "bg-gradient-to-br from-[#2b5d44] to-[#1e4632] ring-2 ring-[#e5d5b0]"
                        : "bg-[#6c756d]",
                    )}
                  >
                    {userInitial}
                  </span>
                  <span className="max-w-[90px] truncate sm:max-w-[165px]">
                    {isAdmin
                      ? `Admin · ${session.user.name || "Quản trị"}`
                      : isPro
                        ? `Pro · ${session.user.name || "Bạn"}`
                        : `${session.user.name || "Học viên"}`}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7a827b]" />
                </button>

                {accountMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setAccountMenu(false)}
                    />
                    <div
                      onMouseLeave={() => setAccountMenu(false)}
                      className="absolute right-0 z-40 mt-2 w-56 rounded-2xl border border-[#e4dfd1] bg-white/98 p-1.5 shadow-[0_14px_34px_-10px_rgba(24,58,41,0.2)] backdrop-blur-xl"
                    >
                      <Link
                        href="/dashboard"
                        prefetch={false}
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-medium text-[#1a231c] hover:bg-[#f2efe6]"
                      >
                        Dashboard tiến độ
                      </Link>
                      <Link
                        href="/settings"
                        prefetch={false}
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-medium text-[#1a231c] hover:bg-[#f2efe6]"
                      >
                        Cài đặt hồ sơ
                      </Link>
                      <Link
                        href="/pricing"
                        onClick={() => setAccountMenu(false)}
                        className="block rounded-xl px-3 py-2 text-xs font-medium text-[#966a1d] hover:bg-[#f6efdd]/70"
                      >
                        {isPro ? "Quản lý Haru Pro" : "Nâng cấp Haru Pro"}
                      </Link>
                      {session.user.role === "ADMIN" && (
                        <Link
                          href="/admin/lessons"
                          onClick={() => setAccountMenu(false)}
                          className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#26563e] hover:bg-[#e7efe5]"
                        >
                          <Shield className="h-3.5 w-3.5" />
                          Quản trị Admin
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="mt-1 flex w-full items-center gap-1.5 rounded-xl border-t border-[#e6e4db] px-3 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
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
                className="flex items-center gap-1 rounded-full border border-[#d6e2d3] bg-[#e9f0e7] px-3 py-1.5 text-xs font-semibold text-[#26563e] transition hover:bg-[#dce8d9]"
              >
                <span className="hidden sm:inline">Đăng nhập / Tài khoản</span>
                <span className="sm:hidden">Đăng nhập</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </header>

        <main className="relative z-10 mx-auto w-full max-w-[1720px] flex-1 px-3.5 pt-4 pb-6 sm:px-6 sm:py-7 lg:px-8 lg:pb-8 xl:px-10">
          <div key={pathname} className="animate-page-enter">
            {children}
          </div>
        </main>

        <footer className="relative z-10 border-t border-[#e5dfd2]/80 bg-[#fbfaf7]/75 px-3.5 py-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-xs text-[#5b655c] sm:px-6 lg:px-8 lg:py-4 lg:pb-5 xl:px-10">
          <div className="mx-auto flex max-w-[1720px] flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-medium text-[#647065]">
              © 2026 Haru Japanese · Tự học tiếng Nhật JLPT N5 → N1
            </p>
            <nav
              aria-label="Liên kết pháp lý và thông tin"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-[#26563e]"
            >
              <Link href="/about" className="hover:underline">
                Giới thiệu
              </Link>
              <Link href="/contact" className="hover:underline">
                Liên hệ
              </Link>
              <Link href="/privacy" className="hover:underline">
                Chính sách bảo mật
              </Link>
              <Link href="/terms" className="hover:underline">
                Điều khoản sử dụng
              </Link>
            </nav>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#e4dfd1]/90 bg-[#fbfaf7]/92 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(24,58,41,0.16)] backdrop-blur-xl lg:hidden"
      >
        {SIDEBAR_ITEMS.slice(0, 5).map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1 text-[10px] font-semibold transition",
                active ? cn("font-bold", item.mobileActiveText) : "text-[#5b655c]",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition",
                  active ? item.mobileActivePill : "bg-transparent",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-2xs",
                    item.iconBg,
                    !active && "opacity-85",
                  )}
                >
                  <item.icon className="h-3.5 w-3.5" />
                </span>
              </span>
              <span className="max-w-full truncate px-1">
                {item.href === "/courses"
                  ? "Lộ trình"
                  : item.href === "/"
                    ? "Trang chủ"
                    : item.label}
              </span>
            </Link>
          );
        })}
      </nav>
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
          className="group fixed right-3.5 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 flex h-12.5 w-12.5 items-center justify-center rounded-full border border-emerald-200/60 bg-gradient-to-br from-[#23533b] via-[#2b5d44] to-[#1a3f2d] text-white shadow-[0_10px_24px_rgba(24,58,41,0.34)] transition duration-200 hover:-translate-y-0.5 hover:scale-108 hover:shadow-[0_14px_30px_rgba(24,58,41,0.45)] active:scale-95 sm:h-13 sm:w-13 lg:right-5 lg:bottom-5 cursor-pointer"
        >
          <span className="text-base font-extrabold tracking-tight text-emerald-50">
            春
          </span>
          <Sparkles className="ml-0.5 h-3.5 w-3.5 text-emerald-200" />
          <span className="absolute top-0.5 right-0.5 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#1d4431] bg-emerald-400" />
          </span>
        </button>
      )}
    </div>
  );
}

