import type { SupplierProvider } from "@/lib/data/types";
import type { SupplierAdapter } from "@/lib/suppliers/types";
import { buypinAdapter } from "@/lib/suppliers/buypin";
import { manualAdapter } from "@/lib/suppliers/manual";
import { unipinAdapter } from "@/lib/suppliers/unipin";

const registry: Record<SupplierProvider, SupplierAdapter> = {
  buypin: buypinAdapter,
  unipin: unipinAdapter,
  manual: manualAdapter
};

export function getSupplierAdapter(supplier: SupplierProvider) {
  return registry[supplier];
}
