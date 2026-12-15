"use client";

import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { BambooSidebarContent } from "@/components/bamboo-sidebar";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import {
  BookCenterSpine,
  BookClosedFrontCover,
  BookLeftCoverPage,
} from "@/components/auth/BookCoverFaces";
import { cn } from "@/lib/utils";

interface DockedHandoffState {
  destination: string;
  isAdmin: boolean;
  isPro: boolean;
  fadingOut: boolean;
}

interface LogoutAnimState {
  phase: "prep" | "animate" | "dissolve";
  pathname: string;
  isAdmin: boolean;
  isPro: boolean;
  vw: number;
  vh: number;
}

interface AuthBookTransitionContextValue {
  dockedHandoff: DockedHandoffState | null;
  justEnteredFromBook: boolean;
  isLogoutAnimating: boolean;
  activateDockedHandoff: (opts: {
    destination: string;
    isAdmin?: boolean;
    isPro?: boolean;
  }) => void;
  startLogoutToBook: (opts: {
    pathname: string;
    isAdmin?: boolean;
    isPro?: boolean;
  }) => void;
}

const AuthBookTransitionContext =
  createContext<AuthBookTransitionContextValue | null>(null);

export function AuthBookTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [dockedHandoff, setDockedHandoff] = useState<DockedHandoffState | null>(
    null,
  );
  const [justEnteredFromBook, setJustEnteredFromBook] = useState(false);
  const [logoutAnim, setLogoutAnim] = useState<LogoutAnimState | null>(null);

  const logoutLockRef = useRef(false);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handoffTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const logoutTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearLogoutTimers = useCallback(() => {
    logoutTimersRef.current.forEach((t) => clearTimeout(t));
    logoutTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      if (handoffTimerRef.current) clearTimeout(handoffTimerRef.current);
      clearLogoutTimers();
    };
  }, [clearLogoutTimers]);

  // Dismiss docked sidebar handoff once route changes off /login or /register
  useEffect(() => {
    if (!dockedHandoff) return;
    const isAuth = pathname === "/login" || pathname === "/register";
    if (isAuth) return;

    const t1 = setTimeout(() => {
      setDockedHandoff((prev) => (prev ? { ...prev, fadingOut: true } : null));
    }, 110);
    const t2 = setTimeout(() => {
      setDockedHandoff(null);
    }, 340);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [dockedHandoff, pathname]);

  // Dissolve reverse logout overlay shortly after /login mounts underneath
  useEffect(() => {
    if (!logoutAnim || pathname !== "/login") return;
    if (logoutAnim.phase !== "animate") return;

    const t1 = setTimeout(() => {
      setLogoutAnim((prev) =>
        prev ? { ...prev, phase: "dissolve" } : null,
      );
    }, 90);
    const t2 = setTimeout(() => {
      setLogoutAnim(null);
      logoutLockRef.current = false;
    }, 280);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [logoutAnim, pathname]);

  const activateDockedHandoff = useCallback(
    ({
      destination,
      isAdmin = false,
      isPro = false,
    }: {
      destination: string;
      isAdmin?: boolean;
      isPro?: boolean;
    }) => {
      setDockedHandoff({
        destination,
        isAdmin,
        isPro,
        fadingOut: false,
      });
      setJustEnteredFromBook(true);

      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
      enterTimerRef.current = setTimeout(() => {
        setJustEnteredFromBook(false);
      }, 900);

      if (handoffTimerRef.current) clearTimeout(handoffTimerRef.current);
      handoffTimerRef.current = setTimeout(() => {
        setDockedHandoff(null);
      }, 2600);
    },
    [],
  );

  const startLogoutToBook = useCallback(
    ({
      pathname: curPath,
      isAdmin = false,
      isPro = false,
    }: {
      pathname: string;
      isAdmin?: boolean;
      isPro?: boolean;
    }) => {
      if (logoutLockRef.current) return;
      logoutLockRef.current = true;
      clearLogoutTimers();

      if (typeof window === "undefined") {
        void signOut({ redirect: false }).finally(() => {
          router.push("/login");
          router.refresh();
          logoutLockRef.current = false;
        });
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setLogoutAnim({
        phase: "prep",
        pathname: curPath,
        isAdmin,
        isPro,
        vw,
        vh,
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setLogoutAnim((prev) =>
            prev ? { ...prev, phase: "animate" } : null,
          );
        });
      });

      const isMobile = vw < 768;
      const finishDelay = isMobile ? 760 : 1420;

      const tNav = setTimeout(() => {
        void signOut({ redirect: false })
          .catch(() => undefined)
          .finally(() => {
            router.push("/login");
            router.refresh();
          });
      }, finishDelay);

      const tFailsafe = setTimeout(() => {
        setLogoutAnim(null);
        logoutLockRef.current = false;
      }, 2800);

      logoutTimersRef.current = [tNav, tFailsafe];
    },
    [clearLogoutTimers, router],
  );

  return (
    <AuthBookTransitionContext.Provider
      value={{
        dockedHandoff,
        justEnteredFromBook,
        isLogoutAnimating: Boolean(logoutAnim),
        activateDockedHandoff,
        startLogoutToBook,
      }}
    >
      {children}
      {dockedHandoff && <DockedSidebarHandoff state={dockedHandoff} />}
      {logoutAnim && <LogoutBookOverlay state={logoutAnim} />}
    </AuthBookTransitionContext.Provider>
  );
}

