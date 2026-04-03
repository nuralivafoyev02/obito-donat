"use client";

import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { BottomSheet } from "@/components/ui/bottom-sheet";
import { buttonVariants } from "@/components/ui/button";
import { mobileNavigation, publicNavigation, siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="safe-px safe-pt sticky top-0 z-30">
        <div className="mobile-shell">
          <div className="surface-strong flex items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-sm font-bold text-white shadow-glow">
                O
              </div>
              <div>
                <div className="text-sm font-bold text-white">{siteConfig.name}</div>
                <div className="text-[11px] text-slate-400">Premium game top-ups</div>
              </div>
            </Link>
            <nav className="hidden items-center gap-1 lg:flex">
              {publicNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white",
                    pathname === item.href && "bg-white/10 text-white"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link
                href="/catalog"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "sm" }),
                  "hidden md:inline-flex"
                )}
              >
                <Sparkles className="h-4 w-4" />
                Explore
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Navigate">
        <div className="grid gap-2">
          {mobileNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl border px-4 py-4 text-left text-sm font-semibold",
                  pathname === item.href
                    ? "border-brand-400/25 bg-brand-500/10 text-white"
                    : "border-white/10 bg-white/5 text-slate-200"
                )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/support"
            onClick={() => setOpen(false)}
            className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-2 w-full")}
          >
            Support now
          </Link>
        </div>
      </BottomSheet>
    </>
  );
}
