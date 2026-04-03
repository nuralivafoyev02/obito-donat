import { notFound } from "next/navigation";

import { CheckoutForm } from "@/components/checkout/checkout-form";
import { MotionPage } from "@/components/motion/motion-page";
import { PageHero } from "@/components/shared/page-hero";
import { getGameDetails } from "@/lib/server/catalog";

export default async function CheckoutPage({
  params,
  searchParams
}: {
  params: Promise<{ gameSlug: string }>;
  searchParams: Promise<{ product?: string }>;
}) {
  const { gameSlug } = await params;
  const { product } = await searchParams;
  const game = await getGameDetails(gameSlug);

  if (!game) {
    notFound();
  }

  return (
    <MotionPage className="safe-px page-bottom-sticky-space space-y-6 py-4 laptop:pb-10">
      <PageHero
        eyebrow="Checkout"
        title={`Finish your ${game.name} top-up`}
        description="Compact, keyboard-safe, and clear on phone first. Payment verification and fulfillment routing stay separate behind the scenes so the order state remains honest."
      />
      <CheckoutForm game={game} initialProductId={product} />
    </MotionPage>
  );
}
