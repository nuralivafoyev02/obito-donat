import { Card, CardContent } from "@/components/ui/card";
import { WalletBalanceCard } from "@/components/wallet/wallet-balance-card";
import { formatCurrency } from "@/lib/formatters/currency";
import { formatDateTime } from "@/lib/formatters/date";
import { getProfileOverview } from "@/lib/server/profile";

export default async function ProfileWalletPage() {
  const overview = await getProfileOverview();

  return (
    <div className="grid gap-5 laptop:grid-cols-[0.85fr,1.15fr]">
      <WalletBalanceCard balance={overview.user.walletBalance} />
      <Card>
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="text-sm font-semibold text-white">Wallet activity</div>
          <div className="grid gap-3">
            {overview.walletActivity.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between gap-3 rounded-[22px] border border-white/10 bg-white/5 p-4"
              >
                <div>
                  <div className="text-[14px] font-semibold text-white">
                    {transaction.title}
                  </div>
                  <div className="mt-1 text-[12px] text-slate-400">
                    {formatDateTime(transaction.createdAt)}
                  </div>
                </div>
                <div className="text-[14px] font-semibold text-white">
                  {formatCurrency(transaction.amount)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
