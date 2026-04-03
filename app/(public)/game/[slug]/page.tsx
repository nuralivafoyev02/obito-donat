import { notFound } from "next/navigation";

import { MotionPage } from "@/components/motion/motion-page";
import { GameTopupBuilder } from "@/components/game/game-topup-builder";
import { Reveal } from "@/components/motion/reveal";
import { GameCard } from "@/components/shared/game-card";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getGameDetails, getRelatedGameCards } from "@/lib/server/catalog";

export default async function GamePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = await getGameDetails(slug);

  if (!game) {
    notFound();
  }

  const relatedGames = await getRelatedGameCards(slug);

  return (
    <MotionPage className="safe-px page-bottom-sticky-space space-y-6 py-4 laptop:pb-10">
      <PageHero
        eyebrow={game.category}
        title={`${game.name} top-up`}
        description={game.description}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent">{game.bannerLabel}</Badge>
          <Badge>{game.activePlayers}</Badge>
          <Badge tone="success">{game.averageDelivery}</Badge>
        </div>
      </PageHero>

      <GameTopupBuilder game={game} />

      <Reveal className="grid gap-5 laptop:grid-cols-[1fr,1fr]">
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <SectionHeading
              eyebrow="Price notes"
              title="Clear pricing. No clutter."
              description="Discounts and supplier priorities are visible in the checkout quote before payment."
            />
            <div className="grid gap-3">
              {game.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div>
                    <div className="text-[14px] font-semibold text-white">{product.name}</div>
                    <div className="text-[12px] text-slate-400">
                      {product.deliveryEstimate}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-semibold text-white">
                      {product.price.toLocaleString("en-US")} UZS
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Suppliers: {product.supplierPriority.join(" -> ")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <SectionHeading
              eyebrow="FAQ"
              title="Before you pay"
              description={game.promoNote}
            />
            <div className="grid gap-3">
              {game.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="text-[14px] font-semibold text-white">{faq.question}</div>
                  <p className="mt-2">{faq.answer}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </Reveal>

      <section className="space-y-4">
        <Reveal>
          <SectionHeading
            eyebrow="Related games"
            title="Keep the next top-up one tap away."
            description="The platform is designed to expand across games without changing the checkout model."
          />
        </Reveal>
        <Reveal className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
          {relatedGames.map((relatedGame) => (
            <GameCard key={relatedGame.id} game={relatedGame} />
          ))}
        </Reveal>
      </section>
    </MotionPage>
  );
}
