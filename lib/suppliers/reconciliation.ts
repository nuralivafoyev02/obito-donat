import { getOrderContext, markOrderManualReview } from "@/lib/orders/repository";
import { dispatchFulfillment } from "@/lib/suppliers/fulfillment-service";

export async function reconcileOrder(orderId: string) {
  const context = await getOrderContext(orderId);

  if (!context) {
    return null;
  }

  const { order } = context;

  if (order.orderStatus === "fulfillment_pending") {
    return dispatchFulfillment(order.id);
  }

  if (order.orderStatus === "supplier_processing") {
    await markOrderManualReview({
      orderId: order.id,
      supplier: order.supplier,
      message:
        "Order is still in supplier processing during reconciliation. Manual follow-up opened."
    });

    return {
      supplier: order.supplier,
      status: "manual_review" as const
    };
  }

  return {
    supplier: order.supplier,
    status: order.orderStatus
  };
}
