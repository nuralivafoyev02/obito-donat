import { z } from "zod";

export const adminOrderFilterSchema = z.object({
  q: z.string().trim().optional(),
  status: z.string().trim().optional(),
  paymentProvider: z.string().trim().optional(),
  supplier: z.string().trim().optional()
});
