import type {
  FulfillmentStatus,
  SupplierProvider
} from "@/lib/data/types";

export interface SupplierCreateInput {
  orderId: string;
  orderNumber: string;
  gameSlug: string;
  productSku: string;
  account: Record<string, string>;
  amount: number;
}

export interface SupplierCreateResult {
  supplier: SupplierProvider;
  supplierOrderId?: string;
  normalizedStatus: FulfillmentStatus;
  raw: Record<string, unknown>;
  retryable?: boolean;
  failureMessage?: string;
}

export interface SupplierWebhookResult {
  supplier: SupplierProvider;
  orderLookupKey: string;
  supplierOrderId?: string;
  normalizedStatus: FulfillmentStatus;
  raw: Record<string, unknown>;
  failureMessage?: string;
}

export interface SupplierAdapter {
  supplier: SupplierProvider;
  createFulfillment(input: SupplierCreateInput): Promise<SupplierCreateResult>;
  verifyWebhook(payload: Record<string, unknown>): Promise<SupplierWebhookResult>;
  getStatus?(
    supplierOrderId: string
  ): Promise<{ normalizedStatus: FulfillmentStatus; raw: Record<string, unknown> }>;
}
