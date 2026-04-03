import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminPromosPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
      {snapshot.promos.map((promo) => (
        <Card key={promo.code}>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="text-[15px] font-semibold text-white">{promo.title}</div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200">
                {promo.code}
              </div>
            </div>
            <p>{promo.description}</p>
            <div className="text-[12px] font-semibold text-brand-200">{promo.valueLabel}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
