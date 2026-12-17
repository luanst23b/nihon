"use client";

import Link from "next/link";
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
  kanji: string;
  icon: typeof Home;
  matchExact?: boolean;
  prefixes?: string[];
  prefetch?: boolean;
}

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
  isPreview = false,
  onNavigate,
}: {
  pathname: string;
  isAdmin?: boolean;
  isPro?: boolean;
  userJlptLevel?: string;
  isPreview?: boolean;
  onNavigate?: () => void;
}) {
  const renderSlip = (item: BambooNavItem) => {
    const resolvedItem =
      item.href === "/jlpt/N5"
        ? { ...item, href: `/jlpt/${userJlptLevel || "N5"}` }
        : item;
    const active = isBambooNavItemActive(resolvedItem, pathname);
    const isProSlip = resolvedItem.href === "/pricing";

    const rowBody = (
      <div
        className={cn(
          "group relative flex items-center justify-between gap-2 rounded-md border px-2.5 py-2 text-[13px] transition-all duration-150",
          active
            ? "border-[#ecc6c0] border-l-[3px] border-l-[#c9372c] bg-gradient-to-r from-[#fdf2f0] to-white font-semibold text-[#171c21] shadow-[0_1px_2px_rgba(201,55,44,0.07)]"
            : isProSlip
              ? "border-[#e7dcc5] bg-gradient-to-r from-[#faf5e7] to-[#fdfaf1] font-semibold text-[#7a5019] hover:border-[#cfa96b]"
              : "border-transparent font-medium text-[#4a525a] hover:bg-[#f0ede4] hover:text-[#171c21]",
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <resolvedItem.icon
            className={cn(
              "h-4 w-4 shrink-0 transition-colors duration-150",
              active || isProSlip
                ? "text-[#c9372c]"
                : resolvedItem.href === "/games"
                  ? "text-[#c9372c]/80 group-hover:text-[#c9372c]"
                  : "text-[#1e6b52]/85 group-hover:text-[#1e6b52]",
            )}
            strokeWidth={2}
          />
          <span className="truncate">{resolvedItem.label}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {active ? (
            <CarvedSealStamp kanji={resolvedItem.kanji} tone="vermilion" size="xs" />
          ) : isProSlip ? (
            <span className="rounded-[4px] bg-[#c9372c] px-1.5 py-0.5 text-[9px] leading-none font-bold tracking-wider text-white">
              PRO
            </span>
          ) : (
            <span className="font-jp text-[11px] font-medium text-[#8a8275]/65 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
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
    <div className="flex h-full flex-col justify-between border-r border-[#e2dcd0]/85 bg-[#fbfaf7]/80 px-3 py-3.5 backdrop-blur-xl">
      <div className="space-y-3">
        {/* Architectural Japanese Study Room Brand Header */}
        {isPreview ? (
          <div className="flex items-center gap-2.5 rounded-lg border border-[#e2dcd0] bg-white px-2.5 py-2 shadow-[0_1px_3px_rgba(23,28,33,0.04)]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#d94136] to-[#b02b20] text-lg font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_6px_rgba(176,43,32,0.25)]">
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
        ) : (
          <Link
            href="/"
            onClick={onNavigate}
            title="Haru Japanese — Nền tảng học tiếng Nhật"
            className="group flex items-center gap-2.5 rounded-lg border border-[#e2dcd0] bg-white px-2.5 py-2 shadow-[0_1px_3px_rgba(23,28,33,0.04)] transition-all hover:border-[#cfa96b]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#d94136] to-[#b02b20] text-lg font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_6px_rgba(176,43,32,0.25)] transition-transform duration-150 group-hover:scale-[1.04]">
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
          </Link>
        )}

        {/* Main Navigation */}
        <nav aria-label={isPreview ? undefined : "Điều hướng chính"} className="space-y-0.5">
          {UPPER_BAMBOO_ITEMS.map(renderSlip)}

          {isAdmin &&
            renderSlip({
              href: "/admin/users",
              label: "Quản trị",
              kanji: "管",
              icon: Shield,
              prefixes: ["/admin"],
            })}
        </nav>
      </div>

      {/* Scholar Pro Lacquer Card + Bottom Links */}
      <div className="mt-3 space-y-2.5">
        {isPro ? (
          <div className="relative overflow-hidden rounded-lg border border-[#d9bd82] bg-gradient-to-br from-[#fdf8ec] via-[#faf1db] to-[#f4e5c0] p-3.5 text-[#171c21] shadow-[0_4px_14px_-6px_rgba(184,135,47,0.25)]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#c9372c] uppercase">
                <Crown className="h-3 w-3" /> Haru Pro
              </span>
              <CarvedSealStamp kanji="王" tone="vermilion" size="xs" />
            </div>
            <div className="mt-1 text-xs font-bold leading-snug text-[#171c21]">
              Đặc quyền Pro đang bật
            </div>
            <p className="mt-0.5 text-[11px] leading-snug text-[#5c4f3d]">
              Đã mở khóa N5 → N1, 2.161 Kanji &amp; Haru AI 3D.
            </p>
            {isPreview ? (
              <div className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-md border border-[#d6c297] bg-white py-1.5 text-[11px] font-semibold text-[#171c21]">
                Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="mt-2.5 flex w-full items-center justify-center gap-1 rounded-md border border-[#d6c297] bg-white py-1.5 text-[11px] font-semibold text-[#171c21] transition-colors hover:bg-[#f4f1e8]"
              >
                Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        ) : (
          <div className="haru-lacquer-forest relative overflow-hidden rounded-lg p-3.5 text-white">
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
            <p className="relative z-10 mt-0.5 text-[11px] leading-snug text-emerald-100/80">
              Mở trọn lộ trình N5 → N1, Voice AI &amp; 95 đề JLPT.
            </p>
            {isPreview ? (
              <div className="relative z-10 mt-2.5 flex w-full items-center justify-center gap-1 rounded-md bg-gradient-to-b from-[#f3d48a] to-[#deb459] py-1.5 text-[11px] font-bold text-[#12261d]">
                Nâng cấp ngay <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="relative z-10 mt-2.5 flex w-full items-center justify-center gap-1 rounded-md bg-gradient-to-b from-[#f3d48a] to-[#deb459] py-1.5 text-[11px] font-bold text-[#12261d] shadow-xs transition-all hover:brightness-105"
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

