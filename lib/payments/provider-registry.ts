import type { PaymentProvider } from "@/lib/data/types";
import type { PaymentProviderAdapter } from "@/lib/payments/types";
import { octoAdapter } from "@/lib/payments/octo";
import { uzumAdapter } from "@/lib/payments/uzum";

const registry: Record<string, PaymentProviderAdapter> = {
  uzum: uzumAdapter,
  octo: octoAdapter
};

export function getPaymentProvider(provider: PaymentProvider) {
  if (provider === "wallet") {
    return null;
  }

  return registry[provider];
}
