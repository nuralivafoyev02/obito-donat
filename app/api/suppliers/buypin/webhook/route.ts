import {
  markOrderFailed,
  markOrderFulfilled,
  markOrderManualReview,
  markOrderSupplierProcessing
} from "@/lib/orders/repository";
import { buypinAdapter } from "@/lib/suppliers/buypin";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, unknown>;
  const result = await buypinAdapter.verifyWebhook(payload);

  if (result.normalizedStatus === "succeeded") {
    await markOrderFulfilled({
      orderId: result.orderLookupKey,
      supplier: "buypin"
    });
  } else if (result.normalizedStatus === "processing") {
    await markOrderSupplierProcessing({
      orderId: result.orderLookupKey,
      supplier: "buypin",
      supplierOrderId: result.supplierOrderId
    });
  } else if (result.normalizedStatus === "manual_review") {
    await markOrderManualReview({
      orderId: result.orderLookupKey,
      supplier: "buypin",
      message: result.failureMessage ?? "BuyPin requested manual review."
    });
  } else if (result.normalizedStatus === "failed") {
    await markOrderFailed({
      orderId: result.orderLookupKey,
      supplier: "buypin",
      message: result.failureMessage ?? "BuyPin reported fulfillment failure."
    });
  } else {
    return fail("Unsupported BuyPin status.", 422);
  }

  return ok({ received: true });
}
