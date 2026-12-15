"use client";

let audioCtx: AudioContext | null = null;

/**
 * Plays a gentle, short synthesized paper-turn rustle (~130ms, low volume)
 * using Web Audio filtered noise — zero external audio file requests.
 */
export function playPaperTurnSound(direction: "next" | "prev" = "next"): void {
  if (typeof window === "undefined") return;
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;

    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      void audioCtx.resume().catch(() => undefined);
    }

    const duration = 0.14;
    const sampleRate = audioCtx.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < frameCount; i++) {
      const t = i / frameCount;
      // Gentle arch envelope peaking around 35% of the turn
      const env = Math.sin(Math.PI * t) * Math.pow(1 - t, 0.45);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(
      direction === "next" ? 1350 : 1150,
      audioCtx.currentTime,
    );
    filter.frequency.exponentialRampToValueAtTime(
      direction === "next" ? 720 : 880,
      audioCtx.currentTime + duration,
    );
    filter.Q.value = 0.9;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioCtx.currentTime + duration,
    );

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    source.start();
  } catch {
    // Audio playback is purely optional; ignore blocked/unsupported browsers
  }
}

