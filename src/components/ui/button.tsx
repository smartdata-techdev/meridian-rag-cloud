import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#111C2D] text-white hover:bg-[#1B2B40] shadow-xs",
        accent: "bg-[#B7E4C7] text-[#111C2D] hover:bg-[#A3D9B6] font-semibold",
        secondary: "bg-[#F5F7FA] text-[#182333] border border-[#E5EAF0] hover:bg-[#EBF0F5]",
        outline: "border border-[#E5EAF0] bg-white text-[#182333] hover:bg-[#F5F7FA]",
        ghost: "text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#182333]",
        destructive: "bg-[#DC5B5B] text-white hover:bg-[#C64949]",
      },
      size: {
        default: "h-9 px-3.5 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-lg px-5 text-sm",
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
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

