"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookText,
  Bot,
  ClipboardCheck,
  Crown,
  Film,
  Gamepad2,
  GraduationCap,
  Headphones,
  HelpCircle,
  Home,
  PenTool,
  Search,
  Settings,
  Shield,
  Split,
} from "lucide-react";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { cn } from "@/lib/utils";

export interface BambooNavItem {
  href: string;
  label: string;
  mobileLabel?: string;
  hint?: string;
  kanji: string;
  icon: typeof Home;
  matchExact?: boolean;
  prefixes?: string[];
  prefetch?: boolean;
}

export const BAMBOO_NAV_GROUPS: {
  id: string;
  kanji: string;
  title: string;
  items: BambooNavItem[];
}[] = [
  {
    id: "core",
    kanji: "道",
    title: "Lộ trình & Đọc hiểu",
    items: [
      {
        href: "/",
        label: "Trang chủ",
        mobileLabel: "Trang chủ",
        hint: "Tổng quan & lộ trình",
        kanji: "春",
        icon: Home,
        matchExact: true,
      },
      {
        href: "/courses",
        label: "Học tập",
        mobileLabel: "Học tập",
        hint: "80 bài N5 → N1",
        kanji: "学",
        icon: GraduationCap,
        prefixes: ["/courses", "/lessons", "/dashboard"],
      },
      {
        href: "/reading",
        label: "Đọc & Dịch",
        mobileLabel: "Đọc hiểu",
        hint: "50 trường văn · 350 câu dịch",
        kanji: "読",
        icon: BookText,
        prefixes: ["/reading"],
      },
      {
        href: "/jlpt/N5",
        label: "Đề thi",
        mobileLabel: "Đề thi",
        hint: "Thi thử & IRT CAT",
        kanji: "試",
        icon: ClipboardCheck,
        prefixes: ["/jlpt", "/quiz"],
      },
    ],
  },
  {
    id: "studio",
    kanji: "鍛",
    title: "Công cụ Chuyên sâu",
    items: [
      {
        href: "/search",
        label: "Tra cứu",
        mobileLabel: "Tra cứu",
        hint: "Từ vựng, tách thể & ngữ pháp",
        kanji: "探",
        icon: Search,
        prefixes: ["/search"],
      },
      {
        href: "/kanji",
        label: "Kanji",
        mobileLabel: "Kanji",
        hint: "2.161 chữ & 58 bộ thủ",
        kanji: "漢",
        icon: PenTool,
        prefixes: ["/kanji"],
      },
      {
        href: "/conjugation",
        label: "Chia thể",
        mobileLabel: "Chia thể",
        hint: "14 dạng & kính ngữ",
        kanji: "変",
        icon: Split,
        prefixes: ["/conjugation"],
      },
      {
        href: "/video",
        label: "Xem Video",
        mobileLabel: "Video",
        hint: "50 tập hội thoại song ngữ",
        kanji: "映",
        icon: Film,
        prefixes: ["/video"],
      },
    ],
  },
  {
    id: "practice",
    kanji: "遊",
    title: "Thực hành & Gia sư AI",
    items: [
      {
        href: "/ai-tutor",
        label: "AI Tutor",
        mobileLabel: "AI Tutor",
        hint: "Nói Live 1-1 & sửa phát âm",
        kanji: "師",
        icon: Bot,
        prefixes: ["/ai-tutor"],
      },
      {
        href: "/flashcard",
        label: "Flashcard & Nghe",
        mobileLabel: "Flashcard",
        hint: "Ôn tập FSRS & chính tả",
        kanji: "復",
        icon: Headphones,
        prefixes: ["/flashcard"],
      },
      {
        href: "/games",
        label: "Game học",
        mobileLabel: "Trò chơi",
        hint: "8 mini-game · 4 đấu trường 3D",
        kanji: "遊",
        icon: Gamepad2,
        prefixes: ["/games"],
      },
      {
        href: "/pricing",
        label: "Haru Pro",
        mobileLabel: "Gói Pro",
        hint: "Mở trọn bộ N5 → N1",
        kanji: "王",
        icon: Crown,
        prefixes: ["/pricing"],
      },
    ],
  },
];

