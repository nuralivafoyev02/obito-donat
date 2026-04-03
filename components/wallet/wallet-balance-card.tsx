import { Wallet } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters/currency";

export function WalletBalanceCard({ balance }: { balance: number }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="relative p-5 sm:p-6">
        <div className="absolute inset-0 bg-hero-radial opacity-70" />
        <div className="relative flex items-center justify-between gap-4">
          <div>
            <div className="text-[12px] text-slate-400">Wallet balance</div>
            <div className="mt-2 text-3xl font-semibold text-white">
              {formatCurrency(balance)}
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-100">
            <Wallet className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
