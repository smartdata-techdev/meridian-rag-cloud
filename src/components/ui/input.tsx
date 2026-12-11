import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-9 w-full rounded-lg border border-[#E5EAF0] bg-white px-3 py-1.5 text-sm text-[#182333] placeholder:text-[#94A3B8] transition-colors focus:border-[#111C2D] disabled:cursor-not-allowed disabled:bg-[#F5F7FA] disabled:opacity-60",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[80px] w-full rounded-lg border border-[#E5EAF0] bg-white px-3 py-2 text-sm text-[#182333] placeholder:text-[#94A3B8] transition-colors focus:border-[#111C2D] disabled:cursor-not-allowed disabled:bg-[#F5F7FA] disabled:opacity-60",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-xs font-medium text-[#182333] leading-none", className)}
      {...props}
    />
  ),
);
Label.displayName = "Label";

