import type { OrderRecord, SupportTicketCard, WalletTransaction } from "@/lib/data/types";

export const sampleOrders: OrderRecord[] = [
  {
    id: "ord_live_001",
    orderNumber: "OBI-260403-A91C7D21",
    createdAt: "2026-04-03T09:14:00.000Z",
    gameSlug: "mobile-legends",
    gameName: "Mobile Legends",
    productName: "172 Diamonds",
    amount: 27900,
    paymentProvider: "uzum",
    supplier: "buypin",
    orderStatus: "fulfilled",
    paymentStatus: "succeeded",
    fulfillmentStatus: "succeeded",
    accountSummary: {
      "User ID": "18200183",
      "Zone ID": "4902"
    },
    promoCode: "WELCOME7",
    estimatedDelivery: "1-5 min",
    timeline: [
      {
        id: "evt1",
        title: "Order created",
        description: "Checkout request validated and order opened.",
        timestamp: "2026-04-03T09:14:00.000Z",
        status: "done"
      },
      {
        id: "evt2",
        title: "Payment verified",
        description: "Uzum marked the transaction as successful.",
        timestamp: "2026-04-03T09:14:35.000Z",
        status: "done"
      },
      {
        id: "evt3",
        title: "Supplier accepted",
        description: "BuyPin picked up the order for processing.",
        timestamp: "2026-04-03T09:15:10.000Z",
        status: "done"
      },
      {
        id: "evt4",
        title: "Top-up delivered",
        description: "The diamonds were delivered successfully.",
        timestamp: "2026-04-03T09:16:02.000Z",
        status: "done"
      }
    ]
  },
  {
    id: "ord_live_002",
    orderNumber: "OBI-260403-C74D928E",
    createdAt: "2026-04-03T12:48:00.000Z",
    gameSlug: "pubg-mobile",
    gameName: "PUBG Mobile",
    productName: "325 UC",
    amount: 53500,
    paymentProvider: "octo",
    supplier: "unipin",
    orderStatus: "supplier_processing",
    paymentStatus: "succeeded",
    fulfillmentStatus: "processing",
    accountSummary: {
      "Player ID": "5491029384"
    },
    estimatedDelivery: "2-8 min",
    note: "Supplier confirmed stock and is processing now.",
    timeline: [
      {
        id: "evt1",
        title: "Order created",
        description: "Checkout request validated and order opened.",
        timestamp: "2026-04-03T12:48:00.000Z",
        status: "done"
      },
      {
        id: "evt2",
        title: "Payment verified",
        description: "Octo confirmed payment settlement.",
        timestamp: "2026-04-03T12:48:31.000Z",
        status: "done"
      },
      {
        id: "evt3",
        title: "Supplier processing",
        description: "UniPin is currently delivering the UC pack.",
        timestamp: "2026-04-03T12:49:18.000Z",
        status: "current"
      },
      {
        id: "evt4",
        title: "Delivery complete",
        description: "Waiting for supplier confirmation.",
        timestamp: "2026-04-03T12:51:00.000Z",
        status: "pending"
      }
    ]
  },
  {
    id: "ord_live_003",
    orderNumber: "OBI-260402-FE2310AB",
    createdAt: "2026-04-02T18:26:00.000Z",
    gameSlug: "call-of-duty-mobile",
    gameName: "Call of Duty Mobile",
    productName: "880 CP",
    amount: 111900,
    paymentProvider: "uzum",
    supplier: "manual",
    orderStatus: "manual_review",
    paymentStatus: "succeeded",
    fulfillmentStatus: "manual_review",
    accountSummary: {
      OpenID: "CODM#84A7"
    },
    estimatedDelivery: "4-10 min",
    note: "Primary supplier rejected the request. Manual fallback has been opened.",
    timeline: [
      {
        id: "evt1",
        title: "Order created",
        description: "Checkout request validated and order opened.",
        timestamp: "2026-04-02T18:26:00.000Z",
        status: "done"
      },
      {
        id: "evt2",
        title: "Payment verified",
        description: "Payment settled successfully through Uzum.",
        timestamp: "2026-04-02T18:26:25.000Z",
        status: "done"
      },
      {
        id: "evt3",
        title: "Supplier failed",
        description: "The primary supplier returned an inventory mismatch.",
        timestamp: "2026-04-02T18:27:00.000Z",
        status: "issue"
      },
      {
        id: "evt4",
        title: "Manual review opened",
        description: "Ops team is reviewing the order and fallback route.",
        timestamp: "2026-04-02T18:27:22.000Z",
        status: "current"
      }
    ]
  }
];

export const walletTransactions: WalletTransaction[] = [
  {
    id: "wlt_001",
    type: "credit",
    title: "Wallet top-up",
    amount: 100000,
    createdAt: "2026-04-01T10:00:00.000Z"
  },
  {
    id: "wlt_002",
    type: "debit",
    title: "Used for PUBG Mobile order",
    amount: -18000,
    createdAt: "2026-04-03T12:48:00.000Z"
  },
  {
    id: "wlt_003",
    type: "refund",
    title: "Partial refund credit",
    amount: 12000,
    createdAt: "2026-04-03T16:10:00.000Z"
  }
];

export const supportTickets: SupportTicketCard[] = [
  {
    id: "tick_001",
    subject: "PUBG order still processing",
    status: "pending",
    updatedAt: "2026-04-03T13:05:00.000Z"
  },
  {
    id: "tick_002",
    subject: "Need help finding MLBB Zone ID",
    status: "resolved",
    updatedAt: "2026-04-02T08:40:00.000Z"
  }
];
