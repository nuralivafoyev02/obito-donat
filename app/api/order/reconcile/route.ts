import { reconcileOrder } from "@/lib/suppliers/reconciliation";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => ({}))) as { orderId?: string };

  if (!payload.orderId) {
    return fail("orderId is required for reconciliation.");
  }

  const result = await reconcileOrder(payload.orderId);

  if (!result) {
    return fail("Order not found.", 404);
  }

  return ok({ result });
}
