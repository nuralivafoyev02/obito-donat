import { createOrderSchema } from "@/lib/validation/checkout";
import { fail, ok } from "@/lib/server/http";
import { createCheckoutOrder } from "@/lib/orders/order-service";

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createOrderSchema.safeParse(payload);

  if (!parsed.success) {
    return fail("Invalid checkout payload.", 422, {
      issues: parsed.error.flatten()
    });
  }

  try {
    const result = await createCheckoutOrder(parsed.data);
    return ok(result);
  } catch (error) {
    return fail(
      error instanceof Error ? error.message : "Checkout failed unexpectedly.",
      400
    );
  }
}
