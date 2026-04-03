import * as React from "react";

import { cn } from "@/lib/utils/cn";

export type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      type="checkbox"
      className={cn(
        "h-5 w-5 rounded-md border border-white/20 bg-white/5 text-brand-500 focus:ring-2 focus:ring-brand-400/30",
        className
      )}
      {...props}
    />
  )
);

Checkbox.displayName = "Checkbox";
