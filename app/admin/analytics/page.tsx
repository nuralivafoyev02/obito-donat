import { MetricCard } from "@/components/shared/metric-card";
import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminAnalyticsPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 laptop:grid-cols-4">
        {snapshot.metrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </div>
      <Card>
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="text-sm font-semibold text-white">Channel mix</div>
          <div className="grid gap-3">
            {snapshot.payments.map((provider) => (
              <div key={provider.name} className="space-y-2">
                <div className="flex items-center justify-between gap-3 text-[12px] text-slate-300">
                  <span>{provider.name}</span>
                  <span>{provider.volume}</span>
                </div>
                <div className="h-3 rounded-full bg-white/10">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-brand-400 to-cyan"
                    style={{ width: provider.volume }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
