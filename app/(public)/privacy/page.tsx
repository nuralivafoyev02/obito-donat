import { MotionPage } from "@/components/motion/motion-page";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <MotionPage className="safe-px space-y-6 py-4 pb-10">
      <PageHero
        eyebrow="Privacy"
        title="Privacy and data handling"
        description="Player IDs, payment metadata, and support data are handled only as needed to complete orders, prevent fraud, and support customers."
      />
      <Card>
        <CardContent className="space-y-4 p-5 sm:p-6">
          {[
            "We store account identifiers required for top-up fulfillment and order tracking.",
            "Payment verification is performed server-side. Client-only success states are never trusted.",
            "Supplier and payment payloads may be logged for reconciliation, fraud prevention, and support audits.",
            "Saved player IDs and favorites are tied to the authenticated customer profile."
          ].map((item) => (
            <p key={item}>{item}</p>
          ))}
        </CardContent>
      </Card>
    </MotionPage>
  );
}
