import {
  markOrderFailed,
  markOrderFulfilled,
  markOrderManualReview,
  markOrderSupplierProcessing
} from "@/lib/orders/repository";
import { unipinAdapter } from "@/lib/suppliers/unipin";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, unknown>;
  const result = await unipinAdapter.verifyWebhook(payload);

  if (result.normalizedStatus === "succeeded") {
    await markOrderFulfilled({
      orderId: result.orderLookupKey,
      supplier: "unipin"
    });
  } else if (result.normalizedStatus === "processing") {
    await markOrderSupplierProcessing({
      orderId: result.orderLookupKey,
      supplier: "unipin",
      supplierOrderId: result.supplierOrderId
    });
  } else if (result.normalizedStatus === "manual_review") {
    await markOrderManualReview({
      orderId: result.orderLookupKey,
      supplier: "unipin",
      message: result.failureMessage ?? "UniPin requested manual review."
    });
  } else if (result.normalizedStatus === "failed") {
    await markOrderFailed({
      orderId: result.orderLookupKey,
      supplier: "unipin",
      message: result.failureMessage ?? "UniPin reported fulfillment failure."
    });
  } else {
    return fail("Unsupported UniPin status.", 422);
  }

  return ok({ received: true });
}
