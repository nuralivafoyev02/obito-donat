import { uzumAdapter } from "@/lib/payments/uzum";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const result = await uzumAdapter.initPayment(payload);
    return ok(result);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Uzum init failed.", 400);
  }
}
