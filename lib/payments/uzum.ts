import { createHash } from "crypto";

import type {
  PaymentInitInput,
  PaymentInitResult,
  PaymentProviderAdapter,
  PaymentWebhookContext,
  PaymentWebhookResult
} from "@/lib/payments/types";
import { env, resolveAppUrl } from "@/lib/server/env";

function normalizeUzumStatus(status: string | undefined) {
  switch ((status ?? "").toUpperCase()) {
    case "CONFIRMED":
      return "succeeded" as const;
    case "CREATED":
      return "pending" as const;
    case "FAILED":
    case "REVERSED":
      return "failed" as const;
    default:
      return "pending" as const;
  }
}

export const uzumAdapter: PaymentProviderAdapter = {
  provider: "uzum",
  async initPayment(input: PaymentInitInput): Promise<PaymentInitResult> {
    const providerTransactionId = `uzm_${crypto.randomUUID()}`;

    return {
      provider: "uzum",
      paymentUrl: resolveAppUrl(`/success?orderId=${input.orderId}`),
      providerTransactionId,
      checkoutSessionId: providerTransactionId,
      status: "pending",
      sandbox: true,
      autoCompleted: true,
      raw: {
        mode: "sandbox-fallback",
        terminalId: env.uzumTerminalId ?? null
      }
    };
  },
  async verifyWebhook({
    headers,
    payload
  }: PaymentWebhookContext): Promise<PaymentWebhookResult> {
    const sharedSecret = env.uzumCallbackSecret;
    const providedSignature =
      headers.get("x-callback-secret") ?? headers.get("authorization");
    const transId = String(payload.transId ?? payload.trans_id ?? "");
    const status = String(payload.status ?? "CREATED");
    const digest = sharedSecret
      ? createHash("sha256")
          .update(`${transId}:${status}:${sharedSecret}`)
          .digest("hex")
      : null;

    return {
      provider: "uzum",
      verified:
        !sharedSecret ||
        providedSignature === sharedSecret ||
        providedSignature === digest,
      orderLookupKey: transId,
      providerTransactionId: transId,
      status: normalizeUzumStatus(status),
      amount:
        typeof payload.amount === "number"
          ? Number(payload.amount) / 100
          : undefined,
      raw: payload,
      failureMessage:
        status === "FAILED" ? "Uzum reported a failed transaction." : undefined
    };
  },
  async getTransactionStatus(shopTransactionId) {
    return {
      status: "pending",
      raw: {
        provider: "uzum",
        transId: shopTransactionId
      }
    };
  }
};
