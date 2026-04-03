import { cn } from "@/lib/utils/cn";

export function Chip({
  active,
  children,
  className
}: {
  active?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full border px-3 py-2 text-[12px] font-semibold transition",
        active
          ? "border-brand-400/30 bg-brand-500/10 text-brand-100 shadow-glow"
          : "border-white/10 bg-white/5 text-slate-300",
        className
      )}
    >
      {children}
    </div>
  );
}
