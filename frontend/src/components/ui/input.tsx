import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-10.5 w-full rounded-xl border-[1.5px] border-[#cbb78c] bg-[#fffdf7] px-3.5 py-2 text-base text-[#2b1d14] placeholder:text-[#8d745a] focus:border-[#2a543d] focus:outline-none focus:ring-2 focus:ring-[#2a543d]/15 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:text-sm",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
