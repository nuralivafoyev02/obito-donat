import Link from "next/link";

import { StatusPill } from "@/components/shared/status-pill";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters/currency";
import { formatDateTime } from "@/lib/formatters/date";
import { getRecentOrders } from "@/lib/server/orders";

export default async function ProfileOrdersPage() {
  const orders = await getRecentOrders(10);

  return (
    <div className="grid gap-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardContent className="grid gap-4 p-5 lg:grid-cols-[1.1fr,0.9fr,auto] lg:items-center">
            <div>
              <div className="text-[14px] font-semibold text-white">{order.orderNumber}</div>
              <div className="mt-1 text-[12px] text-slate-400">
                {order.gameName} · {order.productName}
              </div>
            </div>
            <div className="grid gap-1 text-[12px] text-slate-400">
              <div>{formatDateTime(order.createdAt)}</div>
              <div>{formatCurrency(order.amount)}</div>
            </div>
            <div className="flex items-center gap-3">
              <StatusPill status={order.orderStatus} />
              <Link href={`/order/${order.id}`} className="text-[12px] font-semibold text-brand-200">
                Open
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
