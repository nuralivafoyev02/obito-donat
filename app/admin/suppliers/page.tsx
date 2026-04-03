import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminSuppliersPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
      {snapshot.suppliers.map((supplier) => (
        <Card key={supplier.key}>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-[15px] font-semibold text-white">{supplier.name}</div>
              <div className="text-[12px] text-slate-300">{supplier.status}</div>
            </div>
            <div className="text-[12px] text-slate-400">{supplier.routing}</div>
            <div className="text-[13px] font-semibold text-brand-200">
              {supplier.successRate}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
