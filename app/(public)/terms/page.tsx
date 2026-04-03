import { MotionPage } from "@/components/motion/motion-page";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <MotionPage className="safe-px space-y-6 py-4 pb-10">
      <PageHero
        eyebrow="Terms"
        title="Digital goods terms"
        description="These terms cover digital game top-ups, account accuracy, payment verification, supplier routing, and refund handling."
      />
      <Card>
        <CardContent className="space-y-4 p-5 sm:p-6">
          {[
            "Customers are responsible for providing correct player and account details before payment.",
            "Payment confirmation does not always mean instant supplier completion. Fulfillment status is tracked independently.",
            "Orders can be retried, rerouted, or placed into manual review when supplier conditions require it.",
            "Refund handling follows provider verification, supplier state, and fraud review rules."
          ].map((item) => (
            <p key={item}>{item}</p>
          ))}
        </CardContent>
      </Card>
    </MotionPage>
  );
}
