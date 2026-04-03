export const orderStatusMap = {
  created: {
    label: "Created",
    tone: "muted",
    description: "Order is created and waiting for payment setup."
  },
  awaiting_payment: {
    label: "Awaiting payment",
    tone: "warning",
    description: "Payment session is ready. Waiting for customer confirmation."
  },
  paid: {
    label: "Paid",
    tone: "success",
    description: "Payment is verified and the order is ready for fulfillment."
  },
  payment_failed: {
    label: "Payment failed",
    tone: "danger",
    description: "Payment could not be verified or it failed downstream."
  },
  fulfillment_pending: {
    label: "Fulfillment pending",
    tone: "warning",
    description: "Payment succeeded. Routing to the supplier layer now."
  },
  supplier_processing: {
    label: "Supplier processing",
    tone: "accent",
    description: "Supplier accepted the job and is processing delivery."
  },
  fulfilled: {
    label: "Fulfilled",
    tone: "success",
    description: "Top-up completed successfully."
  },
  partially_fulfilled: {
    label: "Partially fulfilled",
    tone: "warning",
    description: "One or more items completed, but the order still needs review."
  },
  failed: {
    label: "Failed",
    tone: "danger",
    description: "Supplier processing failed and needs retry or manual help."
  },
  manual_review: {
    label: "Manual review",
    tone: "warning",
    description: "Ops team is reviewing a mismatch or edge case."
  },
  refunded: {
    label: "Refunded",
    tone: "muted",
    description: "Payment was refunded."
  },
  canceled: {
    label: "Canceled",
    tone: "muted",
    description: "Order was canceled before completion."
  }
} as const;