export function useAuthBookTransition(): AuthBookTransitionContextValue {
  const ctx = useContext(AuthBookTransitionContext);
  if (!ctx) {
    return {
      dockedHandoff: null,
      justEnteredFromBook: false,
      isLogoutAnimating: false,
      activateDockedHandoff: () => undefined,
      startLogoutToBook: () => undefined,
    };
  }
  return ctx;
}

/**
 * Keeps the folded 228px Bamboo Sidebar pinned cleanly across the instant /login
 * unmounts and /courses (or callbackUrl) mounts so there is zero flicker.
 */
function DockedSidebarHandoff({ state }: { state: DockedHandoffState }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 hidden h-dvh w-[228px] overflow-hidden border-r-2 border-[#8c6534] shadow-[4px_0_18px_-4px_rgba(43,29,20,0.22)] transition-opacity duration-200 lg:block",
        state.fadingOut ? "opacity-0" : "opacity-100",
      )}
    >
      <BambooSidebarContent
        pathname={state.destination}
        isAdmin={state.isAdmin}
        isPro={state.isPro}
        isPreview
      />
    </div>
  );
}

/**
 * Reverse animation overlay triggered on Sign Out:
 * Sidebar items cross-fade back into the Bamboo cover, detach from the left edge
 * to center-left, and swing the right folio leaf open (-180deg -> 0deg).
 */
