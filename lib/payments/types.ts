import type { PaymentProvider, PaymentStatus } from "@/lib/data/types";

export interface PaymentInitInput {
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: string;
  description: string;
  customerEmail?: string;
  customerPhone?: string;
  returnUrl: string;
  notifyUrl: string;
}

export interface PaymentInitResult {
  provider: PaymentProvider;
  paymentUrl: string;
  providerTransactionId: string;
  checkoutSessionId?: string;
  status: PaymentStatus;
  raw: Record<string, unknown>;
  sandbox?: boolean;
  autoCompleted?: boolean;
}

export interface PaymentWebhookContext {
  headers: Headers;
  payload: Record<string, unknown>;
}

export interface PaymentWebhookResult {
  provider: PaymentProvider;
  verified: boolean;
  orderLookupKey: string;
  providerTransactionId?: string;
  status: PaymentStatus;
  raw: Record<string, unknown>;
  amount?: number;
  failureMessage?: string;
}

export interface PaymentProviderAdapter {
  provider: PaymentProvider;
  initPayment(input: PaymentInitInput): Promise<PaymentInitResult>;
  verifyWebhook(input: PaymentWebhookContext): Promise<PaymentWebhookResult>;
  getTransactionStatus?(
    shopTransactionId: string
  ): Promise<{ status: PaymentStatus; raw: Record<string, unknown> }>;
}
