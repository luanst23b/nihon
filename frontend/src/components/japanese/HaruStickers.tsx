"use client";

import { cn } from "@/lib/utils";

export type StickerId =
  | "sakura"
  | "daruma"
  | "maneki"
  | "onigiri"
  | "shiba"
  | "matcha"
  | "torii"
  | "fuji";

const STICKER_META: Record<
  StickerId,
  { label: string; jp: string; bg: string }
> = {
  sakura: { label: "Hoa Anh Đào", jp: "桜", bg: "bg-[#fceef2]" },
  daruma: { label: "Búp bê Daruma", jp: "だるま", bg: "bg-[#fdecec]" },
  maneki: { label: "Mèo Thần Tài", jp: "招き猫", bg: "bg-[#fbf3e1]" },
  onigiri: { label: "Cơm nắm Onigiri", jp: "おにぎり", bg: "bg-[#eef3ec]" },
  shiba: { label: "Shiba Sensei", jp: "柴犬", bg: "bg-[#fdf3e7]" },
  matcha: { label: "Trà Matcha", jp: "抹茶", bg: "bg-[#e9f0e7]" },
  torii: { label: "Cổng Torii", jp: "鳥居", bg: "bg-[#fbeee9]" },
  fuji: { label: "Núi Phú Sĩ", jp: "富士山", bg: "bg-[#eaf1f8]" },
};

export function HaruSticker({
  id,
  size = "md",
  locked = false,
  withLabel = false,
  className,
}: {
  id: StickerId | string;
  size?: "sm" | "md" | "lg";
  locked?: boolean;
  withLabel?: boolean;
  className?: string;
}) {
  const safeId: StickerId = (id in STICKER_META ? id : "sakura") as StickerId;
  const meta = STICKER_META[safeId];
  const dims =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
        ? "h-16 w-16"
        : "h-12 w-12";

  return (
    <div
      className={cn(
        "inline-flex flex-col items-center gap-1 select-none",
        locked && "grayscale opacity-45",
        className,
      )}
      title={`${meta.label} (${meta.jp})`}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-2xl border-2 border-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-3",
          meta.bg,
          dims,
        )}
      >
        <StickerSvg id={safeId} className="h-4/5 w-4/5" />
      </div>
      {withLabel && (
        <span className="text-[10px] font-bold text-[#526053]">
          {meta.label}
        </span>
      )}
    </div>
  );
}

function StickerSvg({ id, className }: { id: StickerId; className?: string }) {
  switch (id) {
    case "sakura":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="translate(32 32)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                transform={`rotate(${deg})`}
                d="M0,-4 C-9,-14 -10,-25 0,-27 C10,-25 9,-14 0,-4 Z"
                fill="#f69ab4"
                stroke="#d96b8c"
                strokeWidth="1.5"
              />
            ))}
            <circle r="6" fill="#ffd97d" stroke="#d99b26" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case "daruma":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="23" fill="#d64545" stroke="#8f2424" strokeWidth="2.5" />
          <ellipse cx="32" cy="27" rx="14" ry="10" fill="#fce8d5" stroke="#8f2424" strokeWidth="1.5" />
          <circle cx="26" cy="26" r="3" fill="#1c241e" />
          <circle cx="38" cy="26" r="3" fill="#ffffff" stroke="#1c241e" strokeWidth="1.5" />
          <path d="M23 21 Q26 18 29 21 M35 21 Q38 18 41 21" stroke="#1c241e" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M26 32 Q32 35 38 32" stroke="#1c241e" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M24 46 L40 46" stroke="#f4c95d" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "maneki":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M16 26 L14 12 L25 20 Z" fill="#fffaf0" stroke="#8c7a6b" strokeWidth="2" />
          <path d="M48 26 L50 12 L39 20 Z" fill="#fffaf0" stroke="#8c7a6b" strokeWidth="2" />
          <ellipse cx="32" cy="37" rx="20" ry="18" fill="#fffaf0" stroke="#8c7a6b" strokeWidth="2" />
          <circle cx="25" cy="32" r="2.2" fill="#1c241e" />
          <circle cx="39" cy="32" r="2.2" fill="#1c241e" />
          <polygon points="32,35 29,38 35,38" fill="#e67a7a" />
          <path d="M18 44 Q32 48 46 44" stroke="#d64545" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="48" r="4" fill="#f4c95d" stroke="#b58939" strokeWidth="1.5" />
        </svg>
      );

    case "onigiri":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 10 C42 10 54 34 52 46 C50 53 14 53 12 46 C10 34 22 10 32 10 Z" fill="#ffffff" stroke="#526053" strokeWidth="2.5" />
          <rect x="22" y="38" width="20" height="14" rx="3" fill="#233329" />
          <circle cx="26" cy="28" r="2" fill="#1c241e" />
          <circle cx="38" cy="28" r="2" fill="#1c241e" />
          <path d="M29 31 Q32 34 35 31" stroke="#1c241e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "shiba":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M15 28 L13 11 L26 20 Z" fill="#e39a4b" stroke="#8c5420" strokeWidth="2" />
          <path d="M49 28 L51 11 L38 20 Z" fill="#e39a4b" stroke="#8c5420" strokeWidth="2" />
          <circle cx="32" cy="36" r="19" fill="#e39a4b" stroke="#8c5420" strokeWidth="2" />
          <path d="M16 38 Q32 30 48 38 Q48 53 32 54 Q16 53 16 38 Z" fill="#fff8ec" />
          <circle cx="25" cy="33" r="2.5" fill="#1c241e" />
          <circle cx="39" cy="33" r="2.5" fill="#1c241e" />
          <ellipse cx="32" cy="39" rx="3.5" ry="2.5" fill="#1c241e" />
          <path d="M28 44 Q32 47 36 44" stroke="#1c241e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "matcha":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 28 L50 28 C50 45 43 52 32 52 C21 52 14 45 14 28 Z" fill="#ffffff" stroke="#2b5d44" strokeWidth="2.5" />
          <ellipse cx="32" cy="28" rx="18" ry="5.5" fill="#5da673" stroke="#2b5d44" strokeWidth="2" />
          <path d="M24 16 Q26 11 24 8 M32 15 Q34 10 32 7 M40 16 Q42 11 40 8" stroke="#96b59f" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "torii":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M8 17 Q32 22 56 17" stroke="#c83e37" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="13" y="26" width="38" height="4" rx="1.5" fill="#c83e37" />
          <rect x="20" y="19" width="5" height="35" rx="1.5" fill="#c83e37" />
          <rect x="39" y="19" width="5" height="35" rx="1.5" fill="#c83e37" />
          <rect x="30" y="19" width="4" height="8" fill="#a02e28" />
        </svg>
      );

    case "fuji":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="48" cy="18" r="6" fill="#e25d5d" />
          <path d="M8 50 L25 22 L39 22 L56 50 Z" fill="#46729c" stroke="#284663" strokeWidth="2" strokeLinejoin="round" />
          <path d="M25 22 L39 22 L43 30 L37 27 L32 31 L27 27 L21 30 Z" fill="#ffffff" />
        </svg>
      );
  }
}

