import {
  getOrderContext,
  markOrderFailed,
  markOrderFulfilled,
  markOrderManualReview,
  markOrderSupplierProcessing,
  recordFulfillmentEvent
} from "@/lib/orders/repository";
import { getSupplierAdapter } from "@/lib/suppliers/supplier-registry";

export async function dispatchFulfillment(orderId: string) {
  const context = await getOrderContext(orderId);

  if (!context) {
    throw new Error("Order context could not be loaded for fulfillment.");
  }

  const { order, game, product } = context;

  for (const supplier of product.supplierPriority) {
    const adapter = getSupplierAdapter(supplier);
    const result = await adapter.createFulfillment({
      orderId: order.id,
      orderNumber: order.orderNumber,
      gameSlug: game.slug,
      productSku: product.sku,
      account: order.rawAccount,
      amount: order.amount
    });

    await recordFulfillmentEvent({
      orderId: order.id,
      supplier,
      supplierOrderId: result.supplierOrderId,
      normalizedStatus: result.normalizedStatus,
      raw: result.raw,
      createdAt: new Date().toISOString()
    });

    if (result.normalizedStatus === "succeeded") {
      await markOrderFulfilled({ orderId: order.id, supplier });
      return { supplier, status: "fulfilled" as const, result };
    }

    if (result.normalizedStatus === "processing") {
      await markOrderSupplierProcessing({
        orderId: order.id,
        supplier,
        supplierOrderId: result.supplierOrderId
      });
      return { supplier, status: "processing" as const, result };
    }

    if (result.normalizedStatus === "manual_review") {
      await markOrderManualReview({
        orderId: order.id,
        supplier,
        message:
          result.failureMessage ?? "Order moved to manual review for operator handling."
      });
      return { supplier, status: "manual_review" as const, result };
    }

    if (!result.retryable) {
      await markOrderFailed({
        orderId: order.id,
        supplier,
        message: result.failureMessage ?? "Supplier returned a non-retryable failure."
      });
      return { supplier, status: "failed" as const, result };
    }
  }

  await markOrderManualReview({
    orderId: order.id,
    supplier: "manual",
    message: "All automated suppliers failed. Escalated to manual review."
  });

  return {
    supplier: "manual" as const,
    status: "manual_review" as const
  };
}
