import { handlePaymentWebhook } from "@/lib/orders/order-service";
import { octoAdapter } from "@/lib/payments/octo";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, unknown>;

  try {
    const result = await octoAdapter.verifyWebhook({
      headers: request.headers,
      payload
    });
    const order = await handlePaymentWebhook(result);
    return ok({ received: true, order });
  } catch (error) {
    return fail(
      error instanceof Error ? error.message : "Octo webhook failed.",
      400
    );
  }
}
