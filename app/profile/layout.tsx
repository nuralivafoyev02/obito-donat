import Link from "next/link";

import { profileNavigation } from "@/lib/constants/site";

export default function ProfileLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="safe-px py-4 pb-10">
      <div className="space-y-5">
        <div className="surface-strong p-5 sm:p-6 laptop:p-7">
          <div className="eyebrow">Profile</div>
          <h1 className="mt-4 text-[26px] sm:text-[34px]">Your top-up hub</h1>
          <p className="mt-2 max-w-2xl">
            Wallet, saved player IDs, recent orders, favorites, and promo usage in a
            compact mobile-first account area.
          </p>
          <div className="thin-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            {profileNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
