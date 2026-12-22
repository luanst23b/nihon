"use client";

import { getRouteAtmosphere } from "@/lib/route-atmosphere";
import { cn } from "@/lib/utils";

/**
 * Static Japanese Scenery Backdrop:
 * Lightweight, zero-GPU fixed wallpaper using `/images/japan-hero-fuji.webp`
 * with a soft morning washi mist gradient for crisp text readability.
 */
export function HaruFullWeb3DBackdrop({
  pathname,
  enabled = true,
  className,
}: {
  pathname: string;
  enabled?: boolean;
  className?: string;
}) {
  if (!enabled) return null;

  const atmo = getRouteAtmosphere(pathname);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f8f6f1]",
        className
      )}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/japan-hero-fuji.webp')" }}
      />
      {/* Subtle route atmosphere tint */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${atmo.tintARgba} 0%, transparent 55%), radial-gradient(circle at 20% 85%, ${atmo.tintBRgba} 0%, transparent 55%)`,
        }}
      />
      {/* Light morning mist gradient on the left ensures crisp dark-ink headline readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(252, 248, 242, 0.72) 0%, rgba(252, 248, 242, 0.36) 46%, rgba(252, 248, 242, 0.08) 100%)",
        }}
      />
    </div>
  );
}
