"use client";

import { useState } from "react";
import { convertToHiragana, convertToKatakana } from "@/lib/japanese";
import { Input } from "@/components/ui/input";
import { SpeakButton } from "./SpeakButton";
import { cn } from "@/lib/utils";

export function JapaneseInput({
  value,
  onChange,
  placeholder = "Gõ romaji (vd: nihongo, taberu)...",
  className,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const [mode, setMode] = useState<"hiragana" | "katakana" | "raw">("hiragana");

  const handleChange = (raw: string) => {
    if (mode === "hiragana") {
      onChange(convertToHiragana(raw));
    } else if (mode === "katakana") {
      onChange(convertToKatakana(raw));
    } else {
      onChange(raw);
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-lg border border-[#e6dfd5] bg-[#f1ede6] p-0.5 text-xs">
          {(["hiragana", "katakana", "raw"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn(
                "min-h-9 rounded-md px-3 py-1.5 font-medium transition cursor-pointer sm:min-h-8 sm:px-2.5 sm:py-1",
                mode === m
                  ? "bg-white text-[#1c1917] shadow-xs"
                  : "text-[#6b645c] hover:text-[#1c1917]",
              )}
            >
              {m === "hiragana"
                ? "あ Hiragana"
                : m === "katakana"
                  ? "ア Katakana"
                  : "Thường"}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#6b645c]">
          Tự động chuyển Romaji → Kana
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Input
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={placeholder}
          className="text-base"
        />
        {value && <SpeakButton text={value} size="md" />}
      </div>
    </div>
  );
}

