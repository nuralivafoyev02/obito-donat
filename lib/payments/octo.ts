import { createHash } from "crypto";

import type {
  PaymentInitInput,
  PaymentInitResult,
  PaymentProviderAdapter,
  PaymentWebhookContext,
  PaymentWebhookResult
} from "@/lib/payments/types";
import { env, isOctoConfigured, resolveAppUrl } from "@/lib/server/env";

function normalizeOctoStatus(status: string | undefined) {
  switch ((status ?? "").toLowerCase()) {
    case "succeeded":
    case "success":
      return "succeeded" as const;
    case "created":
      return "pending" as const;
    case "canceled":
      return "canceled" as const;
    case "failed":
      return "failed" as const;
    default:
      return "pending" as const;
  }
}

function buildOctoSignatureCandidates(secret: string, uuid: string, status: string) {
  return [
    createHash("sha1").update(`${secret}${uuid}${status}`).digest("hex"),
    createHash("sha1").update([secret, uuid, status].join(":")).digest("hex"),
    createHash("sha1").update([secret, uuid, status].join("")).digest("hex")
  ].map((value) => value.toUpperCase());
}

export const octoAdapter: PaymentProviderAdapter = {
  provider: "octo",
  async initPayment(input: PaymentInitInput): Promise<PaymentInitResult> {
    if (!isOctoConfigured() || env.paymentSandboxFallback) {
      const providerTransactionId = `oct_${crypto.randomUUID()}`;

      return {
        provider: "octo",
        paymentUrl: resolveAppUrl(`/success?orderId=${input.orderId}`),
        providerTransactionId,
        checkoutSessionId: providerTransactionId,
        status: "pending",
        sandbox: true,
        autoCompleted: true,
        raw: {
          mode: "sandbox-fallback",
          shopTransactionId: input.orderNumber
        }
      };
    }

    const initTime = new Date().toISOString().slice(0, 19).replace("T", " ");
    const response = await fetch(`${env.octoApiBase}/prepare_payment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        octo_shop_id: Number(env.octoShopId),
        octo_secret: env.octoSecret,
        shop_transaction_id: input.orderNumber,
        auto_capture: true,
        test: env.octoMode !== "production",
        init_time: initTime,
        user_data: {
          user_id: input.orderId,
          phone: input.customerPhone ?? "",
          email: input.customerEmail ?? ""
        },
        total_sum: input.amount,
        currency: input.currency,
        description: input.description,
        basket: [
          {
            position_desc: input.description,
            count: 1,
            price: input.amount,
            inn: "000000000",
            package_code: "1234567",
            nds: 0
          }
        ],
        payment_methods: [
          { method: "bank_card" },
          { method: "uzcard" },
          { method: "humo" }
        ],
        return_url: input.returnUrl,
        notify_url: input.notifyUrl,
        language: "uz",
        ttl: 15
      })
    });

    const data = (await response.json()) as {
      error?: number;
      errMessage?: string;
      data?: {
        octo_payment_UUID: string;
        octo_pay_url: string;
        status: string;
      };
      octo_payment_UUID?: string;
      octo_pay_url?: string;
      status?: string;
    };

    if (!response.ok || data.error) {
      throw new Error(data.errMessage ?? "Octo payment initialization failed.");
    }

    const providerTransactionId =
      data.data?.octo_payment_UUID ?? data.octo_payment_UUID ?? input.orderNumber;
    const paymentUrl = data.data?.octo_pay_url ?? data.octo_pay_url;

    if (!paymentUrl) {
      throw new Error("Octo did not return a payment URL.");
    }

    return {
      provider: "octo",
      paymentUrl,
      providerTransactionId,
      checkoutSessionId: providerTransactionId,
      status: normalizeOctoStatus(data.data?.status ?? data.status),
      raw: data
    };
  },
  async verifyWebhook({
    payload
  }: PaymentWebhookContext): Promise<PaymentWebhookResult> {
    const uuid = String(payload.octo_payment_UUID ?? "");
    const status = String(payload.status ?? "");
    const signature = String(payload.signature ?? "").toUpperCase();
    const verified = env.octoWebhookSecret
      ? buildOctoSignatureCandidates(env.octoWebhookSecret, uuid, status).includes(
          signature
        )
      : true;

    return {
      provider: "octo",
      verified,
      orderLookupKey: String(payload.shop_transaction_id ?? ""),
      providerTransactionId: uuid,
      status: normalizeOctoStatus(status),
      amount:
        typeof payload.total_sum === "number" ? Number(payload.total_sum) : undefined,
      raw: payload,
      failureMessage:
        normalizeOctoStatus(status) === "failed"
          ? "Octo marked the transaction as failed."
          : undefined
    };
  },
  async getTransactionStatus(shopTransactionId) {
    if (!isOctoConfigured()) {
      return {
        status: "pending" as const,
        raw: {
          provider: "octo",
          shopTransactionId
        }
      };
    }

    const response = await fetch(`${env.octoApiBase}/prepare_payment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        octo_shop_id: Number(env.octoShopId),
        octo_secret: env.octoSecret,
        shop_transaction_id: shopTransactionId
      })
    });

    const data = (await response.json()) as {
      data?: { status?: string };
    };

    return {
      status: normalizeOctoStatus(data.data?.status),
      raw: data
    };
  }
};
