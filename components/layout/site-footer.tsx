import Link from "next/link";

import { publicNavigation, siteConfig } from "@/lib/constants/site";

export function SiteFooter() {
  return (
    <footer className="safe-px safe-pb mt-16 border-t border-white/10 pb-28 pt-10 lg:pb-10">
      <div className="mobile-shell grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-3">
          <div className="text-lg font-semibold text-white">{siteConfig.name}</div>
          <p className="max-w-xl">
            Premium game top-ups for Uzbekistan with clean mobile UX, verified
            payments, and tracked fulfillment.
          </p>
        </div>
        <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
          {publicNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
