import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HomeHero } from "@/components/home/home-hero";
import { MotionPage } from "@/components/motion/motion-page";
import { Reveal } from "@/components/motion/reveal";
import { GameCard } from "@/components/shared/game-card";
import { MetricCard } from "@/components/shared/metric-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getHomepageCollections } from "@/lib/server/catalog";
import { cn } from "@/lib/utils/cn";

export default async function HomePage() {
  const collections = await getHomepageCollections();

  return (
    <MotionPage className="pb-8">
      <HomeHero featuredGames={collections.featuredGames} />

      <section className="safe-px mt-6">
        <Reveal className="grid gap-4 sm:grid-cols-2 laptop:grid-cols-4">
          {collections.homepageStats.map((stat) => (
            <MetricCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </Reveal>
      </section>

      <section className="safe-px mt-12 space-y-6">
        <Reveal>
          <SectionHeading
            eyebrow="Popular now"
            title="Top-up flows tuned for fast scanning and quick decisions."
            description="Large tap targets, clean pricing, and compact cards keep the entire browse-to-buy flow friction-light on smartphones."
          />
        </Reveal>
        <Reveal className="grid gap-4 md:grid-cols-2 laptop:grid-cols-4">
          {collections.popularGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </Reveal>
      </section>

      <section className="safe-px mt-12 grid gap-5 laptop:grid-cols-[1fr,1fr]">
        <Reveal className="surface p-5 sm:p-6">
          <SectionHeading
            eyebrow="Why Obito"
            title="Built for trust, speed, and visibility."
            description="The operational model is made for payment-provider variance and supplier variance, not just clean demo states."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {collections.whyUsItems.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <div className="text-[15px] font-semibold text-white">{item.title}</div>
                <p className="mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="surface p-5 sm:p-6">
          <SectionHeading
            eyebrow="How it works"
            title="Four fast steps. Clean all the way through."
            description="The checkout pattern stays minimal, keyboard-safe, and easy to finish one-handed."
          />
          <div className="mt-6 grid gap-3">
            {collections.howItWorks.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500/10 text-sm font-bold text-brand-100">
                  {index + 1}
                </div>
                <div className="text-[14px] font-semibold text-white">{step}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="safe-px mt-12 space-y-6">
        <Reveal>
          <SectionHeading
            eyebrow="Promos"
            title="Live offers without clutter."
            description="Campaigns stay short, clear, and visible inside the buying flow so discounts help conversion instead of adding noise."
          />
        </Reveal>
        <Reveal className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
          {collections.promoCampaigns.map((promo) => (
            <Card key={promo.code} className="overflow-hidden">
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[15px] font-semibold text-white">{promo.title}</div>
                    <div className="mt-1 text-[12px] font-semibold text-brand-200">
                      {promo.valueLabel}
                    </div>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200">
                    {promo.code}
                  </div>
                </div>
                <p>{promo.description}</p>
                <div className="text-[12px] text-slate-400">{promo.appliesTo}</div>
              </CardContent>
            </Card>
          ))}
        </Reveal>
      </section>

      <section className="safe-px mt-12 grid gap-5 laptop:grid-cols-[0.95fr,1.05fr]">
        <Reveal className="surface p-5 sm:p-6">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions players ask before they pay."
            description="We keep answers sharp so the checkout stays confident and fast."
          />
          <div className="mt-6 grid gap-3">
            {[
              {
                q: "How long do top-ups take?",
                a: "Most orders land within a few minutes after payment verification."
              },
              {
                q: "Can payment succeed while delivery is still pending?",
                a: "Yes. Payment and fulfillment are tracked separately so you can see the exact state."
              },
              {
                q: "What if a supplier fails?",
                a: "The system can retry, reroute, or escalate to manual review without hiding the payment result."
              }
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <div className="text-[14px] font-semibold text-white">{item.q}</div>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="surface-strong flex flex-col justify-between gap-6 px-5 py-6 sm:px-8 sm:py-8">
          <div className="space-y-4">
            <div className="eyebrow">Ready to top up</div>
            <h2 className="max-w-xl text-[28px] leading-tight sm:text-[38px]">
              Move from browse to payment in a few fast taps.
            </h2>
            <p className="max-w-xl text-[14px] text-slate-300">
              Designed mobile-first for Uzbekistan, with premium polish on laptop
              and desktop when users come back on bigger screens.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/catalog" className={cn(buttonVariants({ size: "xl" }), "w-full sm:w-auto")}>
              Open catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/support"
              className={cn(
                buttonVariants({ variant: "secondary", size: "xl" }),
                "w-full sm:w-auto"
              )}
            >
              Talk to support
            </Link>
          </div>
        </Reveal>
      </section>
    </MotionPage>
  );
}
