import type { PaymentProvider } from "@/lib/data/types";

const providerFees = {
  uzum: { percent: 0.014, fixed: 300 },
  octo: { percent: 0.017, fixed: 250 },
  wallet: { percent: 0, fixed: 0 }
} satisfies Record<PaymentProvider, { percent: number; fixed: number }>;

export function getPromoDiscount({
  gameSlug,
  subtotal,
  promoCode
}: {
  gameSlug: string;
  subtotal: number;
  promoCode?: string;
}) {
  const normalized = promoCode?.trim().toUpperCase();

  if (!normalized) {
    return 0;
  }

  if (normalized === "WELCOME7") {
    return Math.round(subtotal * 0.07);
  }

  if (normalized === "MLBOOST" && gameSlug === "mobile-legends") {
    return 4000;
  }

  if (normalized === "FASTTRACK" && subtotal >= 80000) {
    return 2500;
  }

  return 0;
}

export function estimateQuote({
  gameSlug,
  subtotal,
  paymentProvider,
  promoCode,
  useWallet = false,
  walletBalance = 0
}: {
  gameSlug: string;
  subtotal: number;
  paymentProvider: PaymentProvider;
  promoCode?: string;
  useWallet?: boolean;
  walletBalance?: number;
}) {
  const provider = providerFees[paymentProvider];
  const feeAmount = Math.round(subtotal * provider.percent + provider.fixed);
  const discountAmount = Math.min(
    subtotal,
    getPromoDiscount({ gameSlug, subtotal, promoCode })
  );
  const walletAmount = useWallet
    ? Math.min(walletBalance, Math.max(subtotal + feeAmount - discountAmount, 0))
    : 0;
  const total = Math.max(subtotal + feeAmount - discountAmount - walletAmount, 0);

  return {
    subtotal,
    feeAmount,
    discountAmount,
    walletAmount,
    total
  };
}
