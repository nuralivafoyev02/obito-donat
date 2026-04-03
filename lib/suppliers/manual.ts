import type {
  SupplierAdapter,
  SupplierCreateInput,
  SupplierCreateResult,
  SupplierWebhookResult
} from "@/lib/suppliers/types";

export const manualAdapter: SupplierAdapter = {
  supplier: "manual",
  async createFulfillment(
    input: SupplierCreateInput
  ): Promise<SupplierCreateResult> {
    return {
      supplier: "manual",
      supplierOrderId: `mn_${crypto.randomUUID()}`,
      normalizedStatus: "manual_review",
      raw: {
        queued: true,
        note: `Manual review for ${input.orderNumber}`
      }
    };
  },
  async verifyWebhook(payload: Record<string, unknown>): Promise<SupplierWebhookResult> {
    return {
      supplier: "manual",
      orderLookupKey: String(payload.orderId ?? ""),
      supplierOrderId: String(payload.supplierOrderId ?? ""),
      normalizedStatus: "manual_review",
      raw: payload
    };
  }
};
