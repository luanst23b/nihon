import * as React from "react";
import { cn } from "@/lib/utils";

const variantStyles = {
  default: "bg-[#f3f1ea] text-[#454d46]",
  primary: "bg-[#e9f0e7] text-[#2b5d44] border border-[#cfe0cb]",
  secondary: "bg-white text-[#2b5d44] border border-[#d6e2d3]",
  success: "bg-[#e9f0e7] text-[#2b5d44] border border-[#cfe0cb]",
  warning: "bg-[#f5efe0] text-[#9b7022] border border-[#e5d5b0]",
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
