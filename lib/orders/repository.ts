import { games } from "@/lib/data/mock-catalog";
import { sampleOrders } from "@/lib/data/mock-orders";
import type {
  FulfillmentStatus,
  Game,
  OrderRecord,
  PaymentProvider,
  PaymentStatus,
  Product,
  SupplierProvider
} from "@/lib/data/types";
import { createIdempotencyKey } from "@/lib/utils/idempotency";

interface InternalOrder extends OrderRecord {
  rawAccount: Record<string, string>;
  clientRequestKey: string;
  subtotalAmount: number;
  feeAmount: number;
  discountAmount: number;
  walletAmount: number;
  customerEmail?: string;
  customerPhone?: string;
  productSku: string;
}

interface PaymentTransactionLog {
  orderId: string;
  provider: PaymentProvider;
  providerTransactionId: string;
  status: PaymentStatus;
  amount: number;
  raw: Record<string, unknown>;
  createdAt: string;
}

interface FulfillmentLog {
  orderId: string;
  supplier: SupplierProvider;
  supplierOrderId?: string;
  normalizedStatus: FulfillmentStatus;
  raw: Record<string, unknown>;
  createdAt: string;
}

const runtimeOrders: InternalOrder[] = sampleOrders.map((order) => ({
  ...order,
  rawAccount: order.accountSummary,
  clientRequestKey: createIdempotencyKey("seed"),
  subtotalAmount: order.amount,
  feeAmount: 0,
  discountAmount: 0,
  walletAmount: 0,
  productSku: order.productName
}));

const paymentLogs: PaymentTransactionLog[] = [];
const fulfillmentLogs: FulfillmentLog[] = [];

