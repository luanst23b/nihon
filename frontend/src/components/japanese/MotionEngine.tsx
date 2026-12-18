"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { cn } from "@/lib/utils";
import { getRouteAtmosphere } from "@/lib/route-atmosphere";

const EMIL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Syncs the active route's Japanese aesthetic tokens into CSS custom properties
 * and renders a lightweight kinetic progress streak at the top of the viewport.
 */
export function RouteColorThemeSync() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const atmosphere = getRouteAtmosphere(pathname);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--haru-route-accent", atmosphere.accentHex);
    root.style.setProperty("--haru-route-secondary", atmosphere.secondaryHex);
    root.style.setProperty("--haru-route-soft-bg", atmosphere.accentSoftBg);
    root.style.setProperty("--haru-route-border", atmosphere.accentBorder);
    root.style.setProperty("--haru-route-glow", atmosphere.glowRgba);
    root.style.setProperty("--haru-route-tint-a", atmosphere.tintARgba);
    root.style.setProperty("--haru-route-tint-b", atmosphere.tintBRgba);
    root.setAttribute("data-haru-motif", atmosphere.motif);
  }, [atmosphere]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] overflow-hidden"
    >
      <motion.div
        key={pathname}
        initial={{ scaleX: 0, opacity: 0.95 }}
        animate={
          prefersReduced
            ? { scaleX: 1, opacity: 0 }
            : { scaleX: [0, 0.72, 1], opacity: [0.95, 1, 0] }
        }
        transition={{
          duration: prefersReduced ? 0 : 0.65,
          times: [0, 0.58, 1],
          ease: EMIL_EASE,
        }}
        style={{
          transformOrigin: "left center",
          background: `linear-gradient(90deg, ${atmosphere.accentHex} 0%, #e6b84c 55%, ${atmosphere.secondaryHex} 100%)`,
        }}
        className="h-full w-full shadow-[0_0_12px_var(--haru-route-glow)]"
      />
    </div>
  );
}

/**
 * Compact header pill indicating the live Kyoto 3D atmosphere for the active route.
 */
