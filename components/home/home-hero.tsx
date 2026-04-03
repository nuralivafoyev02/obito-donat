import Link from "next/link";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { GameBadge } from "@/components/shared/game-badge";
import type { Game } from "@/lib/data/types";
import { cn } from "@/lib/utils/cn";

export function HomeHero({ featuredGames }: { featuredGames: Game[] }) {
  return (
    <section className="safe-px pt-4 sm:pt-6">
      <div className="surface-strong relative overflow-hidden px-4 py-5 sm:px-7 sm:py-7 laptop:px-8 laptop:py-8">
        <div className="absolute inset-0 bg-grid-faint opacity-50" />
        <div className="absolute -right-20 top-0 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -left-14 bottom-0 h-40 w-40 rounded-full bg-cyan/10 blur-3xl" />
        <div className="relative grid gap-6 laptop:grid-cols-[1.06fr,0.94fr] laptop:gap-8">
          <div className="space-y-6">
            <div className="eyebrow">Uzbekistan game top-ups</div>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-[30px] leading-[1.02] text-balance xs:text-[32px] sm:text-[42px] laptop:text-[48px]">
                Instant game top-ups with a premium mobile checkout.
              </h1>
              <p className="max-w-xl text-[14px] leading-6 text-slate-300">
                Fast payment, trusted suppliers, and clean order tracking for Mobile
                Legends, PUBG Mobile, Free Fire, COD Mobile, and expanding titles.
              </p>
            </div>
            <div className="flex flex-col gap-3 xs:flex-row">
              <Link
                href="/catalog"
                className={cn(buttonVariants({ size: "xl" }), "w-full xs:w-auto")}
              >
                <Zap className="h-4 w-4" />
                Start top-up
              </Link>
              <Link
                href="/support"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "xl" }),
                  "w-full xs:w-auto"
                )}
              >
                <ShieldCheck className="h-4 w-4" />
                Payment and support
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                "Server-side payment checks",
                "Fallback supplier routing",
                "Live order timeline"
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-[12px] font-medium text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Featured games</div>
                <div className="text-[12px] text-slate-400">
                  Designed for fast one-hand selection
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200">
                <Sparkles className="h-3.5 w-3.5 text-brand-200" />
                Live catalog
              </div>
            </div>
            <div className="grid gap-3">
              {featuredGames.slice(0, 4).map((game) => (
                <Link
                  key={game.id}
                  href={`/game/${game.slug}`}
                  className="group rounded-[26px] border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.07]"
                >
                  <div className="flex items-center gap-3">
                    <GameBadge label={game.logoText} accent={game.accent} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[15px] font-semibold text-white">
                        {game.name}
                      </div>
                      <div className="truncate text-[12px] text-slate-400">
                        {game.tagline}
                      </div>
                    </div>
                    <div className="rounded-full bg-white/10 px-3 py-2 text-[11px] font-semibold text-slate-100">
                      {game.averageDelivery}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
