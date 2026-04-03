import { games } from "@/lib/data/mock-catalog";
import { profileUser } from "@/lib/data/mock-user";
import { getRecentOrders, getSupportTickets, getWalletTransactions } from "@/lib/server/orders";

export async function getProfileOverview() {
  const [recentOrders, walletActivity, tickets] = await Promise.all([
    getRecentOrders(3),
    getWalletTransactions(),
    getSupportTickets()
  ]);

  const favoriteGames = games.filter((game) =>
    profileUser.favoriteGameSlugs.includes(game.slug)
  );

  return {
    user: profileUser,
    recentOrders,
    walletActivity,
    tickets,
    favoriteGames
  };
}
