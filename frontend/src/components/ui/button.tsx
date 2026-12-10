import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a543d]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border border-[#1f3f2d] bg-gradient-to-b from-[#3d6e50] via-[#2a543d] to-[#1e3e2c] text-[#fff9eb] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_2px_5px_rgba(43,29,20,0.24)] hover:from-[#346146] hover:to-[#183324]",
        vermilion:
          "border border-[#7b1f15] bg-gradient-to-b from-[#cc4030] via-[#b33022] to-[#872116] text-[#fff9eb] shadow-[inset_0_1px_0_rgba(255,244,230,0.28),0_2px_5px_rgba(43,29,20,0.24)] hover:from-[#bf3728] hover:to-[#701910]",
        secondary:
          "border border-[#a88548] bg-gradient-to-b from-[#f0e0b2] to-[#dfd09f] text-[#2b1d14] shadow-[inset_0_1px_0_rgba(255,251,236,0.75),0_2px_4px_rgba(43,29,20,0.14)] hover:from-[#ead49a] hover:to-[#d4be7d]",
        outline:
          "border-[1.5px] border-[#a88548] bg-[#fcf8ec] text-[#2b1d14] shadow-[0_2px_4px_rgba(43,29,20,0.1)] hover:border-[#8c6534] hover:bg-[#f4ebd3]",
        ghost: "hover:bg-[#efe3c6]/70 text-[#6b4f39] hover:text-[#2b1d14]",
        destructive: "bg-[#b33022] text-white shadow-xs hover:bg-[#99261a]",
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
