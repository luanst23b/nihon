"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useReducedMotion } from "framer-motion";
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Bookmark } from "lucide-react";
import { BambooSidebarContent } from "@/components/bamboo-sidebar";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { useAuthBookTransition } from "@/components/auth/AuthBookTransitionContext";
import {
  BookCenterSpine,
  BookClosedFrontCover,
  BookLeftCoverPage,
} from "@/components/auth/BookCoverFaces";
import { cn } from "@/lib/utils";

export interface BookAuthLayoutHandle {
  playFoldToSidebar: (destination: string) => Promise<void>;
}

interface BookAuthLayoutProps {
  mode: "login" | "register";
  callbackUrl: string;
  children: React.ReactNode;
}

interface FoldCapture {
  phase: "prep" | "animate";
  mobile: boolean;
  left: number;
  top: number;
  width: number;
  height: number;
  vw: number;
  vh: number;
  destination: string;
}

export const BookAuthLayout = forwardRef<
  BookAuthLayoutHandle,
  BookAuthLayoutProps
>(function BookAuthLayout({ mode, callbackUrl, children }, ref) {
  const router = useRouter();
  const { data: session } = useSession();
  const prefersReduced = useReducedMotion();
  const { activateDockedHandoff } = useAuthBookTransition();

  const bookInnerRef = useRef<HTMLDivElement>(null);
  const foldLockRef = useRef(false);
  const [fold, setFold] = useState<FoldCapture | null>(null);
  const [tabFlipping, setTabFlipping] = useState(false);

  const isDefaultDest = callbackUrl === "/courses";
  const loginHref = isDefaultDest
    ? "/login"
    : `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`;
  const registerHref = isDefaultDest
    ? "/register"
    : `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`;

  const playFoldToSidebar = useCallback(
    async (destination: string) => {
      if (foldLockRef.current) return;
      foldLockRef.current = true;

      const isAdmin = session?.user?.role === "ADMIN";
      const isPro = session?.user?.plan === "PRO" || isAdmin;

      if (prefersReduced || typeof window === "undefined") {
        activateDockedHandoff({ destination, isAdmin, isPro });
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      const rect = bookInnerRef.current?.getBoundingClientRect();

      if (!rect || mobile) {
        setFold({
          phase: "prep",
          mobile: true,
          left: rect?.left ?? 16,
          top: rect?.top ?? 24,
          width: rect?.width ?? vw - 32,
          height: rect?.height ?? vh - 48,
          vw,
          vh,
          destination,
        });

        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              setFold((prev) => (prev ? { ...prev, phase: "animate" } : null));
              setTimeout(() => {
                activateDockedHandoff({ destination, isAdmin, isPro });
                resolve();
              }, 760);
            });
          });
        });
        return;
      }

      setFold({
        phase: "prep",
        mobile: false,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        vw,
        vh,
        destination,
      });

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setFold((prev) => (prev ? { ...prev, phase: "animate" } : null));
            setTimeout(() => {
              activateDockedHandoff({ destination, isAdmin, isPro });
              resolve();
            }, 820);
          });
        });
      });
    },
    [activateDockedHandoff, prefersReduced, session?.user?.plan, session?.user?.role],
  );

  useImperativeHandle(
    ref,
    () => ({
      playFoldToSidebar,
    }),
    [playFoldToSidebar],
  );

  const handleBookmarkSwitch = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetMode: "login" | "register",
    href: string,
  ) => {
    if (mode === targetMode || fold || tabFlipping) {
      e.preventDefault();
      return;
    }
    if (prefersReduced) return;
    e.preventDefault();
    setTabFlipping(true);
    setTimeout(() => {
      router.push(href);
    }, 180);
  };

  const isFoldingDesktop = Boolean(fold && !fold.mobile);
  const isAnimatingDesktop = fold?.phase === "animate" && !fold.mobile;
  const isAnimatingMobile = fold?.phase === "animate" && fold.mobile;

  const isAdmin = session?.user?.role === "ADMIN";
  const isPro = session?.user?.plan === "PRO" || isAdmin;

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center px-3 py-6 sm:px-6 sm:py-8">
      {/* Layout spacer preserves screen rhythm while fixed 3D fold plays */}
      {isFoldingDesktop && fold && (
        <div
          aria-hidden="true"
          style={{ width: fold.width, height: fold.height }}
          className="hidden md:block shrink-0"
        />
      )}

      {/* Main Centered Open Book Container */}
      <div
        ref={bookInnerRef}
        style={
          isFoldingDesktop && fold
            ? isAnimatingDesktop
              ? {
                  position: "fixed",
                  left: 0,
                  top: 0,
                  width: 456, // 50% LeftHalf (228px) matches desktop Bamboo Sidebar width 1:1
                  height: fold.vh,
                  zIndex: 60,
                  perspective: "1600px",
                  transformStyle: "preserve-3d",
                  pointerEvents: "none",
                  transition:
                    "left 620ms cubic-bezier(0.22, 1, 0.36, 1) 160ms, top 620ms cubic-bezier(0.22, 1, 0.36, 1) 160ms, width 620ms cubic-bezier(0.22, 1, 0.36, 1) 160ms, height 620ms cubic-bezier(0.22, 1, 0.36, 1) 160ms",
                }
              : {
                  position: "fixed",
                  left: fold.left,
                  top: fold.top,
                  width: fold.width,
                  height: fold.height,
                  zIndex: 60,
                  perspective: "1600px",
                  transformStyle: "preserve-3d",
                  pointerEvents: "none",
                }
            : {
                perspective: "1600px",
                transformStyle: "preserve-3d",
              }
        }
        className={cn(
          "relative flex w-full max-w-[460px] flex-col md:max-w-[920px] md:min-h-[600px] md:flex-row md:items-stretch",
          fold?.mobile &&
            "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isAnimatingMobile &&
            "pointer-events-none scale-[0.9] -translate-y-6 opacity-0 [transform:perspective(1100px)_rotateX(12deg)]",
        )}
      >
        {/* Outer left layered paper edges (desktop book depth) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-2.5 -left-2 hidden w-2.5 rounded-l-xl border border-r-0 border-[#b99b63] bg-gradient-to-r from-[#dfd0ac] via-[#f4e8ca] to-[#e9d8b0] shadow-md transition-opacity duration-200 md:block",
            isFoldingDesktop && "opacity-0",
          )}
        />

        {/* Outer right layered paper edges (desktop book depth) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-2.5 -right-2 hidden w-2.5 rounded-r-xl border border-l-0 border-[#b99b63] bg-gradient-to-l from-[#dfd0ac] via-[#f4e8ca] to-[#e9d8b0] shadow-md transition-opacity duration-200 md:block",
            isFoldingDesktop && "opacity-0",
          )}
        />

        {/* Mobile Compact Bamboo Cover Header (< 768px fallback) */}
        <div className="bamboo-column-mat relative overflow-hidden rounded-t-3xl border-[1.5px] border-b-0 border-[#b99b63] px-5 py-4 text-[#1a0f08] md:hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CarvedSealStamp kanji="春" tone="vermilion" size="sm" />
              <span className="text-[11px] font-extrabold tracking-widest text-[#b33022] uppercase">
                THƯ PHÒNG TRÚC GIẢN HARU
              </span>
            </div>
            <CarvedSealStamp kanji="春風" tone="vermilion" size="xs" />
          </div>
          <p className="mt-2 text-base font-extrabold leading-snug text-[#1a0f08]">
            {mode === "register"
              ? "Khai bút mở trang sách cùng Haru Japanese"
              : "Giữ nhịp học tiếng Nhật mỗi ngày cùng Haru"}
          </p>
        </div>

        {/* Desktop Left Page (Bìa sách / Left Folio) */}
        <div
          className={cn(
            "relative z-10 hidden w-1/2 overflow-hidden border-[1.5px] border-[#b99b63] shadow-[0_20px_50px_-20px_rgba(43,29,20,0.34)] transition-[border-radius,border-color] duration-500 md:block",
            isAnimatingDesktop
              ? "rounded-none border-r-2 border-r-[#8c6534]"
              : "rounded-l-3xl border-r-0",
          )}
        >
          <BookLeftCoverPage mode={mode} />
        </div>

        {/* Center 3D Book Spine ("Gáy sách ở giữa") pinned at 0px flex seam */}
        <div
          className={cn(
            "pointer-events-none relative z-15 hidden w-0 shrink-0 items-stretch justify-center overflow-visible md:flex",
          )}
        >
          <BookCenterSpine faded={isFoldingDesktop} />
        </div>

        {/* Right Page ("Trang biểu mẫu" + Bookmark Ribbon Tab + Fold Cover Backface) */}
        <div
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            transform: isAnimatingDesktop
              ? "rotateY(-180deg) translateZ(2px)"
              : tabFlipping
                ? "rotateY(-16deg) scale(0.988)"
                : "rotateY(0deg)",
            transition: isFoldingDesktop
              ? "transform 500ms cubic-bezier(0.32, 0.72, 0.24, 1)"
              : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative z-20 w-full md:w-1/2"
        >
          {/* Back Face of Right Leaf (faces viewer when folded -180deg onto Left Page) */}
          <div
            aria-hidden="true"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(2px)",
            }}
            className={cn(
              "pointer-events-none absolute inset-0 hidden overflow-hidden border-[1.5px] border-[#b99b63] shadow-xl md:block",
              isAnimatingDesktop
                ? "rounded-none border-r-2 border-r-[#8c6534]"
                : "rounded-l-3xl",
            )}
          >
            {/* Closed Book Front Cover Layer (fades out as Sidebar cross-fades in) */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-260 ease-out",
                isAnimatingDesktop ? "opacity-0 delay-[510ms]" : "opacity-100",
              )}
            >
              <BookClosedFrontCover />
            </div>

            {/* Real Sidebar Items Preview Cross-Fading in neatly at 510ms -> 810ms */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-280 ease-out",
                isAnimatingDesktop ? "opacity-100 delay-[510ms]" : "opacity-0",
              )}
            >
              <BambooSidebarContent
                pathname={fold?.destination || "/courses"}
                isAdmin={isAdmin}
                isPro={isPro}
                isPreview
              />
            </div>
          </div>

          {/* Front Face of Right Leaf: Top Bookmark Ribbon Tabs + Washi Form Paper */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className={cn(
              "relative flex h-full flex-col justify-between border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-[inset_16px_0_26px_-20px_rgba(43,29,20,0.22),0_20px_50px_-20px_rgba(43,29,20,0.3)]",
              "rounded-b-3xl md:rounded-b-none md:rounded-r-3xl md:border-l-0",
              !isFoldingDesktop && "animate-book-page-arrive",
            )}
          >
            {/* Bookmark Ribbon Tabs tucked at the top edge */}
            <div className="relative z-30 flex items-end justify-end gap-1.5 border-b border-[#dfd2b5]/80 bg-[#f7eed7]/70 px-4 pt-2.5 pb-0 sm:px-7">
              <span className="mr-auto pb-2 text-[10px] font-bold tracking-[0.14em] text-[#8c6534] uppercase">
                Đánh dấu trang
              </span>
              <Link
                href={loginHref}
                onClick={(e) => handleBookmarkSwitch(e, "login", loginHref)}
                className={cn(
                  "relative -mb-px inline-flex items-center gap-1 rounded-t-xl border border-b-0 px-3 py-1.5 text-xs font-extrabold transition-all",
                  mode === "login"
                    ? "border-[#7b1f15] bg-gradient-to-b from-[#c93d2d] to-[#a7291c] text-[#fff9eb] shadow-xs"
                    : "border-[#cbb78c] bg-[#efe1bc] text-[#5e4124] hover:-translate-y-0.5 hover:bg-[#e7d09c]",
                )}
              >
                <Bookmark className="h-3 w-3" />
                Đăng nhập
              </Link>
              <Link
                href={registerHref}
                onClick={(e) =>
                  handleBookmarkSwitch(e, "register", registerHref)
                }
                className={cn(
                  "relative -mb-px inline-flex items-center gap-1 rounded-t-xl border border-b-0 px-3 py-1.5 text-xs font-extrabold transition-all",
                  mode === "register"
                    ? "border-[#7b1f15] bg-gradient-to-b from-[#c93d2d] to-[#a7291c] text-[#fff9eb] shadow-xs"
                    : "border-[#cbb78c] bg-[#efe1bc] text-[#5e4124] hover:-translate-y-0.5 hover:bg-[#e7d09c]",
                )}
              >
                <Bookmark className="h-3 w-3" />
                Đăng ký
              </Link>
            </div>

            {/* Paper Form Content */}
            <div className="flex flex-1 flex-col justify-center">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
