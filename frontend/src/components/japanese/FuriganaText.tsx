import type { FuriganaSegment } from "@/types";
import { cn } from "@/lib/utils";

export function FuriganaText({
  segments,
  showFurigana = true,
  className,
}: {
  segments: FuriganaSegment[];
  showFurigana?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("leading-loose tracking-wide", className)}>
      {segments.map((seg, idx) =>
        seg.reading ? (
          <ruby key={`${seg.text}-${idx}`} className="mx-0.5">
            {seg.text}
            <rp>(</rp>
            <rt className={showFurigana ? "opacity-100" : "opacity-0"}>
              {seg.reading}
            </rt>
            <rp>)</rp>
          </ruby>
        ) : (
          <span key={`${seg.text}-${idx}`}>{seg.text}</span>
        ),
      )}
    </span>
  );
}

