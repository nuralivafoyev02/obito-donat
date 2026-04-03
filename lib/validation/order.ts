import { z } from "zod";

export const orderIdSchema = z.object({
  orderId: z.string().trim().min(3)
});
