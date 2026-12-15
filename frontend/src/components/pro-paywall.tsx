import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { CarvedSealStamp } from "@/components/japanese/BambooMotifs";
import { Button } from "@/components/ui/button";

export function ProPaywallCard({
  title = "Bạn đã sẵn sàng mở khóa toàn bộ lộ trình N5 → N1?",
  description = "Nâng cấp Haru Pro 1 lần duy nhất qua VietQR / SePay — không tự động gia hạn — mở khóa toàn bộ 80 bài N5 → N1, luyện nghe, đối thoại AI 3D và 95 bộ đề thi JLPT.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="scholar-scroll-bg relative overflow-hidden rounded-3xl border-[1.5px] border-[#b99b63] p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <CarvedSealStamp kanji="王" tone="vermilion" size="sm" />
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d1b479] bg-[#f6ebd0] px-3 py-1 text-[10px] font-extrabold tracking-wider text-[#7e541c] uppercase">
          HARU PRO · MINH BẠCH THEO PHÁP LUẬT VN
        </div>
      </div>
      <h3 className="mt-3 text-xl font-extrabold text-[#1a0f08]">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#6b4f39]">{description}</p>
      <ul className="mt-4 space-y-2 text-sm font-semibold text-[#2b1d14]">
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2a543d]" />
          Trọn bộ 80 bài JLPT N5 → N1 kèm audio luyện nghe &amp; 2.161 Kanji
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2a543d]" />
          2.630+ bài tập ngữ pháp giải thích chi tiết &amp; 95 đề thi JLPT
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#2a543d]" />
          Đối thoại giọng nói trực tiếp 1–1 cùng Haru Sensei AI
        </li>
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href="/pricing">
          <Button size="lg">
            <Sparkles className="h-4 w-4" />
            Xem bảng giá &amp; nâng cấp →
          </Button>
        </Link>
        <Link
          href="/terms"
          className="text-xs font-bold text-[#6b4f39] underline-offset-2 hover:text-[#b33022] hover:underline"
        >
          Từ 99.000đ · Điều khoản &amp; Hoàn tiền
        </Link>
      </div>
    </div>
  );
}