function LogoutBookOverlay({ state }: { state: LogoutAnimState }) {
  const isPrep = state.phase === "prep";
  const isDissolve = state.phase === "dissolve";
  const isMobile = state.vw < 768;

  if (isMobile) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-auto fixed inset-0 z-[70] flex items-center justify-center px-4 transition-opacity duration-300",
          isDissolve ? "opacity-0" : "opacity-100",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-[#f7f2e5] haru-genkou-grid transition-opacity duration-300",
            isPrep ? "opacity-0" : "opacity-100",
          )}
        />
        <div
          style={{ perspective: "1200px" }}
          className="relative z-10 w-full max-w-md"
        >
          <div
            className={cn(
              "overflow-hidden rounded-3xl border-[1.5px] border-[#b99b63] bg-[#fdf9ee] shadow-[0_24px_56px_-18px_rgba(43,29,20,0.34)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isPrep
                ? "scale-90 -translate-y-6 opacity-25 [transform:rotateX(-12deg)]"
                : "scale-100 translate-y-0 opacity-100 [transform:rotateX(0deg)]",
            )}
          >
            <div className="bamboo-column-mat flex items-center justify-between border-b border-[#8c6534] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <CarvedSealStamp kanji="春" tone="vermilion" size="sm" />
                <span className="text-xs font-extrabold tracking-widest text-[#b33022] uppercase">
                  THƯ PHÒNG TRÚC GIẢN HARU
                </span>
              </div>
              <CarvedSealStamp kanji="春風" tone="vermilion" size="xs" />
            </div>
            <div className="space-y-2 p-6 text-center">
              <p className="text-xs font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
                Tài khoản học viên
              </p>
              <p className="text-xl font-extrabold text-[#1a0f08]">
                Đang mở lại trang Đăng nhập...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalBookW = Math.min(920, state.vw - 48);
  const halfW = Math.round(totalBookW / 2);
  const bookH = Math.min(600, state.vh - 64);
  const targetLeft = Math.round((state.vw - totalBookW) / 2);
  const targetTop = Math.round((state.vh - bookH) / 2);

  return (
    <div
      aria-hidden="true"
      style={{ perspective: "1800px" }}
      className={cn(
        "pointer-events-auto fixed inset-0 z-[70] transition-opacity duration-220",
        isDissolve ? "opacity-0" : "opacity-100",
      )}
    >
      {/* Washi paper full-screen curtain fading in smoothly over workspace */}
      <div
        style={{ willChange: "opacity" }}
        className={cn(
          "absolute inset-0 bg-[#f7f2e5] haru-genkou-grid transition-opacity duration-360 ease-out",
          isPrep ? "opacity-0" : "opacity-100",
        )}
      />

      {/* Crisp Un-scaled Docked Bamboo Sidebar snapshot dissolving smoothly at left edge */}
      <div
        style={{
          willChange: "transform, opacity",
          transform: isPrep
            ? "translate3d(0px, 0px, 0) scale3d(1, 1, 1)"
            : "translate3d(-10px, 0px, 0) scale3d(0.985, 0.985, 1)",
          opacity: isPrep ? 1 : 0,
          transition: "opacity 220ms ease-out, transform 240ms ease-out",
        }}
        className="fixed top-0 left-0 z-20 h-dvh w-[228px] overflow-hidden border-r-2 border-[#8c6534] shadow-[4px_0_18px_-4px_rgba(43,29,20,0.22)]"
      >
        <BambooSidebarContent
          pathname={state.pathname}
          isAdmin={state.isAdmin}
          isPro={state.isPro}
          isPreview
        />
      </div>

      {/* Pure GPU FLIP Moving Book Container: glides & expands via translate3d + scale3d ONLY */}
      <div
        style={{
          left: targetLeft,
          top: targetTop,
          width: halfW,
          height: bookH,
          transformOrigin: "left top",
          transformStyle: "preserve-3d",
          willChange: "transform",
          transform: isPrep
            ? `translate3d(${-targetLeft}px, ${-targetTop}px, 0) scale3d(${228 / halfW}, ${state.vh / bookH}, 1)`
            : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
          transition: "transform 780ms cubic-bezier(0.22, 1, 0.36, 1) 140ms",
        }}
        className={cn(
          "fixed z-10 border-[1.5px] border-[#b99b63] bg-[#d9bf88] shadow-[0_24px_56px_-18px_rgba(43,29,20,0.38)]",
          isPrep ? "rounded-none" : "rounded-l-3xl",
        )}
      >
        {/* Left Inner Cover visible once Right Leaf swings open */}
        <div
          className={cn(
            "absolute inset-0 z-10 overflow-hidden transition-opacity duration-280",
            isPrep ? "rounded-none opacity-0" : "rounded-l-3xl opacity-100 delay-[780ms]",
          )}
        >
          <BookLeftCoverPage mode="login" />
        </div>

        {/* Closed Book Outer Cover revealed immediately as Sidebar dissolves */}
        <div
          className={cn(
            "absolute inset-0 z-0 overflow-hidden transition-opacity duration-240",
            isPrep ? "rounded-none opacity-85" : "rounded-l-3xl opacity-100",
          )}
        >
          <BookClosedFrontCover />
        </div>

        {/* Center Spine appearing smoothly once spread opens */}
        <div
          className={cn(
            "pointer-events-none absolute top-0 right-0 z-20 h-full transition-opacity duration-300 delay-[820ms]",
            isPrep ? "opacity-0" : "opacity-100",
          )}
        >
          <BookCenterSpine />
        </div>

        {/* Hinged Right Leaf unfolding (-180deg -> 0deg) */}
        <div
          style={{
            left: "100%",
            top: 0,
            width: "100%",
            height: "100%",
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            willChange: "transform",
            transform: isPrep
              ? "rotateY(-180deg) translateZ(2px)"
              : "rotateY(0deg) translateZ(0px)",
            transition:
              "transform 580ms cubic-bezier(0.32, 0.72, 0.22, 1) 780ms",
          }}
          className="absolute z-30"
        >
          {/* Back Face (seen while folded at -180deg) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(2px)",
            }}
            className="absolute inset-0 overflow-hidden rounded-l-3xl border-[1.5px] border-[#b99b63] shadow-xl"
          >
            <BookClosedFrontCover />
          </div>

          {/* Front Face (Washi login page preview appearing on the right) */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col justify-center overflow-hidden rounded-r-3xl border-[1.5px] border-l-0 border-[#b99b63] bg-[#fdf9ee] p-7 shadow-[inset_16px_0_24px_-18px_rgba(43,29,20,0.2)]"
          >
            <div className="space-y-2">
              <div className="text-xs font-extrabold tracking-[0.14em] text-[#b33022] uppercase">
                Tài khoản học viên
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-[#1a0f08]">
                Đăng nhập Haru Japanese
              </div>
              <p className="text-sm text-[#6b4f39]">
                Tiếp tục lộ trình học và ôn tập Flashcard của bạn
              </p>
            </div>
            <div className="mt-6 space-y-3 opacity-60">
              <div className="h-11 rounded-xl border border-[#dfd2b5] bg-white" />
              <div className="h-10 rounded-xl border border-[#dfd2b5] bg-white" />
              <div className="h-10 rounded-xl border border-[#dfd2b5] bg-white" />
              <div className="h-11 rounded-xl bg-[#2a543d]/85" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
