import { cn } from "@/lib/utils/cn";

export function GameBadge({
  label,
  accent,
  className
}: {
  label: string;
  accent: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 text-sm font-bold text-white shadow-card",
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${accent}, rgba(255,255,255,0.08))`
      }}
    >
      {label}
    </div>
  );
}
