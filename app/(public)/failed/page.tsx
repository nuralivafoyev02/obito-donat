import Link from "next/link";
import { AlertTriangle } from "lucide-react";

import { MotionPage } from "@/components/motion/motion-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

export default function FailedPage() {
  return (
    <MotionPage className="safe-px page-bottom-floating-space flex min-h-[70vh] items-center justify-center py-8 laptop:pb-8">
      <div className="surface-strong max-w-xl p-8 text-center">
        <AlertTriangle className="mx-auto h-14 w-14 text-rose-300" />
        <h1 className="mt-5 text-3xl">Checkout did not complete.</h1>
        <p className="mt-3">
          Payment may have failed, timed out, or needed verification. You can retry
          safely or contact support if money already left your account.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/catalog" className={cn(buttonVariants({ size: "lg" }))}>
            Retry checkout
          </Link>
          <Link
            href="/support"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Get support
          </Link>
        </div>
      </div>
    </MotionPage>
  );
}
