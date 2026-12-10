"use client";

type ConfettiModule = typeof import("canvas-confetti");
type ConfettiShape = ReturnType<ConfettiModule["shapeFromPath"]>;

let cachedShapes: {
  bambooLeaf: ConfettiShape;
  sakuraPetal: ConfettiShape;
} | null = null;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

async function loadBotanicalShapes(confettiFn: ConfettiModule) {
  if (cachedShapes) return cachedShapes;
  const bambooLeaf = confettiFn.shapeFromPath({
    path: "M12 1C6.2 6.8 4.2 13.5 6.4 19.2c4.4-1.3 9.4-5.8 10.6-12.5C15.5 4.2 13.8 2.2 12 1z",
  });
  const sakuraPetal = confettiFn.shapeFromPath({
    path: "M10 1c3.2 2.4 5.2 6.4 3.6 10.8-2.1 2.4-5.1 3.4-7.2 1.1C4.4 9.5 6.4 4.2 10 1z",
  });
  cachedShapes = { bambooLeaf, sakuraPetal };
  return cachedShapes;
}

let cachedInstance: ReturnType<ConfettiModule["create"]> | null = null;

function getConfettiInstance(confettiFn: ConfettiModule) {
  if (!cachedInstance) {
    cachedInstance = confettiFn.create(undefined, {
      resize: true,
      useWorker: false,
      disableForReducedMotion: true,
    });
  }
  return cachedInstance;
}

/**
 * Dynamically imports canvas-confetti ONLY on user achievement milestones,
 * keeping initial SEO/LCP bundles completely untouched (0 KB overhead).
 */
export async function celebrateBambooSakura(
  intensity: "soft" | "grand" = "soft",
  origin?: { x?: number; y?: number },
): Promise<void> {
  if (typeof window === "undefined" || prefersReducedMotion()) return;

  try {
    const mod = await import("canvas-confetti");
    const confetti = mod.default;
    const fire = getConfettiInstance(confetti);
    const { bambooLeaf, sakuraPetal } = await loadBotanicalShapes(confetti);

    const colors = [
      "#2a543d", // Xanh trúc
      "#3d6e50", // Lá tre non
      "#e27888", // Hoa anh đào
      "#f2b5be", // Cánh hoa nhạt
      "#d4b776", // Vàng trúc
      "#b33022", // Đỏ chu sa
    ];

    if (intensity === "soft") {
      await fire({
        particleCount: 24,
        spread: 58,
        startVelocity: 24,
        gravity: 0.72,
        decay: 0.92,
        drift: 0.35,
        ticks: 165,
        scalar: 1.05,
        shapes: [bambooLeaf, sakuraPetal],
        colors,
        origin: { x: origin?.x ?? 0.5, y: origin?.y ?? 0.62 },
        disableForReducedMotion: true,
        zIndex: 120,
      });
      return;
    }

    // Grand two-sided cherry blossom & bamboo leaf shower for completed lessons / quizzes
    await Promise.all([
      fire({
        particleCount: 38,
        angle: 62,
        spread: 56,
        startVelocity: 36,
        gravity: 0.68,
        decay: 0.92,
        drift: 0.45,
        ticks: 210,
        scalar: 1.15,
        shapes: [bambooLeaf, sakuraPetal],
        colors,
        origin: { x: 0.16, y: 0.66 },
        disableForReducedMotion: true,
        zIndex: 120,
      }),
      fire({
        particleCount: 38,
        angle: 118,
        spread: 56,
        startVelocity: 36,
        gravity: 0.68,
        decay: 0.92,
        drift: -0.45,
        ticks: 210,
        scalar: 1.15,
        shapes: [bambooLeaf, sakuraPetal],
        colors,
        origin: { x: 0.84, y: 0.66 },
        disableForReducedMotion: true,
        zIndex: 120,
      }),
    ]);
  } catch {
    // Graceful no-op if chunk loading is interrupted offline
  }
}

