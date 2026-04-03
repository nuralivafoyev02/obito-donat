import * as React from "react";

import { cn } from "@/lib/utils/cn";

const tones = {
  default: "border-white/10 bg-white/10 text-slate-100",
  accent: "border-brand-400/25 bg-brand-500/10 text-brand-100",
  success: "border-emerald-400/25 bg-emerald-500/10 text-emerald-200",
  warning: "border-amber-300/30 bg-amber-500/10 text-amber-200",
  danger: "border-rose-400/30 bg-rose-500/10 text-rose-200"
} as const;

export function Badge({
  className,
  tone = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  tone?: keyof typeof tones;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
