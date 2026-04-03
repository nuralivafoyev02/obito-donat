import { games, promoCampaigns } from "@/lib/data/mock-catalog";
import { profileUser } from "@/lib/data/mock-user";
import { sampleOrders, supportTickets } from "@/lib/data/mock-orders";

export async function getAdminSnapshot() {
  const totalRevenue = sampleOrders.reduce((sum, order) => sum + order.amount, 0);
  const fulfillmentAtRisk = sampleOrders.filter((order) =>
    ["manual_review", "supplier_processing"].includes(order.orderStatus)
  ).length;

  return {
    metrics: [
      { label: "Revenue today", value: `${Math.round(totalRevenue / 1000)}k UZS` },
      { label: "Orders", value: `${sampleOrders.length}` },
      { label: "At risk", value: `${fulfillmentAtRisk}` },
      { label: "Support inbox", value: `${supportTickets.length}` }
    ],
    orders: sampleOrders,
    games,
    promos: promoCampaigns,
    users: [
      {
        id: "user_001",
        name: profileUser.fullName,
        email: profileUser.email,
        walletBalance: profileUser.walletBalance,
        savedAccounts: profileUser.savedAccounts.length
      },
      {
        id: "user_002",
        name: "Jamshid T.",
        email: "jamshid@example.com",
        walletBalance: 26000,
        savedAccounts: 1
      }
    ],
    suppliers: [
      {
        name: "BuyPin",
        key: "buypin",
        status: "Healthy",
        successRate: "98.2%",
        routing: "Primary on MLBB / Free Fire"
      },
      {
        name: "UniPin",
        key: "unipin",
        status: "Healthy",
        successRate: "96.7%",
        routing: "Fallback and high-value PUBG / CODM"
      },
      {
        name: "Manual",
        key: "manual",
        status: "Watching",
        successRate: "100% reviewed",
        routing: "Manual review fallback"
      }
    ],
    payments: [
      {
        name: "Uzum",
        fee: "1.4% + 300 UZS",
        status: "Healthy",
        volume: "61%"
      },
      {
        name: "Octo",
        fee: "1.7% + 250 UZS",
        status: "Healthy",
        volume: "32%"
      },
      {
        name: "Wallet",
        fee: "0%",
        status: "Healthy",
        volume: "7%"
      }
    ],
    tickets: supportTickets,
    settings: [
      {
        name: "Wallet enabled",
        value: "On"
      },
      {
        name: "Promo engine",
        value: "On"
      },
      {
        name: "Manual review alerts",
        value: "Telegram + Email"
      }
    ]
  };
}
