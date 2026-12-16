import { buildPublicMetadata } from "@/lib/site-config";
import { VideoImmersionClient } from "./VideoImmersionClient";

export const metadata = buildPublicMetadata({
  title: "Học Tiếng Nhật Qua Video Song Ngữ & Phân Tích Ngữ Pháp Từng Câu",
  description:
    "Khung xem video đồng bộ phụ đề Nhật – Việt kèm Furigana, tách từng từ vựng/trợ từ và giải thích chi tiết ngữ pháp của từng câu hội thoại N5 đến N2.",
  path: "/video",
});

export default function VideoPage() {
  return <VideoImmersionClient />;
}

