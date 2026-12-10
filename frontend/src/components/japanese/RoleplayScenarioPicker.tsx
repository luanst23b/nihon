"use client";

import { useMemo, useState } from "react";
import { Briefcase, GraduationCap, Home, Search, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { RoleplayCategory, RoleplayScenarioOption } from "@/types";

const CATEGORY_TABS: {
  id: RoleplayCategory | "ALL";
  label: string;
  icon: typeof Sparkles;
}[] = [
  { id: "ALL", label: "Tất cả", icon: Sparkles },
  { id: "free", label: "Tự do", icon: Sparkles },
  { id: "life", label: "Đời sống Nhật", icon: Home },
  { id: "office", label: "Công sở", icon: Briefcase },
  { id: "interview", label: "Phỏng vấn & Du học", icon: GraduationCap },
];

export function RoleplayScenarioPicker({
  scenarios,
  selectedId,
  onSelect,
}: {
  scenarios: RoleplayScenarioOption[];
  selectedId: string;
  onSelect: (scenario: RoleplayScenarioOption) => void;
}) {
  const [category, setCategory] = useState<RoleplayCategory | "ALL">("ALL");
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scenarios.filter((s) => {
      if (category !== "ALL" && s.category !== category) return false;
      if (levelFilter !== "ALL" && s.level !== levelFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.setting.toLowerCase().includes(q) ||
        s.missionVi.toLowerCase().includes(q) ||
        s.keyVocab.some((v) => v.toLowerCase().includes(q))
      );
    });
  }, [scenarios, category, levelFilter, query]);

  return (
    <div className="space-y-3 rounded-3xl border border-[#e4dfd1] bg-[#fbfaf7] p-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#1a231c]">
            Kho {scenarios.length} Kịch Bản Nhập Vai 100% Tiếng Nhật (N5 → N1)
          </h3>
          <p className="text-xs text-[#626b63]">
            Phòng luyện nói Haru Pro — chọn tình huống thực tế và giao tiếp hoàn toàn bằng tiếng Nhật với AI.
          </p>
        </div>
        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#7a827b]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm tình huống (bệnh viện, IT...)"
            className="h-10 w-full rounded-xl border border-[#e0dacc] bg-white pr-2.5 pl-8 text-base text-[#1a231c] placeholder:text-xs placeholder:text-[#8c948c] focus:border-[#26563e] focus:outline-none sm:h-8.5 sm:text-xs"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_TABS.map((t) => {
          const Icon = t.icon;
          const active = category === t.id;
          const count =
            t.id === "ALL"
              ? scenarios.length
              : scenarios.filter((s) => s.category === t.id).length;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setCategory(t.id)}
              className={cn(
                "inline-flex min-h-8.5 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer",
                active
                  ? "border-[#26563e] bg-[#26563e] text-white"
                  : "border-[#e2ddd0] bg-white text-[#4f5851] hover:bg-[#f2efe6]",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label} ({count})
            </button>
          );
        })}

        <div className="flex w-full flex-wrap items-center gap-1 pt-0.5 sm:ml-auto sm:w-auto sm:pt-0">
          {["ALL", "N5", "N4", "N3", "N2", "N1"].map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevelFilter(lv)}
              className={cn(
                "rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer sm:px-2 sm:py-1",
                levelFilter === lv
                  ? "bg-[#e7efe5] text-[#24533c]"
                  : "text-[#6c756d] hover:bg-[#f0ede3]",
              )}
            >
              {lv === "ALL" ? "Mọi cấp" : lv}
            </button>
          ))}
        </div>
      </div>

      <div className="grid max-h-[270px] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => {
          const active = s.id === selectedId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(s)}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-3 text-left transition cursor-pointer",
                active
                  ? "border-2 border-[#26563e] bg-[#eef5ec]/90 shadow-xs"
                  : "border-[#e4dfd1] bg-white hover:border-[#9ebfa9] hover:bg-[#fcfbf8]",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-1.5">
                  <Badge variant={active ? "primary" : "secondary"} className="text-[10px]">
                    {s.level} · {s.categoryLabel}
                  </Badge>
                </div>
                <div className="mt-1.5 text-xs font-bold text-[#1a231c]">
                  {s.title}
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#5f6860]">
                  {s.missionVi}
                </p>
              </div>
              <div className="mt-2 flex flex-wrap gap-1 border-t border-[#f0ece0] pt-1.5">
                {s.keyVocab.slice(0, 2).map((kw) => (
                  <span
                    key={kw}
                    className="rounded bg-[#f6f4ed] px-1.5 py-0.5 text-[10px] font-medium text-[#26563e]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-full py-6 text-center text-xs text-[#666e67]">
            Không tìm thấy kịch bản phù hợp bộ lọc — thử chọn &ldquo;Tất cả&rdquo; nhé.
          </div>
        )}
      </div>
    </div>
  );
}

