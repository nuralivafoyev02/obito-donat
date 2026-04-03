import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminPaymentsPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
      {snapshot.payments.map((provider) => (
        <Card key={provider.name}>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-[15px] font-semibold text-white">{provider.name}</div>
              <div className="text-[12px] text-slate-300">{provider.status}</div>
            </div>
            <div className="text-[12px] text-slate-400">{provider.fee}</div>
            <div className="text-[13px] font-semibold text-brand-200">
              Volume share: {provider.volume}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
