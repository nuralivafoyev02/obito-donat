"use client";

import Link from "next/link";
import { Home, Layers3, Percent, User2 } from "lucide-react";
import { usePathname } from "next/navigation";

import { shouldHideMobileTabBar } from "@/lib/constants/responsive-routes";
import { useKeyboardOpen } from "@/lib/utils/use-keyboard-open";
import { cn } from "@/lib/utils/cn";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/catalog", label: "Games", icon: Layers3 },
  { href: "/promos", label: "Promos", icon: Percent },
  { href: "/profile", label: "Profile", icon: User2 }
] as const;

export function MobileTabBar() {
  const pathname = usePathname();
  const keyboardOpen = useKeyboardOpen();

  if (keyboardOpen || shouldHideMobileTabBar(pathname)) {
    return null;
  }

  return (
    <div className="safe-px safe-pb fixed inset-x-0 bottom-0 z-30 lg:hidden">
      <div className="mobile-shell">
        <nav className="surface-strong grid grid-cols-4 gap-1 px-2 py-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-semibold transition",
                  active ? "bg-brand-500/10 text-white" : "text-slate-400"
                )}
              >
                <Icon className={cn("h-4 w-4", active && "text-brand-200")} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
