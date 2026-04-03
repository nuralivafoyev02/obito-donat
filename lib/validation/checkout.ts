import { z } from "zod";

import { promoApplySchema } from "@/lib/validation/promo";

export const quoteRequestSchema = z.object({
  gameSlug: z.string().trim().min(2),
  productId: z.string().trim().min(2),
  paymentProvider: z.enum(["uzum", "octo", "wallet"]),
  promoCode: promoApplySchema.shape.code.optional(),
  useWallet: z.boolean().optional().default(false)
});

export const createOrderSchema = quoteRequestSchema.extend({
  account: z.record(z.string().trim().min(1)),
  email: z.string().trim().email().optional().or(z.literal("")),
  phone: z.string().trim().min(7).max(20).optional().or(z.literal("")),
  agreeToTerms: z
    .boolean()
    .refine((value) => value, "You must accept the terms to continue.")
});
