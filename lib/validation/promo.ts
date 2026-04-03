import { z } from "zod";

export const promoApplySchema = z.object({
  code: z
    .string()
    .trim()
    .min(3, "Enter a valid promo code")
    .max(32, "Promo code is too long")
    .transform((value) => value.toUpperCase())
});
