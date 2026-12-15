"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BookText,
  Bot,
  ClipboardCheck,
  Crown,
  GraduationCap,
  Headphones,
  HelpCircle,
  Home,
  PenLine,
  PenTool,
  Settings,
  Shield,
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
    href: "/ai-tutor",
    label: "AI Tutor",
    mobileLabel: "AI Tutor",
    kanji: "師",
    icon: Bot,
    prefixes: ["/ai-tutor"],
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
  isPreview = false,
  onNavigate,
}: {
  pathname: string;
  isAdmin?: boolean;
  isPro?: boolean;
  isPreview?: boolean;
  onNavigate?: () => void;
}) {
  const renderSlip = (item: BambooNavItem) => {
    const active = isBambooNavItemActive(item, pathname);
    const isProSlip = item.href === "/pricing";

    const rowBody = (
      <div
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
      </div>
    );

    if (isPreview) {
      return <div key={item.href}>{rowBody}</div>;
    }

    return (
      <BambooSlipSpring key={item.href} active={active} slideX={6}>
        <Link
          href={item.href}
          prefetch={item.prefetch}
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
        className="pointer-events-none absolute inset-y-20 left-[23px] w-0 border-l-2 border-dashed border-[#6b4f39]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-20 right-[23px] w-0 border-l-2 border-dashed border-[#6b4f39]/60"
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
          <span className="h-2.5 w-0 border-l-2 border-dashed border-[#6b4f39]" />
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#5e4124]/80 uppercase">
            Trúc Giản
          </span>
          <span className="h-2.5 w-0 border-l-2 border-dashed border-[#6b4f39]" />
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
            {isPreview ? (
              <div className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#7b1f15] bg-gradient-to-b from-[#eed08c] to-[#d6ae5c] py-1.5 text-[11px] font-black text-[#1a0f08] shadow-xs">
                Nâng cấp ngay <ArrowRight className="h-3 w-3" />
              </div>
            ) : (
              <Link
                href="/pricing"
                onClick={onNavigate}
                className="mt-2 flex w-full items-center justify-center gap-1 rounded-xl border border-[#7b1f15] bg-gradient-to-b from-[#eed08c] to-[#d6ae5c] py-1.5 text-[11px] font-black text-[#1a0f08] shadow-xs transition hover:brightness-105"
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

