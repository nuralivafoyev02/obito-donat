import { MotionPage } from "@/components/motion/motion-page";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { PageHero } from "@/components/shared/page-hero";
import { getCatalogGames } from "@/lib/server/catalog";

export default async function CatalogPage() {
  const games = await getCatalogGames();

  return (
    <MotionPage className="safe-px space-y-6 py-4 pb-10">
      <PageHero
        eyebrow="Catalog"
        title="Browse premium game top-ups built for mobile speed."
        description="Search fast, filter by genre, and jump straight into the game flow that fits the player. Cards stay compact on phones and open into denser grids on desktop."
      />
      <CatalogBrowser games={games} />
    </MotionPage>
  );
}
