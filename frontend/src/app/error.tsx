"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalAppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center space-y-4 py-16 text-center">
      <div className="rounded-2xl border border-[#e2b3aa] bg-[#fae8e3] px-4 py-2 text-xs font-extrabold text-[#b33022]">
        Tạm thời gián đoạn kết nối
      </div>
      <h1 className="text-xl font-extrabold text-[#1a0f08]">
        Không thể tải nội dung lúc này
      </h1>
      <p className="text-sm text-[#6b4f39]">
        Hệ thống vừa gặp sự cố tạm thời. Bạn hãy thử tải lại trang hoặc quay về
        trang chủ.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => reset()}>
          <RotateCcw className="h-4 w-4" /> Thử tải lại
        </Button>
        <Link href="/">
          <Button variant="outline">Về trang chủ</Button>
        </Link>
      </div>
    </div>
  );
}

