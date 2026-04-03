import type {
  SupplierAdapter,
  SupplierCreateInput,
  SupplierCreateResult,
  SupplierWebhookResult
} from "@/lib/suppliers/types";

export const unipinAdapter: SupplierAdapter = {
  supplier: "unipin",
  async createFulfillment(
    input: SupplierCreateInput
  ): Promise<SupplierCreateResult> {
    return {
      supplier: "unipin",
      supplierOrderId: `up_${crypto.randomUUID()}`,
      normalizedStatus:
        input.gameSlug === "pubg-mobile" ? "processing" : "succeeded",
      raw: {
        accepted: true
      }
    };
  },
  async verifyWebhook(payload: Record<string, unknown>): Promise<SupplierWebhookResult> {
    return {
      supplier: "unipin",
      orderLookupKey: String(payload.orderId ?? payload.order_id ?? ""),
      supplierOrderId: String(payload.supplierOrderId ?? payload.transaction_id ?? ""),
      normalizedStatus:
        payload.status === "done" ? "succeeded" : payload.status === "failed" ? "failed" : "processing",
      raw: payload
    };
  },
  async getStatus() {
    return {
      normalizedStatus: "processing",
      raw: {}
    };
  }
};
