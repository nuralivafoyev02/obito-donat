import { MotionPage } from "@/components/motion/motion-page";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { promoCampaigns } from "@/lib/data/mock-catalog";

export default function PromosPage() {
  return (
    <MotionPage className="safe-px space-y-6 py-4 pb-10">
      <PageHero
        eyebrow="Promotions"
        title="Short, sharp offers that help conversion."
        description="Promo rules stay clear, readable, and easy to apply inside the checkout flow without turning the experience into noise."
      />
      <div className="grid gap-4 md:grid-cols-2 laptop:grid-cols-3">
        {promoCampaigns.map((promo) => (
          <Card key={promo.code}>
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[15px] font-semibold text-white">{promo.title}</div>
                  <div className="mt-1 text-[12px] text-brand-200">{promo.valueLabel}</div>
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
      </div>
    </MotionPage>
  );
}