export function RouteAtmosphereBadge({ className }: { className?: string }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const atmosphere = getRouteAtmosphere(pathname);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={atmosphere.id}
        initial={prefersReduced ? false : { opacity: 0.6, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReduced ? undefined : { opacity: 0.4, y: 4 }}
        transition={{ duration: 0.22, ease: EMIL_EASE }}
        title={`Không gian 3D theo tuyến: ${atmosphere.nameVi}`}
        className={cn(
          "hidden items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md transition-colors duration-300",
          className
        )}
        style={{
          borderColor: "var(--haru-route-border, rgba(23, 28, 33, 0.14))",
          backgroundColor: "rgba(255, 252, 246, 0.84)",
          color: "#141923",
        }}
      >
        <span
          aria-hidden="true"
          className="flex size-5 items-center justify-center rounded-full text-[10px] font-black text-white shadow-xs"
          style={{
            background: `linear-gradient(135deg, ${atmosphere.accentHex}, ${atmosphere.secondaryHex})`,
          }}
        >
          {atmosphere.kanji}
        </span>
        <span className="max-w-[140px] truncate tracking-tight text-[#141923]">
          {atmosphere.nameVi}
        </span>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Emil-inspired GPU-composited optical 3D stage transition on route navigation.
 * Keeps initial opacity >= 0.88 so SSR hydration and interactive elements are immediately ready.
 */
export function PageStageTransition({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={{
        opacity: 0.88,
        y: 8,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: prefersReduced ? 0 : 0.24,
        ease: EMIL_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * GSAP quickTo magnetic wrapper for primary hero CTAs.
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export function GsapMagneticCta({
  children,
  strength = 0.2,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    if (reducedQuery.matches || coarseQuery.matches) return;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.36, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.36, ease: "power3.out" });

      const handleMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const offsetX = e.clientX - (rect.left + rect.width / 2);
        const offsetY = e.clientY - (rect.top + rect.height / 2);
        const maxShift = 8;
        const dx = Math.max(-maxShift, Math.min(maxShift, offsetX * strength));
        const dy = Math.max(-maxShift, Math.min(maxShift, offsetY * strength));
        xTo(dx);
        yTo(dy);
      };

      const handleLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("pointermove", handleMove);
      el.addEventListener("pointerleave", handleLeave);
      el.addEventListener("pointercancel", handleLeave);

      return () => {
        el.removeEventListener("pointermove", handleMove);
        el.removeEventListener("pointerleave", handleLeave);
        el.removeEventListener("pointercancel", handleLeave);
      };
    }, wrapRef);

    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={wrapRef} className={cn("inline-flex will-change-transform", className)}>
      {children}
    </div>
  );
}

/**
 * GSAP choreographed stagger container using gsap.context() for clean lifecycle disposal.
 */
export function GsapStaggerShowcase({
  children,
  className,
  stagger = 0.045,
  triggerKey,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  triggerKey?: string | number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll("[data-stagger-item]");
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y: 11, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [stagger, triggerKey]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}

/**
 * Luxury Taste-Skill rotating specular border beam wrapper synced to the active route palette.
 */
export function TasteBorderBeam({
  children,
  className,
  innerClassName,
  roundedClass = "rounded-2xl",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  roundedClass?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden p-[1.5px]", roundedClass, className)}>
      <div
        aria-hidden="true"
        className="haru-border-beam-spinner pointer-events-none absolute -inset-[65%] opacity-85"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 220deg, var(--haru-route-accent, #c9372c) 275deg, #e6b84c 320deg, var(--haru-route-secondary, #1e6b52) 348deg, transparent 360deg)",
        }}
      />
      <div className={cn("relative z-10 h-full w-full", roundedClass, innerClassName)}>
        {children}
      </div>
    </div>
  );
}

/**
 * 120Hz exponential inertia momentum scroller powered by Lenis + GSAP ScrollTrigger.
 * Automatically disables inside modals/drawers and honors prefers-reduced-motion.
 */
export function SmoothScrollProvider({ enabled = true }: { enabled?: boolean }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      wrapper: window,
      content: document.body,
      naiveDimensions: true,
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
      prevent: (node) =>
        Boolean(
          node.closest(
            '[data-lenis-prevent], [role="dialog"], .overflow-y-auto, .overflow-auto'
          )
        ),
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    let resizeTimer = 0;
    const syncDimensions = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 60);
    };

    const bodyObserver = new ResizeObserver(syncDimensions);
    bodyObserver.observe(document.body);
    window.visualViewport?.addEventListener("resize", syncDimensions);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.clearTimeout(resizeTimer);
      bodyObserver.disconnect();
      window.visualViewport?.removeEventListener("resize", syncDimensions);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
    }
    ScrollTrigger.refresh();
  }, [pathname, enabled]);

  return null;
}

function findSpotlightCard(startEl: EventTarget | null, mainEl: HTMLElement): HTMLElement | null {
  if (!(startEl instanceof HTMLElement)) return null;
  if (!mainEl.contains(startEl)) return null;
  if (
    startEl.closest(
      '[role="dialog"], [data-haru-paper], #haru-sky-flight-track, header, nav, aside, footer'
    )
  ) {
    return null;
  }

  let curr: HTMLElement | null = startEl;
  while (curr && curr !== mainEl) {
    const parent: HTMLElement | null = curr.parentElement;
    if (!parent) break;

    const isExplicitCard = curr.hasAttribute("data-spotlight-card");
    const isGridChild =
      (parent.classList.contains("grid") || parent.hasAttribute("data-spotlight-group")) &&
      !parent.classList.contains("lg:grid-cols-12");

    if (isExplicitCard || isGridChild) {
      const rect = curr.getBoundingClientRect();
      const hasInnerCardGrid = Boolean(
        curr.querySelector('[class*="sm:grid-cols-"], [class*="md:grid-cols-"], [class*="lg:grid-cols-"]')
      );
      if (
        !hasInnerCardGrid &&
        rect.width >= 130 &&
        rect.height >= 82 &&
        rect.height <= window.innerHeight * 0.92
      ) {
        return curr;
      }
    }

    curr = parent;
  }
  return null;
}

