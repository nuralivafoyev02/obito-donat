"use client";

import { useMemo, useState } from "react";

import { StatusPill } from "@/components/shared/status-pill";
import { Card, CardContent } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import type { OrderRecord } from "@/lib/data/types";
import { formatCurrency } from "@/lib/formatters/currency";
import { formatDateTime } from "@/lib/formatters/date";

const statuses = ["All", "fulfilled", "supplier_processing", "manual_review"] as const;

export function AdminOrdersBoard({ orders }: { orders: OrderRecord[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus = status === "All" || order.orderStatus === status;
      const matchesQuery =
        query.length === 0 ||
        order.orderNumber.toLowerCase().includes(query.toLowerCase()) ||
        order.gameName.toLowerCase().includes(query.toLowerCase()) ||
        order.productName.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [orders, query, status]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="grid gap-4 p-5 lg:grid-cols-[1fr,auto]">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search order number, game, or product"
          />
          <div className="thin-scrollbar flex gap-2 overflow-x-auto pb-1">
            {statuses.map((value) => (
              <button key={value} type="button" onClick={() => setStatus(value)}>
                <Chip active={status === value}>{value}</Chip>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-3">
        {filteredOrders.map((order) => (
          <Card key={order.id}>
            <CardContent className="grid gap-4 p-5 lg:grid-cols-[1.2fr,0.8fr,0.8fr,0.8fr,auto] lg:items-center">
              <div>
                <div className="text-[14px] font-semibold text-white">{order.orderNumber}</div>
                <div className="mt-1 text-[12px] text-slate-400">
                  {order.gameName} · {order.productName}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-slate-400">Created</div>
                <div className="mt-1 text-[13px] font-semibold text-white">
                  {formatDateTime(order.createdAt)}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-slate-400">Amount</div>
                <div className="mt-1 text-[13px] font-semibold text-white">
                  {formatCurrency(order.amount)}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-slate-400">Routing</div>
                <div className="mt-1 text-[13px] font-semibold text-white">
                  {`${order.paymentProvider} -> ${order.supplier}`}
                </div>
              </div>
              <div className="lg:justify-self-end">
                <StatusPill status={order.orderStatus} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
