import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b52]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border border-[#15523e] bg-gradient-to-b from-[#23775b] to-[#195a44] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_6px_-2px_rgba(25,90,68,0.45)] hover:from-[#1f6c52] hover:to-[#144c39]",
        vermilion:
          "border border-[#a82920] bg-gradient-to-b from-[#d94136] to-[#be3025] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_6px_-2px_rgba(190,48,37,0.45)] hover:from-[#c9372c] hover:to-[#a5271d]",
        secondary:
          "border border-[#dcd5c7] bg-[#f7f4ec] text-[#171c21] shadow-[0_1px_2px_rgba(23,28,33,0.04)] hover:border-[#cfa96b] hover:bg-[#efe9da]",
        outline:
          "border border-[#dcd5c7] bg-white text-[#171c21] shadow-[0_1px_2px_rgba(23,28,33,0.04)] hover:border-[#b39d78] hover:bg-[#faf8f4]",
        ghost: "hover:bg-[#f2eee4] text-[#5c636a] hover:text-[#171c21]",
        destructive: "bg-[#c9372c] text-white shadow-xs hover:bg-[#a82920]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8.5 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-6 text-sm",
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
