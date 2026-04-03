import { cn } from "@/lib/utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2 className="text-[22px] leading-tight sm:text-[28px] laptop:text-[32px]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-[13px] leading-6 text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
