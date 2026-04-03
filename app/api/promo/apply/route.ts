import { promoApplySchema } from "@/lib/validation/promo";
import { fail, ok } from "@/lib/server/http";
import { getPromoDiscount } from "@/lib/payments/fee-estimator";

export async function POST(request: Request) {
  const payload = (await request.json()) as {
    code?: string;
    gameSlug?: string;
    subtotal?: number;
  };
  const parsed = promoApplySchema.safeParse({ code: payload.code });

  if (!parsed.success) {
    return fail("Invalid promo code.", 422);
  }

  const discount = getPromoDiscount({
    gameSlug: payload.gameSlug ?? "mobile-legends",
    subtotal: payload.subtotal ?? 0,
    promoCode: parsed.data.code
  });

  return ok({
    code: parsed.data.code,
    discountAmount: discount,
    valid: discount > 0
  });
}
