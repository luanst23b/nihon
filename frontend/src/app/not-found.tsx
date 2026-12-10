import Link from "next/link";
import { BookOpen, Home } from "lucide-react";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center space-y-4 py-16 text-center">
      <div className="bamboo-slat flex h-16 w-20 items-center justify-center rounded-2xl text-2xl font-extrabold text-[#b33022]">
        404
      </div>
      <CarvedSealStamp kanji="迷子" tone="vermilion" size="sm" />
      <h1 className="text-2xl font-extrabold text-[#1a0f08]">
        Không tìm thấy trang này
      </h1>
      <p className="text-sm text-[#6b4f39]">
        Đường dẫn bạn truy cập có thể đã thay đổi hoặc không tồn tại. Hãy quay
        lại trang chủ hoặc lộ trình 80 bài N5 → N1 nhé.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#1d3a29] bg-gradient-to-b from-[#3d6e50] to-[#2a543d] px-4 py-2.5 text-xs font-extrabold text-[#fff9eb] transition hover:-translate-y-0.5"
        >
          <Home className="h-4 w-4" /> Về trang chủ
        </Link>
        <Link
          href="/courses"
          className="bamboo-slat inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-[#2b1d14] transition hover:-translate-y-0.5"
        >
          <BookOpen className="h-4 w-4 text-[#b33022]" /> Lộ trình 80 bài N5–N1
        </Link>
      </div>
    </div>
  );
}
