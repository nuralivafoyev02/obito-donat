import type {
  SupplierAdapter,
  SupplierCreateInput,
  SupplierCreateResult,
  SupplierWebhookResult
} from "@/lib/suppliers/types";

export const buypinAdapter: SupplierAdapter = {
  supplier: "buypin",
  async createFulfillment(
    input: SupplierCreateInput
  ): Promise<SupplierCreateResult> {
    if (
      input.gameSlug === "call-of-duty-mobile" &&
      input.productSku === "CODM-880"
    ) {
      return {
        supplier: "buypin",
        normalizedStatus: "failed",
        retryable: true,
        failureMessage: "BuyPin reported temporary inventory mismatch.",
        raw: {
          code: "OUT_OF_STOCK"
        }
      };
    }

    return {
      supplier: "buypin",
      supplierOrderId: `bp_${crypto.randomUUID()}`,
      normalizedStatus: "processing",
      raw: {
        accepted: true
      }
    };
  },
  async verifyWebhook(payload: Record<string, unknown>): Promise<SupplierWebhookResult> {
    return {
      supplier: "buypin",
      orderLookupKey: String(payload.orderId ?? payload.order_id ?? ""),
      supplierOrderId: String(payload.supplierOrderId ?? payload.transaction_id ?? ""),
      normalizedStatus:
        payload.status === "success" ? "succeeded" : payload.status === "failed" ? "failed" : "processing",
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
