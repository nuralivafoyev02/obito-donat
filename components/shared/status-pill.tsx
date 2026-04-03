import { Badge } from "@/components/ui/badge";
import { orderStatusMap } from "@/lib/constants/order-status";
import type { OrderStatus } from "@/lib/data/types";

export function StatusPill({ status }: { status: OrderStatus }) {
  const config = orderStatusMap[status];
  const tone =
    config.tone === "accent"
      ? "accent"
      : config.tone === "success"
        ? "success"
        : config.tone === "danger"
          ? "danger"
          : config.tone === "warning"
            ? "warning"
            : "default";

  return <Badge tone={tone}>{config.label}</Badge>;
}
