import Link from "next/link";
import { BookOpen, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center space-y-4 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9f0e7] text-2xl font-bold text-[#2b5d44]">
        404
      </div>
      <h1 className="text-2xl font-bold text-[#1c241e]">
        Không tìm thấy trang này
      </h1>
      <p className="text-sm text-[#666e67]">
        Đường dẫn bạn truy cập có thể đã thay đổi hoặc không tồn tại. Hãy quay
        lại trang chủ hoặc lộ trình 80 bài N5 → N1 nhé.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2b5d44] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#224b37]"
        >
          <Home className="h-4 w-4" /> Về trang chủ
        </Link>
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#e6e4db] bg-white px-4 py-2.5 text-xs font-bold text-[#1c241e] transition hover:bg-[#f3f1ea]"
        >
          <BookOpen className="h-4 w-4" /> Lộ trình 80 bài N5–N1
        </Link>
      </div>
    </div>
  );
}

