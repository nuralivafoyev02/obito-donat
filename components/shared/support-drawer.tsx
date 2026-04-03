"use client";

import { useState } from "react";
import Link from "next/link";
import { Headset, MessageCircleMore, Phone } from "lucide-react";
import { usePathname } from "next/navigation";

import { BottomSheet } from "@/components/ui/bottom-sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  shouldCompactSupportTrigger,
  shouldHideSupportTrigger
} from "@/lib/constants/responsive-routes";
import { siteConfig } from "@/lib/constants/site";
import { useKeyboardOpen } from "@/lib/utils/use-keyboard-open";
import { cn } from "@/lib/utils/cn";

export function SupportDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const keyboardOpen = useKeyboardOpen();
  const compact = shouldCompactSupportTrigger(pathname);

  if (keyboardOpen || shouldHideSupportTrigger(pathname)) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "fixed right-4 z-30 inline-flex items-center justify-center border border-brand-400/20 bg-brand-500/90 text-sm font-semibold text-white shadow-glow backdrop-blur transition hover:bg-brand-500",
          compact
            ? "bottom-[calc(1rem+env(safe-area-inset-bottom))] h-12 w-12 rounded-full xl:bottom-6"
            : "bottom-[calc(5.75rem+env(safe-area-inset-bottom))] h-12 gap-2 rounded-full px-4 xl:bottom-6"
        )}
        aria-label="Open support"
      >
        <Headset className="h-4 w-4" />
        {!compact ? "Support" : null}
      </button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Support">
        <div className="space-y-4">
          <p className="text-[13px] text-slate-300">
            Payment issue, delayed supplier, or wrong player ID? Reach support
            fast without leaving the flow.
          </p>
          <div className="grid gap-3">
            <Link
              href="/support"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}
            >
              <MessageCircleMore className="h-4 w-4" />
              Open support center
            </Link>
            <a
              href={`https://t.me/${siteConfig.supportHandle.replace("@", "")}`}
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "w-full")}
            >
              Chat on Telegram
            </a>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "w-full")}
            >
              <Phone className="h-4 w-4" />
              {siteConfig.supportEmail}
            </a>
          </div>
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
