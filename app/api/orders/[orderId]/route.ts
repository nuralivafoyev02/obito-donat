import { getOrderForApi } from "@/lib/orders/order-service";
import { fail, ok } from "@/lib/server/http";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await params;
  const order = await getOrderForApi(orderId);

  if (!order) {
    return fail("Order not found.", 404);
  }

  return ok({ order });
}
