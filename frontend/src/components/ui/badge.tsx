import * as React from "react";
import { cn } from "@/lib/utils";

const variantStyles = {
  default: "border border-[#e2dcd0] bg-[#f7f4ec] text-[#3a3f45]",
  primary: "border border-[#b8d8cb] bg-[#edf6f1] text-[#1e6b52]",
  secondary: "border border-[#e2dcd0] bg-white text-[#1e6b52]",
  success: "border border-[#a7d4bf] bg-[#edf6f1] text-[#16533f]",
  warning: "border border-[#ead4a7] bg-[#fcf6e6] text-[#8d5c16]",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variantStyles;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[4px] px-2 py-0.5 text-[11px] font-semibold tracking-wide",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
