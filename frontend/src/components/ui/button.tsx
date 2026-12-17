import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-all duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e6b52]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "border border-[#185642] bg-[#1e6b52] text-white shadow-xs hover:bg-[#175440]",
        vermilion:
          "border border-[#ad2c22] bg-[#c9372c] text-white shadow-xs hover:bg-[#b02b21]",
        secondary:
          "border border-[#dcd5c7] bg-[#f7f4ec] text-[#171c21] hover:border-[#c8bfa9] hover:bg-[#efebe0]",
        outline:
          "border border-[#dcd5c7] bg-white text-[#171c21] hover:border-[#9e9481] hover:bg-[#faf8f4]",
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
