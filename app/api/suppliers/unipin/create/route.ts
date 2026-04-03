import { getOrderContext, recordFulfillmentEvent } from "@/lib/orders/repository";
import { unipinAdapter } from "@/lib/suppliers/unipin";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  const payload = (await request.json()) as { orderId?: string };

  if (!payload.orderId) {
    return fail("orderId is required.");
  }

  const context = await getOrderContext(payload.orderId);
  if (!context) {
    return fail("Order not found.", 404);
  }

  const result = await unipinAdapter.createFulfillment({
    orderId: context.order.id,
    orderNumber: context.order.orderNumber,
    gameSlug: context.game.slug,
    productSku: context.product.sku,
    account: context.order.rawAccount,
    amount: context.order.amount
  });

  await recordFulfillmentEvent({
    orderId: context.order.id,
    supplier: "unipin",
    supplierOrderId: result.supplierOrderId,
    normalizedStatus: result.normalizedStatus,
    raw: result.raw,
    createdAt: new Date().toISOString()
  });

  return ok({ result });
}
