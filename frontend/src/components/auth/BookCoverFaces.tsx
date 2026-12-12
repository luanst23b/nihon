"use client";

import { BambooCordPins, CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { cn } from "@/lib/utils";

const BOOK_HIGHLIGHTS = [
  "Lưu tiến độ học bài và tỷ lệ nhớ từ vựng tự động",
  "Ôn tập Flashcard thông minh đúng thời điểm sắp quên",
  "Kho đề JLPT N5–N1 trộn lẫn từ vựng & ngữ pháp",
];

/**
 * Left open folio page ("Bìa trong / Trang trái") displaying Haru Bamboo Scholar
 * identity, red vermilion seal "春", slogan, and 3 key highlights.
 */
export function BookLeftCoverPage({
  mode = "login",
  className,
}: {
  mode?: "login" | "register";
  className?: string;
}) {
  const isRegister = mode === "register";

  return (
    <div
      className={cn(
        "bamboo-column-mat relative flex h-full flex-col justify-between overflow-hidden p-5 text-[#1a0f08] sm:p-7",
        className,
      )}
    >
      <BambooCordPins variant="corners" />

      {/* Traditional layered left bamboo-spine cord accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 right-1.5 hidden w-4 flex-col justify-evenly md:flex"
      >
        {[0, 1, 2, 3].map((dot) => (
          <span
            key={dot}
            className="block h-1 w-3 rounded-full bg-[#6b4f39]/55 shadow-2xs"
          />
        ))}
      </div>

      {/* Scroll Inset Banner */}
      <div className="scholar-scroll-bg relative rounded-2xl p-4 sm:p-5">
        <div className="flex items-center gap-2.5">
          <CarvedSealStamp kanji="春" tone="vermilion" size="sm" />
          <span className="text-[11px] font-extrabold tracking-widest text-[#b33022] uppercase sm:text-xs">
            THƯ PHÒNG TRÚC GIẢN HARU
          </span>
        </div>

        <div className="mt-3.5 space-y-2">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#8c6534] uppercase sm:text-xs">
            {isRegister
              ? "はじめまして · Khai bút nhập môn"
              : "おかえりなさい · Chào mừng trở lại"}
          </p>
          <p className="text-xl leading-snug font-extrabold tracking-tight text-[#1a0f08] sm:text-2xl lg:text-[26px]">
            {isRegister
              ? "Mở trang sách đầu tiên cùng Haru Japanese"
              : "Giữ nhịp học tiếng Nhật mỗi ngày cùng Haru"}
          </p>
          <p className="text-xs leading-relaxed text-[#6b4f39] sm:text-[13.5px]">
            Đồng bộ ngay lộ trình 80 bài JLPT N5 → N1, thẻ ghi nhớ SRS và lịch sử
            luyện đề trên mọi thiết bị.
          </p>
        </div>
      </div>

      {/* 3 Bamboo Slat Highlights */}
      <div className="relative mt-4 space-y-2 text-xs font-bold text-[#2b1d14] sm:mt-5 sm:space-y-2.5">
        {BOOK_HIGHLIGHTS.map((item) => (
          <div
            key={item}
            className="bamboo-slat flex items-center gap-2.5 rounded-xl px-3 py-2"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#2a543d] text-[11px] font-bold text-[#fff9eb]">
              ✓
            </span>
            <span className="leading-snug">{item}</span>
          </div>
        ))}
      </div>

      {/* Colophon Seal Footer */}
      <div className="relative mt-4 flex items-center justify-between border-t border-[#8c6534]/35 pt-3 text-[11px] font-bold text-[#5e4124]">
        <span>Lộ trình 80 bài N5–N1 · Thư phòng Nhật ngữ</span>
        <CarvedSealStamp kanji="春風" tone="vermilion" size="xs" />
      </div>
    </div>
  );
}

/**
 * Closed Bamboo Book Outer Front Cover shown on the reverse side (backface) of the
 * folding Right Page at -180deg, before seamlessly cross-fading into the Sidebar.
 */
export function BookClosedFrontCover({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bamboo-column-mat relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-4 py-6 text-center text-[#1a0f08]",
        className,
      )}
    >
      <BambooCordPins variant="corners" active />

      {/* Vertical binding hemp cords down the closed cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 left-4 w-0 border-l-2 border-dashed border-[#6b4f39]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 right-4 w-0 border-l-2 border-dashed border-[#6b4f39]/60"
      />

      {/* Top carved wood seal plaque */}
      <div className="wood-plaque-frame relative z-10 flex items-center justify-center gap-2.5 rounded-2xl px-4 py-2.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#7b1f15] bg-gradient-to-br from-[#c93d2d] via-[#b33022] to-[#8f2116] text-xl font-extrabold text-[#fff4db] shadow-md">
          春
        </span>
        <span className="inline-flex items-center justify-center rounded border-[1.5px] border-[#b33022] bg-[#f7ebd1]/90 px-1 py-1 text-[11px] leading-none font-extrabold text-[#b33022] shadow-2xs [writing-mode:vertical-rl]">
          春風
        </span>
      </div>

      {/* Central Vertical Bamboo Title Label Strip */}
      <div className="scholar-scroll-bg relative z-10 mx-auto my-4 flex flex-col items-center gap-2.5 rounded-2xl px-4 py-5">
        <span className="text-[10px] font-extrabold tracking-[0.22em] text-[#b33022] uppercase">
          Haru Japanese
        </span>
        <span className="text-lg font-extrabold tracking-[0.24em] text-[#1a0f08] [writing-mode:vertical-rl]">
          春日本語・竹簡書房
        </span>
        <span className="h-0.5 w-8 rounded-full bg-[#b33022]/60" />
        <span className="text-[11px] font-bold text-[#6b4f39]">
          Thư phòng Trúc giản
        </span>
      </div>

      {/* Bottom cord medallion */}
      <div className="bamboo-slat relative z-10 rounded-xl px-3 py-1.5 text-[10px] font-extrabold tracking-widest text-[#2b1d14] uppercase">
        JLPT N5 → N1
      </div>
    </div>
  );
}

/**
 * Center 3D Book Spine / Gutter ("Gáy sách ở giữa") joining Left and Right folios.
 */
export function BookCenterSpine({ faded = false }: { faded?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative hidden h-full w-7 shrink-0 select-none transition-opacity duration-250 md:flex md:items-stretch",
        faded && "opacity-0",
      )}
    >
      {/* Left inner gutter crease shadow */}
      <div className="w-2.5 bg-gradient-to-l from-[#1a0f08]/30 via-[#6b4f39]/12 to-transparent" />

      {/* Stitched spine rib */}
      <div className="relative flex w-2 flex-col items-center justify-between border-x border-[#5d3d1b]/65 bg-gradient-to-r from-[#8c6534] via-[#d4b776] to-[#7a5629] py-6 shadow-[inset_0_0_6px_rgba(26,15,8,0.45)]">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            className="block h-2 w-2.5 rounded-full border border-[#4a3115] bg-[#b33022]/85 shadow-2xs"
          />
        ))}
      </div>

      {/* Right inner gutter crease shadow */}
      <div className="w-2.5 bg-gradient-to-r from-[#1a0f08]/25 via-[#6b4f39]/10 to-transparent" />
    </div>
  );
}