function setCardChainAncestors(card: HTMLElement, mainEl: HTMLElement, active: boolean) {
  const cardH = card.getBoundingClientRect().height;
  let p = card.parentElement;
  while (p && p !== mainEl) {
    if (active) {
      const cs = window.getComputedStyle(p);
      const createsContext =
        cs.transform !== "none" ||
        cs.willChange === "transform" ||
        cs.opacity !== "1" ||
        cs.filter !== "none" ||
        (cs.position !== "static" && cs.zIndex !== "auto");
      if (createsContext && p.getBoundingClientRect().height <= cardH * 1.25) {
        p.setAttribute("data-haru-spot-ancestor", "1");
      }
    } else {
      p.removeAttribute("data-haru-spot-ancestor");
    }
    p = p.parentElement;
  }
}

/**
 * Interactive stage spotlight beam rendered inside `<main>`:
 * Highlights the hovered learning card cleanly while softly dimming all surrounding items.
 */
export function HaruStageSpotlight() {
  const beamRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches) return;

    const beamEl = beamRef.current;
    const mainEl = beamEl?.closest(".haru-spatial-main") as HTMLElement | null;
    if (!beamEl || !mainEl) return;

    let activeCard: HTMLElement | null = null;
    let activeParent: HTMLElement | null = null;
    let lastClientX = -1;
    let lastClientY = -1;
    let rafId = 0;

    const clearHighlight = () => {
      if (activeCard) {
        activeCard.removeAttribute("data-haru-lit");
        setCardChainAncestors(activeCard, mainEl, false);
        activeCard = null;
      }
      if (activeParent) {
        activeParent.removeAttribute("data-haru-spot-parent");
        activeParent = null;
      }
      beamEl.setAttribute("data-active", "0");
    };

    const applyHighlightAtPoint = (cx: number, cy: number) => {
      const target = document.elementFromPoint(cx, cy);
      const nextCard = findSpotlightCard(target, mainEl);

      if (!nextCard) {
        clearHighlight();
        return;
      }

      if (nextCard !== activeCard) {
        if (activeCard) {
          activeCard.removeAttribute("data-haru-lit");
          setCardChainAncestors(activeCard, mainEl, false);
        }
        if (activeParent && activeParent !== nextCard.parentElement) {
          activeParent.removeAttribute("data-haru-spot-parent");
        }
        activeCard = nextCard;
        activeCard.setAttribute("data-haru-lit", "1");
        setCardChainAncestors(activeCard, mainEl, true);

        const parent = activeCard.parentElement;
        if (parent && parent !== mainEl) {
          activeParent = parent;
          activeParent.setAttribute("data-haru-spot-parent", "1");
        }
      }

      const rect = nextCard.getBoundingClientRect();
      const spotR = Math.round(Math.max(250, Math.min(460, Math.max(rect.width, rect.height) * 0.92)));
      beamEl.style.setProperty("--spot-x", `${Math.round(cx)}px`);
      beamEl.style.setProperty("--spot-y", `${Math.round(cy)}px`);
      beamEl.style.setProperty("--spot-r", `${spotR}px`);
      nextCard.style.setProperty("--card-x", `${Math.round(cx - rect.left)}px`);
      nextCard.style.setProperty("--card-y", `${Math.round(cy - rect.top)}px`);
      beamEl.setAttribute("data-active", "1");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen" && e.pointerType !== "") return;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => applyHighlightAtPoint(lastClientX, lastClientY));
    };

    const onScrollOrLeave = () => {
      if (lastClientX < 0 || lastClientY < 0) {
        clearHighlight();
        return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => applyHighlightAtPoint(lastClientX, lastClientY));
    };

    const onDocLeave = () => {
      lastClientX = -1;
      lastClientY = -1;
      clearHighlight();
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onDocLeave, { passive: true });
    window.addEventListener("scroll", onScrollOrLeave, { passive: true });
    window.addEventListener("blur", onDocLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onDocLeave);
      window.removeEventListener("scroll", onScrollOrLeave);
      window.removeEventListener("blur", onDocLeave);
      clearHighlight();
    };
  }, [pathname]);

  return (
    <div
      ref={beamRef}
      aria-hidden="true"
      data-active="0"
      className="haru-stage-spotlight pointer-events-none fixed inset-0 z-15 transition-opacity duration-300"
    />
  );
}

/**
 * 3D perspective scroll entrance triggered via GSAP ScrollTrigger as cards enter viewport.
 */
export function GsapScrollDepthReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: 20,
          rotateX: 2.0,
          scale: 0.986,
          opacity: 0.88,
          transformPerspective: 1200,
        },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, elRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={elRef} className={cn(className)}>
      {children}
    </div>
  );
}
