import { AdminOrdersBoard } from "@/components/admin/admin-orders-board";
import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminOrdersPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <Card>
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div>
          <div className="text-sm font-semibold text-white">Orders</div>
          <p className="mt-1 text-[13px] text-slate-400">
            Mobile card view first, with denser scan patterns on larger screens.
          </p>
        </div>
        <AdminOrdersBoard orders={snapshot.orders} />
      </CardContent>
    </Card>
  );
}
