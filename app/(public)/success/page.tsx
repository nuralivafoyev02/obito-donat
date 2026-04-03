import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { MotionPage } from "@/components/motion/motion-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export default async function SuccessPage({
  searchParams
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;

  return (
    <MotionPage className="safe-px page-bottom-floating-space flex min-h-[70vh] items-center justify-center py-8 laptop:pb-8">
      <div className="surface-strong max-w-xl p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-300" />
        <h1 className="mt-5 text-3xl">Payment confirmed.</h1>
        <p className="mt-3">
          Your order is now tracked through the fulfillment layer. Delivery may
          already be in progress.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href={orderId ? `/order/${orderId}` : "/catalog"}
            className={cn(buttonVariants({ size: "lg" }))}
          >
            {orderId ? "Track order" : "Back to catalog"}
          </Link>
          <Link
            href="/support"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Contact support
          </Link>
        </div>
      </div>
    </MotionPage>
  );
}
