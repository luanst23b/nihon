"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { speakJapanese } from "@/lib/japanese";
import { cn } from "@/lib/utils";

export function SpeakButton({
  text,
  size = "sm",
  rate = 0.98,
  gender,
  className,
}: {
  text: string;
  size?: "sm" | "md";
  rate?: number;
  gender?: "female" | "male";
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpeaking(true);
    await speakJapanese(text, rate, gender ? { gender } : undefined);
    setSpeaking(false);
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      title={`Phát âm: ${text}`}
      aria-label={`Phát âm ${text}`}
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-[#e6e4db] bg-[#fbfaf7] text-[#2b5d44] transition hover:bg-[#2b5d44] hover:text-white cursor-pointer",
        size === "sm" ? "h-8 w-8" : "h-10 w-10",
        speaking && "bg-[#2b5d44] text-white border-[#2b5d44] animate-pulse",
        className,
      )}
    >
      <Volume2 className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} />
    </button>
  );
}
