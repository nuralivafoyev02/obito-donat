"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { adminNavigation } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

export function AdminShell({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="safe-px py-4 pb-10">
      <div className="grid gap-5 laptop:grid-cols-[280px,1fr]">
        <aside className="laptop:sticky laptop:top-24 laptop:self-start">
          <div className="surface-strong p-4">
            <div className="mb-4">
              <div className="text-[12px] text-slate-400">Admin</div>
              <div className="text-lg font-semibold text-white">Operations center</div>
            </div>
            <div className="thin-scrollbar flex gap-2 overflow-x-auto pb-1 laptop:grid">
              {adminNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-11 whitespace-nowrap items-center rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                    pathname === item.href
                      ? "border-brand-400/30 bg-brand-500/10 text-white"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/[0.07]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
