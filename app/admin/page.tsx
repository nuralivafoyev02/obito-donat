import { AdminOrdersBoard } from "@/components/admin/admin-orders-board";
import { MetricCard } from "@/components/shared/metric-card";
import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminDashboardPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 laptop:grid-cols-4">
        {snapshot.metrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </div>
      <div className="grid gap-5 laptop:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-5">
          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="text-sm font-semibold text-white">Recent orders</div>
              <AdminOrdersBoard orders={snapshot.orders} />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-5">
          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="text-sm font-semibold text-white">Supplier health</div>
              <div className="grid gap-3">
                {snapshot.suppliers.map((supplier) => (
                  <div
                    key={supplier.key}
                    className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-[14px] font-semibold text-white">
                        {supplier.name}
                      </div>
                      <div className="text-[12px] text-slate-300">{supplier.status}</div>
                    </div>
                    <div className="mt-2 text-[12px] text-slate-400">{supplier.routing}</div>
                    <div className="mt-3 text-[12px] font-semibold text-brand-200">
                      Success rate: {supplier.successRate}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="text-sm font-semibold text-white">Payment mix</div>
              <div className="grid gap-3">
                {snapshot.payments.map((provider) => (
                  <div
                    key={provider.name}
                    className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-[14px] font-semibold text-white">
                        {provider.name}
                      </div>
                      <div className="text-[12px] text-slate-300">{provider.status}</div>
                    </div>
                    <div className="mt-2 text-[12px] text-slate-400">{provider.fee}</div>
                    <div className="mt-3 text-[12px] font-semibold text-brand-200">
                      Traffic share: {provider.volume}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
