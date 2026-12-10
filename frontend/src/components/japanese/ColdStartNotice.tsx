"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export function ColdStartNotice({ active }: { active: boolean }) {
  const [showSlowHint, setShowSlowHint] = useState(false);

  useEffect(() => {
    if (!active) {
      const resetId = setTimeout(() => setShowSlowHint(false), 0);
      return () => clearTimeout(resetId);
    }
    const timerId = setTimeout(() => {
      setShowSlowHint(true);
    }, 3500);
    return () => clearTimeout(timerId);
  }, [active]);

  if (!active || !showSlowHint) return null;

  return (
    <div
      role="status"
      className="mx-auto mt-3 inline-flex items-center gap-2 rounded-xl border border-[#ebd089] bg-[#fffbeb] px-3.5 py-2 text-xs font-semibold text-[#92400e] shadow-2xs"
    >
      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#d97706]" />
      <span>
        Máy chủ đang khởi động lại sau thời gian nghỉ, vui lòng đợi vài giây...
      </span>
    </div>
  );
}

