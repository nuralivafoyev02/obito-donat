import { MotionPage } from "@/components/motion/motion-page";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/constants/site";

export default function SupportPage() {
  return (
    <MotionPage className="safe-px space-y-6 py-4 pb-10">
      <PageHero
        eyebrow="Support"
        title="Reach ops fast when a payment or delivery needs help."
        description="Support stays easy to find throughout the product. Use the order page for order-linked help or contact the team directly through the channels below."
      />
      <div className="grid gap-5 laptop:grid-cols-[0.95fr,1.05fr]">
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="text-sm font-semibold text-white">Channels</div>
            <div className="grid gap-3">
              {[
                ["Telegram", siteConfig.supportHandle],
                ["Email", siteConfig.supportEmail],
                ["Phone", siteConfig.supportPhone]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="text-[12px] text-slate-400">{label}</div>
                  <div className="mt-1 text-[14px] font-semibold text-white">{value}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="text-sm font-semibold text-white">Support flow</div>
            <div className="grid gap-3">
              {[
                "Use the order page if payment succeeded but fulfillment is still pending.",
                "Contact support immediately if money left your account and no order was created.",
                "Manual review is visible in the order timeline when ops steps in."
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4 text-[13px] text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionPage>
  );
}
