import { getGameBySlug } from "@/lib/data/mock-catalog";
import type { PaymentProvider } from "@/lib/data/types";
import { getPaymentProvider } from "@/lib/payments/provider-registry";
import type { PaymentWebhookResult } from "@/lib/payments/types";
import { estimateQuote } from "@/lib/payments/fee-estimator";
import {
  createStoredOrder,
  getStoredOrder,
  markOrderPaymentFailed,
  markOrderPaymentSucceeded,
  recordPaymentTransaction
} from "@/lib/orders/repository";
import { dispatchFulfillment } from "@/lib/suppliers/fulfillment-service";
import { resolveAppUrl } from "@/lib/server/env";

export async function buildCheckoutQuote(input: {
  gameSlug: string;
  productId: string;
  paymentProvider: PaymentProvider;
  promoCode?: string;
  useWallet?: boolean;
}) {
  const game = getGameBySlug(input.gameSlug);
  const product = game?.products.find(
    (item) => item.id === input.productId || item.sku === input.productId || item.slug === input.productId
  );

  if (!game || !product) {
    throw new Error("Game or product was not found.");
  }

  const quote = estimateQuote({
    gameSlug: game.slug,
    subtotal: product.price,
    paymentProvider: input.paymentProvider,
    promoCode: input.promoCode,
    useWallet: input.useWallet,
    walletBalance: 22000
  });

  return { game, product, quote };
}

export async function createCheckoutOrder(input: {
  gameSlug: string;
  productId: string;
  paymentProvider: PaymentProvider;
  promoCode?: string;
  useWallet?: boolean;
  account: Record<string, string>;
  email?: string;
  phone?: string;
}) {
  const { game, product, quote } = await buildCheckoutQuote(input);
  const { order } = await createStoredOrder({
    ...input,
    subtotalAmount: quote.subtotal,
    feeAmount: quote.feeAmount,
    discountAmount: quote.discountAmount,
    walletAmount: quote.walletAmount,
    totalAmount: quote.total
  });

  if (input.paymentProvider === "wallet" || quote.total === 0) {
    await markOrderPaymentSucceeded({ orderLookupKey: order.id });
    await dispatchFulfillment(order.id);

    return {
      orderId: order.id,
      paymentUrl: resolveAppUrl(`/success?orderId=${order.id}`),
      order
    };
  }

  const adapter = getPaymentProvider(input.paymentProvider);

  if (!adapter) {
    throw new Error("Payment provider is not configured.");
  }

  const payment = await adapter.initPayment({
    orderId: order.id,
    orderNumber: order.orderNumber,
    amount: quote.total,
    currency: "UZS",
    description: `${game.name} · ${product.name}`,
    customerEmail: input.email,
    customerPhone: input.phone,
    returnUrl: resolveAppUrl(`/success?orderId=${order.id}`),
    notifyUrl: resolveAppUrl(`/api/payments/${input.paymentProvider}/webhook`)
  });

  await recordPaymentTransaction({
    orderId: order.id,
    provider: input.paymentProvider,
    providerTransactionId: payment.providerTransactionId,
    status: payment.status,
    amount: quote.total,
    raw: payment.raw,
    createdAt: new Date().toISOString()
  });

  if (payment.autoCompleted) {
    await markOrderPaymentSucceeded({ orderLookupKey: order.id });
    await dispatchFulfillment(order.id);
  }

  return {
    orderId: order.id,
    paymentUrl: payment.paymentUrl,
    payment
  };
}

export async function handlePaymentWebhook(result: PaymentWebhookResult) {
  if (!result.verified) {
    throw new Error("Webhook signature could not be verified.");
  }

  if (result.status === "succeeded") {
    const order = await markOrderPaymentSucceeded({
      orderLookupKey: result.orderLookupKey
    });

    if (!order) {
      return null;
    }

    await recordPaymentTransaction({
      orderId: order.id,
      provider: result.provider,
      providerTransactionId: result.providerTransactionId ?? result.orderLookupKey,
      status: result.status,
      amount: result.amount ?? order.amount,
      raw: result.raw,
      createdAt: new Date().toISOString()
    });
    await dispatchFulfillment(order.id);

    return order;
  }

  const order = await markOrderPaymentFailed({
    orderLookupKey: result.orderLookupKey,
    message: result.failureMessage
  });

  if (!order) {
    return null;
  }

  await recordPaymentTransaction({
    orderId: order.id,
    provider: result.provider,
    providerTransactionId: result.providerTransactionId ?? result.orderLookupKey,
    status: result.status,
    amount: result.amount ?? order.amount,
    raw: result.raw,
    createdAt: new Date().toISOString()
  });

  return order;
}

export async function getOrderForApi(orderId: string) {
  return getStoredOrder(orderId);
}
