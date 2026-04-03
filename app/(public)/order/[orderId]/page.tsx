import Link from "next/link";
import { notFound } from "next/navigation";

import { MotionPage } from "@/components/motion/motion-page";
import { OrderTimeline } from "@/components/order/order-timeline";
import { PageHero } from "@/components/shared/page-hero";
import { StatusPill } from "@/components/shared/status-pill";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters/currency";
import { formatDateTime } from "@/lib/formatters/date";
import { getOrderDetails } from "@/lib/server/orders";
import { cn } from "@/lib/utils/cn";

export default async function OrderPage({
  params
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = await getOrderDetails(orderId);

  if (!order) {
    notFound();
  }

  return (
    <MotionPage className="safe-px page-bottom-floating-space space-y-6 py-4 laptop:pb-10">
      <PageHero
        eyebrow="Order tracking"
        title={order.orderNumber}
        description="Payment status and fulfillment status stay visible as separate layers so players never get a fake success state."
      >
        <div className="flex flex-wrap gap-2">
          <StatusPill status={order.orderStatus} />
        </div>
      </PageHero>

      <div className="grid gap-5 laptop:grid-cols-[0.92fr,1.08fr]">
        <Card className="laptop:sticky laptop:top-28 laptop:self-start">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-[12px] text-slate-400">Created</div>
                <div className="mt-1 text-[14px] font-semibold text-white">
                  {formatDateTime(order.createdAt)}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-slate-400">Amount</div>
                <div className="mt-1 text-[14px] font-semibold text-white">
                  {formatCurrency(order.amount)}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-slate-400">Game</div>
                <div className="mt-1 text-[14px] font-semibold text-white">
                  {order.gameName}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-slate-400">Product</div>
                <div className="mt-1 text-[14px] font-semibold text-white">
                  {order.productName}
                </div>
              </div>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
              <div className="text-[12px] text-slate-400">Payment</div>
              <div className="mt-1 text-[14px] font-semibold text-white">
                {order.paymentProvider.toUpperCase()} · {order.paymentStatus}
              </div>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
              <div className="text-[12px] text-slate-400">Fulfillment</div>
              <div className="mt-1 text-[14px] font-semibold text-white">
                {order.supplier.toUpperCase()} · {order.fulfillmentStatus}
              </div>
            </div>

            <div className="space-y-3 rounded-[22px] border border-white/10 bg-white/5 p-4">
              <div className="text-[12px] text-slate-400">Account summary</div>
              {Object.entries(order.accountSummary).map(([key, value]) => (
                <div key={key} className="flex items-start justify-between gap-3 text-[13px]">
                  <span className="text-slate-400">{key}</span>
                  <span className="max-w-[58%] break-words text-right font-semibold text-white">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {order.note ? (
              <div className="rounded-[22px] border border-amber-300/20 bg-amber-500/10 p-4 text-[12px] text-amber-200">
                {order.note}
              </div>
            ) : null}

            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/support"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}
              >
                Get support
              </Link>
              <Link
                href={`/checkout/${order.gameSlug}`}
                className={cn(buttonVariants({ size: "lg" }), "w-full")}
              >
                Buy again
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 sm:p-6">
            <div className="mb-5">
              <div className="text-sm font-semibold text-white">Timeline</div>
              <p className="mt-1 text-[13px] text-slate-400">
                Live order events across payment, routing, supplier handling, and review.
              </p>
            </div>
            <OrderTimeline events={order.timeline} />
          </CardContent>
        </Card>
      </div>
    </MotionPage>
  );
}
