import * as React from "react";
import { cn } from "@/lib/utils";

const variantStyles = {
  default: "border border-[#d8c8a2] bg-[#f3ead3] text-[#4e3826]",
  primary: "border border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]",
  secondary: "border border-[#cbb78c] bg-[#fdf9ee] text-[#2a543d]",
  success: "border border-[#9bb99d] bg-[#e6efe5] text-[#2a543d]",
  warning: "border border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]",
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
