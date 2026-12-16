import * as React from "react";
import { cn } from "@/lib/utils";

const variantStyles = {
  default: "border border-[#e5dac5] bg-[#faf5ea] text-[#3a3f45]",
  primary: "border border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]",
  secondary: "border border-[#e6dac6] bg-white text-[#1e6b52]",
  success: "border border-[#a7d4bf] bg-[#e9f5ef] text-[#16533f]",
  warning: "border border-[#edd6a4] bg-[#fdf6e2] text-[#8d5c16]",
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
        "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold tracking-wide",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
