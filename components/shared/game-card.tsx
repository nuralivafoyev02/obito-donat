import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GameBadge } from "@/components/shared/game-badge";
import type { Game } from "@/lib/data/types";

export function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/game/${game.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
        <CardContent className="relative p-5">
          <div
            className="absolute inset-x-0 top-0 h-24 opacity-70"
            style={{
              background: `linear-gradient(180deg, ${game.accentSoft}, transparent)`
            }}
          />
          <div className="relative space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <GameBadge label={game.logoText} accent={game.accent} />
                <div>
                  <div className="text-[15px] font-semibold text-white">{game.name}</div>
                  <div className="text-[12px] text-slate-400">{game.heroTag}</div>
                </div>
              </div>
              {game.popular ? <Badge tone="accent">Popular</Badge> : null}
            </div>
            <p>{game.tagline}</p>
            <div className="flex items-center gap-2 text-[12px] text-slate-400">
              <Clock3 className="h-3.5 w-3.5" />
              {game.averageDelivery}
            </div>
            <div className="flex items-center justify-between text-[12px] font-semibold text-slate-200">
              <span>{game.category}</span>
              <span className="inline-flex items-center gap-1">
                Open
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
