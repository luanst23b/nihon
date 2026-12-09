"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useIsFetching } from "@tanstack/react-query";

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFetching = useIsFetching();
  const [navigating, setNavigating] = useState(false);

  // Stop navigation bar once route settles
  useEffect(() => {
    const id = requestAnimationFrame(() => setNavigating(false));
    return () => cancelAnimationFrame(id);
  }, [pathname, searchParams]);

  // Listen to internal link clicks to trigger instant feedback bar
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (
        !href ||
        href.startsWith("http") ||
        href.startsWith("#") ||
        target.getAttribute("target") === "_blank"
      ) {
        return;
      }
      const currentFull = `${window.location.pathname}${window.location.search}`;
      if (href !== currentFull && href !== window.location.pathname) {
        setNavigating(true);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  const active = navigating || isFetching > 0;
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-0.5 overflow-hidden bg-[#d6e2d3]/60"
    >
      <div
        className={
          navigating
            ? "h-full w-2/3 animate-pulse rounded-r-full bg-[#2b5d44] transition-all duration-300"
            : "h-full w-1/3 animate-pulse rounded-r-full bg-[#4b8365] transition-all duration-300"
        }
      />
    </div>
  );
}

