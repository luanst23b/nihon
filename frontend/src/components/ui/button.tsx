import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2b5d44]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-[#2e6348] to-[#234d38] text-white shadow-[0_6px_16px_-6px_rgba(35,77,56,0.45)] hover:from-[#26543d] hover:to-[#1d412f]",
        secondary:
          "border border-[#d5e2d3] bg-[#e9f0e7] text-[#26563e] hover:bg-[#dce8d9]",
        outline:
          "border border-[#e2ddd0] bg-white text-[#1a231c] shadow-2xs hover:border-[#c8d4c5] hover:bg-[#f7f5ee]",
        ghost: "hover:bg-[#f1eee5] text-[#454d46]",
        destructive: "bg-red-600 text-white shadow-xs hover:bg-red-700",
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
