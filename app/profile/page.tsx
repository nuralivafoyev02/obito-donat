import Link from "next/link";

import { GameCard } from "@/components/shared/game-card";
import { StatusPill } from "@/components/shared/status-pill";
import { Card, CardContent } from "@/components/ui/card";
import { WalletBalanceCard } from "@/components/wallet/wallet-balance-card";
import { formatCurrency } from "@/lib/formatters/currency";
import { formatDateTime } from "@/lib/formatters/date";
import { getProfileOverview } from "@/lib/server/profile";

export default async function ProfileOverviewPage() {
  const overview = await getProfileOverview();

  return (
    <div className="grid gap-5 laptop:grid-cols-[0.95fr,1.05fr]">
      <div className="space-y-5">
        <WalletBalanceCard balance={overview.user.walletBalance} />
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="text-sm font-semibold text-white">Saved player IDs</div>
            <div className="grid gap-3">
              {overview.user.savedAccounts.map((account) => (
                <div
                  key={account.id}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="text-[14px] font-semibold text-white">{account.label}</div>
                  <div className="mt-1 text-[12px] text-slate-400">{account.game}</div>
                  <div className="mt-3 space-y-1 text-[12px] text-slate-300">
                    {account.values.map((value) => (
                      <div key={value}>{value}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-5">
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-white">Recent orders</div>
              <Link href="/profile/orders" className="text-[12px] font-semibold text-brand-200">
                View all
              </Link>
            </div>
            <div className="grid gap-3">
              {overview.recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[14px] font-semibold text-white">
                        {order.gameName}
                      </div>
                      <div className="mt-1 text-[12px] text-slate-400">
                        {order.productName}
                      </div>
                    </div>
                    <StatusPill status={order.orderStatus} />
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 text-[12px] text-slate-400">
                    <span>{formatDateTime(order.createdAt)}</span>
                    <span>{formatCurrency(order.amount)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
          {overview.favoriteGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </div>
  );
}