function createOrderNumber() {
  const stamp = new Date().toISOString().slice(2, 10).replaceAll("-", "");
  return `OBI-${stamp}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
}

function createOrderId() {
  return `ord_${crypto.randomUUID().replaceAll("-", "").slice(0, 18)}`;
}

function findCatalogContext(gameSlug: string, productId: string) {
  const game = games.find((item) => item.slug === gameSlug);
  const product = game?.products.find(
    (item) => item.id === productId || item.sku === productId || item.slug === productId
  );

  return { game, product };
}

function toAccountSummary(game: Game, account: Record<string, string>) {
  return Object.fromEntries(
    game.fields
      .filter((field) => account[field.key])
      .map((field) => [field.label, account[field.key]])
  );
}

function getLatestOrder(orderId: string) {
  return runtimeOrders.find((order) => order.id === orderId || order.orderNumber === orderId);
}

export async function createStoredOrder(input: {
  gameSlug: string;
  productId: string;
  paymentProvider: PaymentProvider;
  account: Record<string, string>;
  promoCode?: string;
  email?: string;
  phone?: string;
  subtotalAmount: number;
  feeAmount: number;
  discountAmount: number;
  walletAmount: number;
  totalAmount: number;
}) {
  const { game, product } = findCatalogContext(input.gameSlug, input.productId);

  if (!game || !product) {
    throw new Error("Game or product could not be resolved.");
  }

  const order: InternalOrder = {
    id: createOrderId(),
    orderNumber: createOrderNumber(),
    createdAt: new Date().toISOString(),
    gameSlug: game.slug,
    gameName: game.name,
    productName: product.name,
    amount: input.totalAmount,
    paymentProvider: input.paymentProvider,
    supplier: product.supplierPriority[0] ?? "manual",
    orderStatus: "awaiting_payment",
    paymentStatus: "pending",
    fulfillmentStatus: "pending",
    accountSummary: toAccountSummary(game, input.account),
    rawAccount: input.account,
    promoCode: input.promoCode,
    estimatedDelivery: product.deliveryEstimate,
    clientRequestKey: createIdempotencyKey("checkout"),
    subtotalAmount: input.subtotalAmount,
    feeAmount: input.feeAmount,
    discountAmount: input.discountAmount,
    walletAmount: input.walletAmount,
    customerEmail: input.email,
    customerPhone: input.phone,
    productSku: product.sku,
    timeline: [
      {
        id: crypto.randomUUID(),
        title: "Order created",
        description: "Checkout validation passed and payment session is being prepared.",
        timestamp: new Date().toISOString(),
        status: "done"
      },
      {
        id: crypto.randomUUID(),
        title: "Awaiting payment",
        description: "Waiting for provider confirmation.",
        timestamp: new Date().toISOString(),
        status: "current"
      }
    ]
  };

  runtimeOrders.unshift(order);

  return { order, game, product };
}

export async function getStoredOrder(orderId: string) {
  return getLatestOrder(orderId) ?? null;
}

export async function listStoredOrders() {
  return runtimeOrders;
}

export async function recordPaymentTransaction(input: PaymentTransactionLog) {
  paymentLogs.push(input);
}

export async function recordFulfillmentEvent(input: FulfillmentLog) {
  fulfillmentLogs.push(input);
}

export async function markOrderPaymentSucceeded(input: {
  orderLookupKey: string;
  providerTransactionId?: string;
}) {
  const order = getLatestOrder(input.orderLookupKey);

  if (!order) {
    return null;
  }

  order.paymentStatus = "succeeded";
  order.orderStatus = "fulfillment_pending";
  order.timeline = order.timeline.map((event) =>
    event.title === "Awaiting payment" ? { ...event, status: "done" } : event
  );
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Payment verified",
    description:
      "The payment provider confirmed settlement. Routing to fulfillment next.",
    timestamp: new Date().toISOString(),
    status: "done"
  });
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Fulfillment pending",
    description: "Selecting supplier and creating fulfillment task.",
    timestamp: new Date().toISOString(),
    status: "current"
  });

  return order;
}

export async function markOrderPaymentFailed(input: {
  orderLookupKey: string;
  message?: string;
}) {
  const order = getLatestOrder(input.orderLookupKey);

  if (!order) {
    return null;
  }

  order.paymentStatus = "failed";
  order.orderStatus = "payment_failed";
  order.note = input.message;
  order.timeline = order.timeline.map((event) =>
    event.title === "Awaiting payment" ? { ...event, status: "issue" } : event
  );
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Payment failed",
    description: input.message ?? "The payment provider reported a failure.",
    timestamp: new Date().toISOString(),
    status: "issue"
  });

  return order;
}

export async function markOrderSupplierProcessing(input: {
  orderId: string;
  supplier: SupplierProvider;
  supplierOrderId?: string;
}) {
  const order = getLatestOrder(input.orderId);

  if (!order) {
    return null;
  }

  order.supplier = input.supplier;
  order.fulfillmentStatus = "processing";
  order.orderStatus = "supplier_processing";
  order.timeline = order.timeline.map((event) =>
    event.title === "Fulfillment pending" ? { ...event, status: "done" } : event
  );
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Supplier processing",
    description: `${input.supplier.toUpperCase()} accepted the order for processing.`,
    timestamp: new Date().toISOString(),
    status: "current"
  });

  return order;
}

export async function markOrderFulfilled(input: {
  orderId: string;
  supplier: SupplierProvider;
}) {
  const order = getLatestOrder(input.orderId);

  if (!order) {
    return null;
  }

  order.supplier = input.supplier;
  order.fulfillmentStatus = "succeeded";
  order.orderStatus = "fulfilled";
  order.timeline = order.timeline.map((event) =>
    event.status === "current" ? { ...event, status: "done" } : event
  );
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Top-up delivered",
    description: `${input.supplier.toUpperCase()} confirmed successful delivery.`,
    timestamp: new Date().toISOString(),
    status: "done"
  });

  return order;
}

export async function markOrderManualReview(input: {
  orderId: string;
  supplier: SupplierProvider;
  message: string;
}) {
  const order = getLatestOrder(input.orderId);

  if (!order) {
    return null;
  }

  order.supplier = input.supplier;
  order.fulfillmentStatus = "manual_review";
  order.orderStatus = "manual_review";
  order.note = input.message;
  order.timeline = order.timeline.map((event) =>
    event.status === "current" ? { ...event, status: "issue" } : event
  );
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Manual review opened",
    description: input.message,
    timestamp: new Date().toISOString(),
    status: "current"
  });

  return order;
}

export async function markOrderFailed(input: {
  orderId: string;
  supplier: SupplierProvider;
  message: string;
}) {
  const order = getLatestOrder(input.orderId);

  if (!order) {
    return null;
  }

  order.supplier = input.supplier;
  order.fulfillmentStatus = "failed";
  order.orderStatus = "failed";
  order.note = input.message;
  order.timeline = order.timeline.map((event) =>
    event.status === "current" ? { ...event, status: "issue" } : event
  );
  order.timeline.push({
    id: crypto.randomUUID(),
    title: "Fulfillment failed",
    description: input.message,
    timestamp: new Date().toISOString(),
    status: "issue"
  });

  return order;
}

export async function getOrderContext(orderId: string): Promise<{
  order: InternalOrder;
  game: Game;
  product: Product;
} | null> {
  const order = getLatestOrder(orderId);

  if (!order) {
    return null;
  }

  const { game, product } = findCatalogContext(order.gameSlug, order.productSku);

  if (!game || !product) {
    return null;
  }

  return { order, game, product };
}