export const UPPER_BAMBOO_ITEMS: BambooNavItem[] = [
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
    href: "/search",
    label: "Tra cứu",
    mobileLabel: "Tra cứu",
    kanji: "探",
    icon: Search,
    prefixes: ["/search"],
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
    href: "/conjugation",
    label: "Chia thể",
    mobileLabel: "Chia thể",
    kanji: "変",
    icon: Split,
    prefixes: ["/conjugation"],
  },
  {
    href: "/video",
    label: "Xem Video",
    mobileLabel: "Video",
    kanji: "映",
    icon: Film,
    prefixes: ["/video"],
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
    href: "/ai-tutor",
    label: "AI Tutor",
    mobileLabel: "AI Tutor",
    kanji: "師",
    icon: Bot,
    prefixes: ["/ai-tutor"],
  },
  {
    href: "/games",
    label: "Game học",
    mobileLabel: "Trò chơi",
    kanji: "遊",
    icon: Gamepad2,
    prefixes: ["/games"],
  },
  {
    href: "/flashcard",
    label: "Flashcard & Nghe",
    mobileLabel: "Flashcard",
    kanji: "復",
    icon: Headphones,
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

export const LOWER_BAMBOO_ITEMS: BambooNavItem[] = [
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

export function isBambooNavItemActive(
  item: BambooNavItem,
  currentPath: string,
): boolean {
  if (item.matchExact) return currentPath === item.href;
  return item.prefixes?.some((p) => currentPath.startsWith(p)) ?? false;
}

export function BambooSidebarContent({
  pathname,
  isAdmin = false,
  isPro = false,
  userJlptLevel = "N5",
  collapsed = false,
  isPreview = false,
  onNavigate,
}: {
  pathname: string;
  isAdmin?: boolean;
  isPro?: boolean;
  userJlptLevel?: string;
  collapsed?: boolean;
  isPreview?: boolean;
  onNavigate?: () => void;
}) {
  const resolveItem = (item: BambooNavItem): BambooNavItem =>
    item.href === "/jlpt/N5"
      ? { ...item, href: `/jlpt/${userJlptLevel || "N5"}` }
      : item;

  if (collapsed && !isPreview) {
    return (
      <div
        title="Nhấp vào thanh menu để mở"
        className="flex h-full w-full flex-col items-center justify-between border-r border-[#dfd8ca] bg-[#fffdf8]/86 px-2 py-3.5 text-[#3b434d] backdrop-blur-md select-none"
      >
        <div className="flex w-full flex-col items-center gap-2.5">
          {/* Compact Hanko Crest + Synced JLPT pill */}
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#d94136] to-[#ab261c] text-lg font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(176,43,32,0.42)] transition-transform duration-150 hover:scale-105">
              春
            </span>
            <span className="rounded-[4px] border border-[#165a44]/24 bg-[#e8f4ee] px-1.5 py-0.5 text-[9px] leading-none font-extrabold tracking-wide text-[#165a44]">
              {userJlptLevel}
            </span>
          </div>

          <nav
            aria-label="Thanh điều hướng thu gọn (nhấp để mở)"
            className="flex w-full flex-col items-center gap-2 pt-0.5"
          >
            {BAMBOO_NAV_GROUPS.map((group, gIdx) => (
              <div
                key={group.id}
                className={cn(
                  "flex w-full flex-col items-center gap-1",
                  gIdx > 0 && "border-t border-[#e5dfd2] pt-2",
                )}
              >
                {group.items.map((rawItem) => {
                  const item = resolveItem(rawItem);
                  const active = isBambooNavItemActive(item, pathname);
                  const isProSlip = item.href === "/pricing";
                  return (
                    <div
                      key={item.href}
                      aria-label={item.label}
                      className={cn(
                        "group/rail relative flex h-9.5 w-10.5 items-center justify-center rounded-xl border transition-all duration-150",
                        active
                          ? "border-[#c9372c]/28 bg-[#fdf2f1] text-[#b8291f] shadow-[0_2px_10px_-2px_rgba(184,41,31,0.18)]"
                          : isProSlip
                            ? "border-[#d8be89]/55 bg-[#fcf5e3] text-[#874e10]"
                            : "border-transparent text-[#4b5563] hover:border-[#dfd8ca] hover:bg-[#f5f0e6]/80 hover:text-[#141923]",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="haru-rail-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 460,
                            damping: 36,
                            mass: 0.75,
                          }}
                          aria-hidden="true"
                          style={{
                            backgroundColor: "var(--haru-route-accent, #c9372c)",
                            boxShadow: "0 0 10px var(--haru-route-glow, rgba(201,55,44,0.35))",
                          }}
                          className="absolute top-1.5 bottom-1.5 -left-1.5 w-[3.5px] rounded-full"
                        />
                      )}
                      <item.icon className="h-[17px] w-[17px] shrink-0" strokeWidth={2} />
                    </div>
                  );
                })}
              </div>
            ))}

            {isAdmin && (
              <div className="border-t border-[#e5dfd2] pt-2">
                <div
                  aria-label="Quản trị"
                  className={cn(
                    "flex h-9.5 w-10.5 items-center justify-center rounded-xl border transition-all",
                    pathname.startsWith("/admin")
                      ? "border-[#c9372c]/28 bg-[#fdf2f1] text-[#b8291f]"
                      : "border-transparent text-[#4b5563] hover:border-[#dfd8ca] hover:bg-[#f5f0e6]/80 hover:text-[#141923]",
                  )}
                >
                  <Shield className="h-[17px] w-[17px]" strokeWidth={2} />
                </div>
              </div>
            )}
          </nav>
        </div>

        {/* Bottom Compact Status & Settings */}
        <div className="flex w-full flex-col items-center gap-1.5 border-t border-[#e5dfd2] pt-2.5">
          <div
            aria-label={isPro ? "Haru Pro đang bật" : "Nâng cấp Haru Pro"}
            className={cn(
              "flex h-9 w-10.5 items-center justify-center rounded-xl border text-[10px] font-black",
              isPro
                ? "border-[#d8be89]/65 bg-[#fcf5e3] text-[#874e10]"
                : "border-[#dfd8ca] bg-[#f7f3ea] text-[#874e10]",
            )}
          >
            {isPro ? "PRO" : <Crown className="h-4 w-4" />}
          </div>
          <div
            aria-label="Cài đặt"
            className="flex h-8.5 w-10.5 items-center justify-center rounded-xl text-[#4b5563] transition hover:bg-[#f5f0e6]/80 hover:text-[#141923]"
          >
            <Settings className="h-4 w-4" />
          </div>
        </div>
      </div>
    );
  }

  const renderSlip = (rawItem: BambooNavItem) => {
    const resolvedItem = resolveItem(rawItem);
    const active = isBambooNavItemActive(resolvedItem, pathname);
    const isProSlip = resolvedItem.href === "/pricing";

    const rowBody = (
      <div
        className={cn(
          "group relative flex items-center justify-between gap-2 overflow-hidden rounded-xl border px-2.5 py-1 text-[12.5px] transition-all duration-150",
          active
            ? "border-[#ebc4be] bg-gradient-to-r from-[#fdf2f0] via-[#fffaf9] to-white font-semibold text-[#171c21] shadow-[0_2px_8px_-4px_rgba(201,55,44,0.22)]"
            : isProSlip
              ? "border-[#e5d5ad] bg-gradient-to-r from-[#faf3df] to-[#fffcf4] font-semibold text-[#7a5019] hover:border-[#cfa96b] hover:translate-x-0.5"
              : "border-transparent font-medium text-[#3f4750] hover:translate-x-0.5 hover:border-[#e6e0d4] hover:bg-white/90 hover:text-[#171c21]",
        )}
      >
        {active && (
          <motion.span
            layoutId="haru-drawer-indicator"
            transition={{
              type: "spring",
              stiffness: 440,
              damping: 34,
              mass: 0.78,
            }}
            aria-hidden="true"
            style={{
              backgroundColor: "var(--haru-route-accent, #c9372c)",
              boxShadow: "0 0 12px var(--haru-route-glow, rgba(201,55,44,0.3))",
            }}
            className="absolute inset-y-0 left-0 w-[3.5px] rounded-r-full"
          />
        )}
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn(
              "flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150",
              active
                ? "border-[#efc7c1] bg-[#fff5f3] text-[#c9372c]"
                : isProSlip
                  ? "border-[#e8d5a8] bg-white/80 text-[#c9372c]"
                  : "border-[#e8e2d5] bg-[#f7f4ec] text-[#1e6b52] group-hover:border-[#cfc7b6] group-hover:bg-white",
            )}
          >
            <resolvedItem.icon className="h-3.5 w-3.5" strokeWidth={2.1} />
          </span>
          <div className="min-w-0 leading-tight">
            <div className="truncate">{resolvedItem.label}</div>
            {resolvedItem.hint && (
              <div className="truncate text-[9.5px] font-normal text-[#727981]">
                {resolvedItem.hint}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {active ? (
            <CarvedSealStamp kanji={resolvedItem.kanji} tone="vermilion" size="xs" />
          ) : isProSlip ? (
            <span className="rounded-[4px] bg-[#c9372c] px-1.5 py-0.5 text-[9px] leading-none font-bold tracking-wider text-white">
              PRO
            </span>
          ) : (
            <span className="font-jp rounded border border-transparent px-1 py-0.5 text-[10px] font-semibold text-[#8a8275]/75 opacity-60 transition-all duration-150 group-hover:border-[#e2dcd0] group-hover:bg-white group-hover:opacity-100">
              {resolvedItem.kanji}
            </span>
          )}
        </div>
      </div>
    );

    if (isPreview) {
      return <div key={resolvedItem.href}>{rowBody}</div>;
    }

    return (
      <Link
        key={resolvedItem.href}
        href={resolvedItem.href}
        prefetch={resolvedItem.prefetch}
        onClick={onNavigate}
        className="block"
      >
        {rowBody}
      </Link>
    );
  };

  return (
    <div className="flex h-full flex-col justify-between border-r border-[#dfd8ca]/90 bg-[#fbfaf7]/94 px-3 py-2.5 backdrop-blur-2xl">
      <div className="space-y-2">
        {/* Architectural Japanese Study Room Brand Header */}
        {isPreview ? (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#e2dcd0] bg-white px-2.5 py-2 shadow-[0_1px_4px_rgba(23,28,33,0.05)]">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#d94136] to-[#ab261c] text-lg font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_6px_rgba(176,43,32,0.28)]">
                春
              </span>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-sm font-bold tracking-tight text-[#171c21]">
                  Haru Japanese
                </div>
                <div className="text-[10px] font-medium tracking-wider text-[#5c636a] uppercase">
                  春風 · N5 → N1
                </div>
              </div>
            </div>
            <span className="shrink-0 rounded-md border border-[#b5d8c9] bg-[#edf6f1] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1e6b52]">
              {userJlptLevel}
            </span>
          </div>
        ) : (
          <Link
            href="/"
            onClick={onNavigate}
            title="Haru Japanese — Nền tảng học tiếng Nhật"
            className="group flex items-center justify-between gap-2 rounded-xl border border-[#e2dcd0] bg-white px-2.5 py-2 shadow-[0_1px_4px_rgba(23,28,33,0.05)] transition-all hover:border-[#cfa96b]"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#d94136] to-[#ab261c] text-lg font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_6px_rgba(176,43,32,0.28)] transition-transform duration-150 group-hover:scale-[1.04]">
                春
              </span>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-sm font-bold tracking-tight text-[#171c21]">
                  Haru Japanese
                </div>
                <div className="text-[10px] font-medium tracking-wider text-[#5c636a] uppercase">
                  春風 · Thư phòng
                </div>
              </div>
            </div>
            <span className="shrink-0 rounded-md border border-[#b5d8c9] bg-[#edf6f1] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1e6b52]">
              {userJlptLevel}
            </span>
          </Link>
        )}

        {/* Grouped Navigation */}
        <nav
          aria-label={isPreview ? undefined : "Điều hướng chính"}
          className="space-y-1.5"
        >
          {BAMBOO_NAV_GROUPS.map((group) => (
            <div key={group.id} className="space-y-0.5">
              <div className="flex items-center gap-1.5 px-1.5 text-[10px] font-extrabold tracking-widest text-[#7d776b] uppercase">
                <span className="font-jp inline-flex h-4 w-4 items-center justify-center rounded-[3px] border border-[#e2dcd0] bg-white text-[9px] text-[#c9372c]">
                  {group.kanji}
                </span>
                <span>{group.title}</span>
              </div>
              <div className="space-y-0.5">
                {group.items.map(renderSlip)}
              </div>
            </div>
          ))}

          {isAdmin && (
            <div className="space-y-1 border-t border-[#e5dfd2] pt-2">
              {renderSlip({
                href: "/admin/users",
                label: "Quản trị",
                hint: "Người dùng & nội dung",
                kanji: "管",
                icon: Shield,
                prefixes: ["/admin"],
              })}
            </div>
          )}
        </nav>
      </div>

      {/* Scholar Pro Lacquer Card + Bottom Links */}
      <div className="mt-2 space-y-1.5">
        {isPro ? (
          <div className="relative overflow-hidden rounded-xl border border-[#d9bd82] bg-gradient-to-br from-[#fdf8ec] via-[#faf1db] to-[#f4e5c0] p-2.5 text-[#171c21] shadow-[0_4px_14px_-6px_rgba(184,135,47,0.25)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#c9372c] uppercase">
                <Crown className="h-3 w-3" /> Haru Pro
              </span>
              <CarvedSealStamp kanji="王" tone="vermilion" size="xs" />
            </div>
            <div className="mt-1 text-xs font-bold leading-snug text-[#171c21]">
              Đặc quyền Pro đang bật
            </div>
            <p className="mt-0.5 text-[10.5px] leading-snug text-[#5c4f3d]">
              Mở khóa trọn bộ N5 → N1, 2.161 Kanji &amp; Haru AI Live.
            </p>
            {isPreview ? (
              <div className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg border border-[#d6c297] bg-white py-1.5 text-[11px] font-semibold text-[#171c21]">
                Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="mt-2 flex w-full items-center justify-center gap-1 rounded-lg border border-[#d6c297] bg-white py-1.5 text-[11px] font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8]"
              >
                Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        ) : (
          <div className="haru-lacquer-forest relative overflow-hidden rounded-xl p-2.5 text-white">
            <span
              aria-hidden="true"
              className="font-jp pointer-events-none absolute -right-1 -bottom-3 text-6xl font-bold text-white/[0.06] select-none"
            >
              極
            </span>
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#ecc87c] uppercase">
                <Crown className="h-3 w-3" /> Đặc quyền Pro
              </span>
              <span className="rounded-[4px] bg-[#c9372c] px-1.5 py-0.5 text-[9px] leading-none font-bold text-white">
                VIP
              </span>
            </div>
            <div className="relative z-10 mt-1 text-xs font-bold leading-snug text-white">
              Nâng cấp Haru Pro
            </div>
            <p className="relative z-10 mt-0.5 text-[10.5px] leading-snug text-emerald-100/80">
              Mở trọn lộ trình N5 → N1, Voice AI &amp; 95 đề JLPT.
            </p>
            {isPreview ? (
              <div className="relative z-10 mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-gradient-to-b from-[#f3d48a] to-[#deb459] py-1.5 text-[11px] font-bold text-[#12261d]">
                Nâng cấp ngay <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="relative z-10 mt-2 flex w-full items-center justify-center gap-1 rounded-lg bg-gradient-to-b from-[#f3d48a] to-[#deb459] py-1.5 text-[11px] font-bold text-[#12261d] shadow-xs transition-all hover:brightness-105"
              >
                Nâng cấp ngay <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        )}

        <div className="space-y-0.5 border-t border-[#e2dcd0] pt-2">
          {LOWER_BAMBOO_ITEMS.map(renderSlip)}
        </div>
      </div>
    </div>
  );
}

