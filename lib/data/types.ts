import type { HTMLAttributes } from "react";

export type PaymentProvider = "uzum" | "octo" | "wallet";
export type SupplierProvider = "buypin" | "unipin" | "manual";
export type OrderStatus =
  | "created"
  | "awaiting_payment"
  | "paid"
  | "payment_failed"
  | "fulfillment_pending"
  | "supplier_processing"
  | "fulfilled"
  | "partially_fulfilled"
  | "failed"
  | "manual_review"
  | "refunded"
  | "canceled";
export type PaymentStatus =
  | "created"
  | "pending"
  | "authorized"
  | "succeeded"
  | "failed"
  | "canceled"
  | "refunded";
export type FulfillmentStatus =
  | "pending"
  | "processing"
  | "succeeded"
  | "partial"
  | "failed"
  | "manual_review"
  | "canceled";

export interface GameFieldOption {
  label: string;
  value: string;
}

export interface GameField {
  key: string;
  label: string;
  placeholder: string;
  helpText: string;
  type: "text" | "number" | "email" | "phone" | "select";
  required: boolean;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  minLength?: number;
  maxLength?: number;
  options?: GameFieldOption[];
  validationHint: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  faceValue: number;
  bonusValue?: number;
  price: number;
  originalPrice?: number;
  popular?: boolean;
  badge?: string;
  deliveryEstimate: string;
  supplierPriority: SupplierProvider[];
}

export interface GameFaq {
  question: string;
  answer: string;
}

export interface Game {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heroTag: string;
  accent: string;
  accentSoft: string;
  logoText: string;
  rating: string;
  activePlayers: string;
  averageDelivery: string;
  popular?: boolean;
  category: string;
  featured: boolean;
  bannerLabel: string;
  promoNote: string;
  fields: GameField[];
  products: Product[];
  faqs: GameFaq[];
  relatedSlugs: string[];
}

export interface PromoCampaign {
  code: string;
  title: string;
  description: string;
  valueLabel: string;
  appliesTo: string;
}

export interface OrderTimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: "done" | "current" | "pending" | "issue";
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  createdAt: string;
  gameSlug: string;
  gameName: string;
  productName: string;
  amount: number;
  paymentProvider: PaymentProvider;
  supplier: SupplierProvider;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  accountSummary: Record<string, string>;
  promoCode?: string;
  estimatedDelivery: string;
  note?: string;
  timeline: OrderTimelineEvent[];
}

export interface WalletTransaction {
  id: string;
  type: "credit" | "debit" | "refund";
  title: string;
  amount: number;
  createdAt: string;
}

export interface SupportTicketCard {
  id: string;
  subject: string;
  status: "open" | "pending" | "resolved";
  updatedAt: string;
}
