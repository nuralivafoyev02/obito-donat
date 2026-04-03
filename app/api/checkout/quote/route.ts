import { quoteRequestSchema } from "@/lib/validation/checkout";
import { fail, ok } from "@/lib/server/http";
import { buildCheckoutQuote } from "@/lib/orders/order-service";

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = quoteRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return fail("Invalid quote request.", 422, {
      issues: parsed.error.flatten()
    });
  }

  try {
    const quote = await buildCheckoutQuote(parsed.data);
    return ok(quote);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Quote failed.", 400);
  }
}
