import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b52]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border border-[#15523e] bg-gradient-to-b from-[#2b8467] via-[#1e6b52] to-[#15523e] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_4px_12px_-3px_rgba(30,107,82,0.38)] hover:from-[#24765b] hover:to-[#114232]",
        vermilion:
          "border border-[#9e261d] bg-gradient-to-b from-[#de4b3f] via-[#c9372c] to-[#a82920] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_-3px_rgba(201,55,44,0.35)] hover:from-[#d14034] hover:to-[#912119]",
        secondary:
          "border border-[#e4d5b7] bg-gradient-to-b from-[#fffdf7] to-[#f8eedb] text-[#1b2228] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_-2px_rgba(27,34,40,0.1)] hover:border-[#cfa96b] hover:from-[#fffaf0] hover:to-[#f3e3c4]",
        outline:
          "border-[1.5px] border-[#dfd3bc] bg-white text-[#1b2228] shadow-[0_2px_6px_-2px_rgba(27,34,40,0.08)] hover:border-[#c9372c]/50 hover:bg-[#fff9f7]",
        ghost: "hover:bg-[#f6efe2]/80 text-[#5c636a] hover:text-[#1b2228]",
        destructive: "bg-[#c9372c] text-white shadow-xs hover:bg-[#a82920]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8.5 rounded-lg px-3 text-xs",
        lg: "h-11 rounded-xl px-6 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);
Button.displayName = "Button";
