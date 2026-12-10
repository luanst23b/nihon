import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-10.5 w-full rounded-xl border border-[#e6e4db] bg-white px-3.5 py-2 text-base text-[#1c241e] placeholder:text-[#8c938c] focus:border-[#2b5d44] focus:outline-none focus:ring-2 focus:ring-[#2b5d44]/15 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:text-sm",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
