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
import { CarvedSealStamp, HempCordTie } from "@/components/japanese/BambooMotifs";
import { BambooSlipSpring } from "@/components/japanese/ReactBitsMotion";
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
          "group relative flex items-center justify-between gap-1.5 rounded-[11px] px-1.5 py-1.5 text-[13px] transition-[border-color,box-shadow] duration-150",
          active
            ? "bamboo-slat-active z-10 font-extrabold text-[#1b2228]"
            : isProSlip
              ? "bamboo-slat border-[#e5c98c] bg-gradient-to-b from-[#fffdf7] via-[#fdf3d7] to-[#f7e5b4] font-extrabold text-[#6b4310] hover:border-[#c9372c] hover:shadow-[0_5px_14px_-3px_rgba(201,55,44,0.22)]"
              : "bamboo-slat font-bold text-[#1b2228] hover:border-[#cfa96b] hover:shadow-[0_5px_12px_-3px_rgba(27,34,40,0.12)]",
        )}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <HempCordTie active={active} />
          <resolvedItem.icon
            className={cn(
              "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
              active || isProSlip
                ? "text-[#c9372c]"
                : resolvedItem.href === "/games"
                  ? "text-[#d44d73]"
                  : "text-[#1e6b52]",
            )}
            strokeWidth={2.2}
          />
          <span className="truncate tracking-tight">{resolvedItem.label}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {active ? (
            <CarvedSealStamp kanji={resolvedItem.kanji} tone="vermilion" size="xs" />
          ) : isProSlip ? (
            <span className="rounded border border-[#7b1f15] bg-[#b33022] px-1.5 py-0.5 text-[9px] leading-none font-black tracking-wider text-[#fff9eb] shadow-2xs">
              PRO
            </span>
          ) : null}
          <HempCordTie active={active} />
        </div>
      </div>
    );

    if (isPreview) {
      return <div key={resolvedItem.href}>{rowBody}</div>;
    }

    return (
      <BambooSlipSpring key={resolvedItem.href} active={active} slideX={6}>
        <Link
          href={resolvedItem.href}
          prefetch={resolvedItem.prefetch}
          onClick={onNavigate}
          className="block"
        >
          {rowBody}
        </Link>
      </BambooSlipSpring>
    );
  };

  return (
    <div className="bamboo-column-mat relative flex h-full flex-col justify-between px-3 py-3">
      {/* Continuous background vertical hemp ropes linking the bamboo slips */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-20 left-[23px] w-0 border-l-2 border-dashed border-[#cfa96b]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-20 right-[23px] w-0 border-l-2 border-dashed border-[#cfa96b]/45"
      />

      <div className="relative z-10 space-y-2.5">
        {/* Top Carved Wood Plaque with "春" + "春風" Seals */}
        {isPreview ? (
          <div className="wood-plaque-frame relative mx-auto flex w-full items-center justify-center gap-2 rounded-2xl px-3 py-2">
            <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />
            <span className="absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />
            <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-[#6b4922]/70" />

            <span className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#7b1f15] bg-gradient-to-br from-[#c93d2d] via-[#b33022] to-[#8f2116] text-xl font-extrabold text-[#fff4db] shadow-[inset_0_1px_0_rgba(255,235,205,0.45),0_3px_6px_rgba(43,29,20,0.3)]">
              春
            </span>
            <span className="inline-flex items-center justify-center rounded border-[1.5px] border-[#b33022] bg-[#f7ebd1]/90 px-1 py-1 text-[11px] leading-none font-extrabold text-[#b33022] shadow-2xs [writing-mode:vertical-rl]">
              春風
            </span>
          </div>
        ) : (
          <Link
            href="/"
            onClick={onNavigate}
            title="Haru Japanese — Trúc giản thư phòng"
            className="wood-plaque-frame group relative mx-auto flex w-full items-center justify-center gap-2 rounded-2xl px-3 py-2 transition-transform duration-150 hover:scale-[1.02]"
          >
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
        )}

        {/* Hanging Cord Divider */}
        <div className="mx-auto flex w-4/5 items-center justify-between px-2">
          <span className="h-2.5 w-0 border-l-2 border-dashed border-[#cfa96b]" />
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#7c5f32] uppercase">
            Haru · 春風
          </span>
          <span className="h-2.5 w-0 border-l-2 border-dashed border-[#cfa96b]" />
        </div>

        {/* Main Navigation Bamboo Slips */}
        <nav aria-label={isPreview ? undefined : "Điều hướng chính"} className="space-y-1.5">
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
            {isPreview ? (
              <div className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#8c6534] bg-[#fdf9ee] py-1.5 text-[11px] font-extrabold text-[#2b1d14] shadow-2xs">
                Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#8c6534] bg-[#fdf9ee] py-1.5 text-[11px] font-extrabold text-[#2b1d14] shadow-2xs transition hover:bg-[#f2e2b8]"
              >
                Xem gói &amp; Gia hạn <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#c4d5e8] bg-gradient-to-br from-[#1e3a5f] via-[#264b77] to-[#1a314e] p-2.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_18px_-6px_rgba(30,58,95,0.35)]">
            <span className="absolute top-1.5 left-1.5 h-1.5 w-1.5 rounded-full bg-[#f5d284]/80" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#f5d284]/80" />
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-wider text-[#f8db95] uppercase">
                <Crown className="h-3 w-3" /> Đặc quyền Pro
              </span>
              <span className="rounded border border-white/30 bg-[#c9372c] px-1.5 py-0.5 text-[9px] leading-none font-black text-white">
                VIP
              </span>
            </div>
            <div className="mt-0.5 text-xs font-extrabold leading-snug text-white">
              Nâng cấp Haru Pro
            </div>
            <p className="mt-0.5 text-[10px] leading-snug text-slate-200">
              Mở trọn lộ trình N5 → N1, Voice AI &amp; 95 đề JLPT.
            </p>
            {isPreview ? (
              <div className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#e5c271] bg-gradient-to-b from-[#fff2c6] to-[#f2ce78] py-1.5 text-[11px] font-black text-[#1b2228] shadow-xs">
                Nâng cấp ngay <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#e5c271] bg-gradient-to-b from-[#fff2c6] to-[#f2ce78] py-1.5 text-[11px] font-black text-[#1b2228] shadow-xs transition hover:brightness-105"
              >
                Nâng cấp ngay <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        )}

        <div className="space-y-1.5 border-t border-[#9d773e]/45 pt-2.5">
          {LOWER_BAMBOO_ITEMS.map(renderSlip)}
        </div>
      </div>
    </div>
  );
}

