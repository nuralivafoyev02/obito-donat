import { games, getGameBySlug, getRelatedGames, homepageStats, howItWorks, promoCampaigns, whyUsItems } from "@/lib/data/mock-catalog";

export async function getCatalogGames() {
  return games;
}

export async function getFeaturedGames() {
  return games.filter((game) => game.featured);
}

export async function getGameDetails(slug: string) {
  return getGameBySlug(slug) ?? null;
}

export async function getGameProducts(slug: string) {
  return getGameBySlug(slug)?.products ?? [];
}

export async function getRelatedGameCards(slug: string) {
  return getRelatedGames(slug);
}

export async function getHomepageCollections() {
  return {
    featuredGames: games.filter((game) => game.featured),
    popularGames: games.filter((game) => game.popular),
    homepageStats,
    whyUsItems,
    howItWorks,
    promoCampaigns
  };
}
