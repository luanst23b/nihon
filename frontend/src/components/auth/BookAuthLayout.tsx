"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession, useSession } from "next-auth/react";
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
  /** Left half folio rect (only the half-book anchor for zero-reflow FLIP). */
  left: number;
  top: number;
  width: number;
  height: number;
  vw: number;
  vh: number;
  destination: string;
  isAdmin: boolean;
  isPro: boolean;
}

const SIDEBAR_WIDTH = 228;

export const BookAuthLayout = forwardRef<
  BookAuthLayoutHandle,
  BookAuthLayoutProps
>(function BookAuthLayout({ mode, callbackUrl, children }, ref) {
  const router = useRouter();
  const { data: session } = useSession();
  const { activateDockedHandoff } = useAuthBookTransition();

  const bookInnerRef = useRef<HTMLDivElement>(null);
  const leftPageRef = useRef<HTMLDivElement>(null);
  const foldLockRef = useRef(false);
  const [fold, setFold] = useState<FoldCapture | null>(null);
  const [tabFlipping, setTabFlipping] = useState(false);

  const isDefaultDest = callbackUrl === "/courses" || callbackUrl === "/";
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

      const latestSession = await getSession().catch(() => null);
      const role = latestSession?.user?.role ?? session?.user?.role;
      const plan = latestSession?.user?.plan ?? session?.user?.plan;
      const isAdmin = role === "ADMIN";
      const isPro = plan === "PRO" || isAdmin;

      if (typeof window === "undefined") {
        activateDockedHandoff({ destination, isAdmin, isPro });
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;
      const spreadRect = bookInnerRef.current?.getBoundingClientRect();
      const leftRect = leftPageRef.current?.getBoundingClientRect();

      if (!leftRect || mobile) {
        setFold({
          phase: "prep",
          mobile: true,
          left: spreadRect?.left ?? 16,
          top: spreadRect?.top ?? 24,
          width: spreadRect?.width ?? vw - 32,
          height: spreadRect?.height ?? vh - 48,
          vw,
          vh,
          destination,
          isAdmin,
          isPro,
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
        return;
      }

      setFold({
        phase: "prep",
        mobile: false,
        left: leftRect.left,
        top: leftRect.top,
        width: leftRect.width,
        height: leftRect.height,
        vw,
        vh,
        destination,
        isAdmin,
        isPro,
      });

      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setFold((prev) => (prev ? { ...prev, phase: "animate" } : null));
            setTimeout(() => {
              activateDockedHandoff({ destination, isAdmin, isPro });
              resolve();
            }, 1520);
          });
        });
      });
    },
    [activateDockedHandoff, session?.user?.plan, session?.user?.role],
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
    e.preventDefault();
    setTabFlipping(true);
    setTimeout(() => {
      router.push(href);
    }, 170);
  };

  const isFoldingDesktop = Boolean(fold && !fold.mobile);
  const isAnimatingDesktop = fold?.phase === "animate" && !fold.mobile;
  const isAnimatingMobile = fold?.phase === "animate" && fold.mobile;

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center px-3 py-6 sm:px-6 sm:py-8">
      {/* Main Centered Open Book Container (keeps static layout untouched; hidden smoothly during GPU overlay) */}
      <div
        ref={bookInnerRef}
        style={
          fold?.mobile
            ? {
                perspective: "1200px",
                transformOrigin: "left center",
                willChange: "transform, opacity",
                transform: isAnimatingMobile
                  ? "translate3d(-34%, 0, 0) rotateY(-24deg) scale3d(0.86, 0.96, 1)"
                  : "translate3d(0, 0, 0) rotateY(0deg) scale3d(1, 1, 1)",
                opacity: isAnimatingMobile ? 0 : 1,
                transition:
                  "transform 800ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease-out 260ms",
              }
            : {
                perspective: "1600px",
                transformStyle: "preserve-3d",
              }
        }
        className={cn(
          "relative flex w-full max-w-[460px] flex-col md:max-w-[920px] md:min-h-[600px] md:flex-row md:items-stretch",
          isFoldingDesktop && "invisible pointer-events-none",
          fold?.mobile && "pointer-events-none",
        )}
      >
        {/* Outer left layered paper edges (desktop book depth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2.5 -left-2 hidden w-2.5 rounded-l-xl border border-r-0 border-[#b99b63] bg-gradient-to-r from-[#dfd0ac] via-[#f4e8ca] to-[#e9d8b0] shadow-md md:block"
        />

        {/* Outer right layered paper edges (desktop book depth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-2.5 -right-2 hidden w-2.5 rounded-r-xl border border-l-0 border-[#b99b63] bg-gradient-to-l from-[#dfd0ac] via-[#f4e8ca] to-[#e9d8b0] shadow-md md:block"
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
          ref={leftPageRef}
          className="relative z-10 hidden w-1/2 overflow-hidden rounded-l-3xl border-[1.5px] border-r-0 border-[#b99b63] shadow-[0_20px_50px_-20px_rgba(43,29,20,0.34)] md:block"
        >
          <BookLeftCoverPage mode={mode} />
        </div>

        {/* Center 3D Book Spine ("Gáy sách ở giữa") pinned at 0px flex seam */}
        <div className="pointer-events-none relative z-15 hidden w-0 shrink-0 items-stretch justify-center overflow-visible md:flex">
          <BookCenterSpine />
        </div>

        {/* Right Page ("Trang biểu mẫu" + Bookmark Ribbon Tab) */}
        <div
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            transform: tabFlipping
              ? "rotateY(-16deg) scale(0.988)"
              : "rotateY(0deg)",
            transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative z-20 w-full md:w-1/2"
        >
          <div className="animate-book-page-arrive relative flex h-full flex-col justify-between rounded-b-3xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-[inset_16px_0_26px_-20px_rgba(43,29,20,0.22),0_20px_50px_-20px_rgba(43,29,20,0.3)] md:rounded-b-none md:rounded-r-3xl md:border-l-0">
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

      {/* Pure GPU Compositor Book-Fold-to-Sidebar Flight Overlay (Desktop >= 768px) */}
      {isFoldingDesktop && fold && (
        <div
          aria-hidden="true"
          style={{ perspective: "1800px" }}
          className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        >
          {/* Flying Half-Book Anchor: transforms smoothly using translate3d + scale3d ONLY */}
          <div
            style={{
              position: "fixed",
              left: fold.left,
              top: fold.top,
              width: fold.width,
              height: fold.height,
              transformOrigin: "left top",
              transformStyle: "preserve-3d",
              willChange: "transform",
              transform: isAnimatingDesktop
                ? `translate3d(${-fold.left}px, ${-fold.top}px, 0) scale3d(${SIDEBAR_WIDTH / fold.width}, ${fold.vh / fold.height}, 1)`
                : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
              // Giai đoạn 1 (0->560ms): gấp gọn sách ở giữa; Giai đoạn 2 (540->1360ms): bay từ từ sang mép trái
              transition:
                "transform 820ms cubic-bezier(0.22, 1, 0.36, 1) 540ms",
            }}
          >
            {/* Inner Left Cover Page + realistic closing cast-shadow */}
            <div
              className={cn(
                "relative h-full w-full overflow-hidden border-[1.5px] border-[#b99b63] shadow-[0_24px_56px_-18px_rgba(43,29,20,0.4)]",
                isAnimatingDesktop ? "rounded-none" : "rounded-l-3xl",
              )}
            >
              <BookLeftCoverPage mode={mode} />
              <div
                style={{ willChange: "opacity" }}
                className={cn(
                  "pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1a0f08]/25 via-[#1a0f08]/45 to-[#1a0f08]/65 transition-opacity duration-540 ease-out",
                  isAnimatingDesktop ? "opacity-100" : "opacity-0",
                )}
              />
            </div>

            {/* Hinged Right Leaf folding smoothly over the Left Cover (-180deg) */}
            <div
              style={{
                position: "absolute",
                left: fold.width,
                top: 0,
                width: fold.width,
                height: fold.height,
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                willChange: "transform",
                transform: isAnimatingDesktop
                  ? "rotateY(-180deg) translateZ(2px)"
                  : "rotateY(0deg) translateZ(1px)",
                transition: "transform 580ms cubic-bezier(0.32, 0.72, 0.22, 1)",
              }}
            >
              {/* Front Face of Closing Right Page (Washi sheet facsimile) */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-3xl border-[1.5px] border-l-0 border-[#b99b63] bg-[#fdf9ee] p-7 shadow-[inset_18px_0_28px_-20px_rgba(43,29,20,0.28)]"
              >
                <div className="flex items-center justify-between border-b border-[#dfd2b5] pb-3">
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#8c6534] uppercase">
                    {mode === "register" ? "Ghi danh hoàn tất" : "Đang vào thư phòng"}
                  </span>
                  <span className="rounded-full bg-[#2a543d] px-2.5 py-0.5 text-[10px] font-bold text-[#fff9eb]">
                    Haru Japanese
                  </span>
                </div>
                <div className="my-auto space-y-3 opacity-55">
                  <div className="h-3 w-32 rounded bg-[#d9c79c]" />
                  <div className="h-6 w-56 rounded bg-[#cbb78c]" />
                  <div className="h-10 rounded-xl border border-[#dfd2b5] bg-white" />
                  <div className="h-10 rounded-xl border border-[#dfd2b5] bg-white" />
                  <div className="h-11 rounded-xl bg-[#2a543d]/80" />
                </div>
                <div className="h-2 w-24 rounded bg-[#e8d9b4]" />
              </div>

              {/* Back Face (Closed Bamboo Outer Front Cover revealed at -180deg) */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(2px)",
                }}
                className={cn(
                  "absolute inset-0 overflow-hidden border-[1.5px] border-[#b99b63] shadow-[0_20px_48px_-14px_rgba(43,29,20,0.42)]",
                  isAnimatingDesktop ? "rounded-none" : "rounded-l-3xl",
                )}
              >
                <div
                  style={{ willChange: "opacity" }}
                  className={cn(
                    "h-full w-full transition-opacity duration-360 ease-out",
                    isAnimatingDesktop ? "opacity-0 delay-[1100ms]" : "opacity-100",
                  )}
                >
                  <BookClosedFrontCover />
                </div>
              </div>
            </div>
          </div>

          {/* Un-scaled, razor-sharp 228px Bamboo Sidebar target landing flush at left edge */}
          <div
            style={{
              willChange: "transform, opacity",
              transform: isAnimatingDesktop
                ? "translate3d(0px, 0px, 0) scale3d(1, 1, 1)"
                : "translate3d(-12px, 0px, 0) scale3d(0.985, 0.985, 1)",
              opacity: isAnimatingDesktop ? 1 : 0,
              transition:
                "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1) 1080ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) 1080ms",
            }}
            className="fixed top-0 left-0 h-dvh w-[228px] overflow-hidden border-r-2 border-[#8c6534] shadow-[4px_0_18px_-4px_rgba(43,29,20,0.22)]"
          >
            <BambooSidebarContent
              pathname={fold.destination || "/courses"}
              isAdmin={fold.isAdmin}
              isPro={fold.isPro}
              isPreview
            />
          </div>
        </div>
      )}
    </div>
  );
});
