import { MotionPage } from "@/components/motion/motion-page";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";

const faqItems = [
  {
    question: "How fast are top-ups?",
    answer: "Most orders complete in a few minutes after payment verification."
  },
  {
    question: "Can a payment succeed while fulfillment is still pending?",
    answer:
      "Yes. The platform models payment and fulfillment separately so you can see the real state."
  },
  {
    question: "What happens if a supplier fails?",
    answer:
      "The order can retry, switch suppliers, or move into manual review without losing payment visibility."
  },
  {
    question: "Can I save player IDs?",
    answer: "Yes. The profile area is designed to store saved account identities for repeat purchases."
  }
];

export default function FaqPage() {
  return (
    <MotionPage className="safe-px space-y-6 py-4 pb-10">
      <PageHero
        eyebrow="FAQ"
        title="Answers that keep the buying flow clear."
        description="Short answers, high signal, and no generic filler. This product is designed around payment trust and fulfillment transparency."
      />
      <div className="grid gap-4">
        {faqItems.map((item) => (
          <Card key={item.question}>
            <CardContent className="space-y-2 p-5">
              <div className="text-[15px] font-semibold text-white">{item.question}</div>
              <p>{item.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </MotionPage>
  );
}
