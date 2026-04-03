import { octoAdapter } from "@/lib/payments/octo";
import { fail, ok } from "@/lib/server/http";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const result = await octoAdapter.initPayment(payload);
    return ok(result);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Octo init failed.", 400);
  }
}
