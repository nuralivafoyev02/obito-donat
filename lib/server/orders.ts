import { sampleOrders, supportTickets, walletTransactions } from "@/lib/data/mock-orders";
import { getStoredOrder } from "@/lib/orders/repository";

export async function getOrderDetails(orderId: string) {
  const runtimeOrder = await getStoredOrder(orderId);
  if (runtimeOrder) {
    return runtimeOrder;
  }

  return sampleOrders.find((order) => order.id === orderId || order.orderNumber === orderId) ?? null;
}

export async function getRecentOrders(limit = 5) {
  return sampleOrders.slice(0, limit);
}

export async function getWalletTransactions() {
  return walletTransactions;
}

export async function getSupportTickets() {
  return supportTickets;
}
