import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-[#E5EAF0] bg-[#F5F7FA] text-[#182333]",
        navy: "border-[#111C2D] bg-[#111C2D] text-white",
        mint: "border-[#9CD6B1] bg-[#B7E4C7]/45 text-[#111C2D]",
        success: "border-[#16845B]/20 bg-[#16845B]/10 text-[#16845B]",
        warning: "border-[#D69B35]/25 bg-[#D69B35]/12 text-[#9A6B16]",
        error: "border-[#DC5B5B]/25 bg-[#DC5B5B]/10 text-[#B83B3B]",
        outline: "border-[#E5EAF0] bg-white text-[#64748B]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

