import { cn } from "@/lib/utils/cn";

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  children
}: {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "surface-strong relative overflow-hidden px-4 py-5 sm:px-7 sm:py-7 laptop:px-8 laptop:py-8",
        className
      )}
    >
      <div className="absolute inset-0 bg-hero-radial opacity-70" />
      <div className="relative space-y-4">
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <div className="max-w-3xl space-y-3">
          <h1 className="text-[26px] leading-[1.05] text-balance xs:text-[28px] sm:text-[38px] laptop:text-[42px]">
            {title}
          </h1>
          <p className="max-w-2xl text-[13px] leading-6 text-slate-300">
            {description}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
