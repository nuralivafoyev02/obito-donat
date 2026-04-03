"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Headset, ShieldCheck, Wallet } from "lucide-react";
import { startTransition, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { estimateQuote } from "@/lib/payments/fee-estimator";
import { formatCurrency } from "@/lib/formatters/currency";
import type { Game, PaymentProvider } from "@/lib/data/types";
import { useKeyboardOpen } from "@/lib/utils/use-keyboard-open";
import { createOrderSchema } from "@/lib/validation/checkout";
import { cn } from "@/lib/utils/cn";

type CheckoutValues = z.infer<typeof createOrderSchema>;

const paymentMethods: Array<{
  id: PaymentProvider;
  name: string;
  description: string;
}> = [
  {
    id: "uzum",
    name: "Uzum",
    description: "Fast mobile payment with strong local familiarity."
  },
  {
    id: "octo",
    name: "Octo",
    description: "Clean redirect flow with resilient confirmation handling."
  },
  {
    id: "wallet",
    name: "Wallet",
    description: "Use stored balance first for the fastest checkout."
  }
];

export function CheckoutForm({
  game,
  initialProductId
}: {
  game: Game;
  initialProductId?: string;
}) {
  const router = useRouter();
  const [appliedPromo, setAppliedPromo] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [walletBalance] = useState(22000);
  const keyboardOpen = useKeyboardOpen();

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      productId: initialProductId ?? game.products[0]?.id,
      paymentProvider: "uzum",
      promoCode: "",
      useWallet: false,
      email: "",
      phone: "",
      agreeToTerms: true,
      account: Object.fromEntries(game.fields.map((field) => [field.key, ""]))
    }
  });

  const paymentProvider = form.watch("paymentProvider");
  const selectedProductId = form.watch("productId");
  const useWallet = form.watch("useWallet");
  const selectedProduct = useMemo(
    () => game.products.find((product) => product.id === selectedProductId) ?? game.products[0],
    [game.products, selectedProductId]
  );

  const quote = selectedProduct
    ? estimateQuote({
        gameSlug: game.slug,
        subtotal: selectedProduct.price,
        paymentProvider,
        promoCode: appliedPromo,
        useWallet,
        walletBalance
      })
    : null;

  async function onSubmit(values: CheckoutValues) {
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/checkout/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...values,
          gameSlug: game.slug,
          productId: selectedProduct?.id,
          paymentProvider,
          promoCode: appliedPromo || undefined
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(data.error ?? "Could not create your order.");
        return;
      }

      startTransition(() => {
        router.push(data.paymentUrl ?? `/order/${data.orderId}`);
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unexpected checkout error."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-5 laptop:grid-cols-[1.05fr,0.95fr]">
      <form
        id="checkout-form"
        className="space-y-5"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="text-sm font-semibold text-white">Pick your pack</div>
              <p className="mt-1 text-[13px] text-slate-400">
                Denominations stay thumb-friendly on mobile and turn into a tighter
                grid on larger screens.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {game.products.map((product) => {
                const active = selectedProductId === product.id;

                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => form.setValue("productId", product.id)}
                    className={cn(
                      "rounded-[24px] border p-4 text-left transition",
                      active
                        ? "border-brand-400/30 bg-brand-500/10 shadow-glow"
                        : "border-white/10 bg-white/5 hover:bg-white/[0.07]"
                    )}
                  >
                    <div className="text-[15px] font-semibold text-white">{product.name}</div>
                    <div className="mt-1 text-[12px] text-slate-400">{product.subtitle}</div>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div className="text-[15px] font-semibold text-white">
                        {formatCurrency(product.price)}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-300">
                        {product.deliveryEstimate}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="text-sm font-semibold text-white">Player details</div>
              <p className="mt-1 text-[13px] text-slate-400">
                Delivery depends on accurate account input, so the field hints stay
                visible at each step.
              </p>
            </div>
            <div className="space-y-4">
              {game.fields.map((field) => (
                <motion.div
                  key={field.key}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <Label htmlFor={field.key}>{field.label}</Label>
                  {field.type === "select" ? (
                    <select
                      id={field.key}
                      className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none focus:border-brand-400/60 focus:ring-2 focus:ring-brand-400/20"
                      {...form.register(`account.${field.key}`)}
                    >
                      <option value="">Select</option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id={field.key}
                      placeholder={field.placeholder}
                      inputMode={field.inputMode}
                      {...form.register(`account.${field.key}`)}
                    />
                  )}
                  <div className="text-[11px] text-slate-500">{field.validationHint}</div>
                  {form.formState.errors.account?.[field.key] ? (
                    <div className="text-[11px] text-rose-300">
                      {form.formState.errors.account[field.key]?.message}
                    </div>
                  ) : null}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="text-sm font-semibold text-white">Payment method</div>
              <p className="mt-1 text-[13px] text-slate-400">
                The quote updates live as you switch between providers and wallet use.
              </p>
            </div>
            <div className="grid gap-3">
              {paymentMethods.map((method) => {
                const active = paymentProvider === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => form.setValue("paymentProvider", method.id)}
                    className={cn(
                      "rounded-[22px] border p-4 text-left transition",
                      active
                        ? "border-brand-400/30 bg-brand-500/10 shadow-glow"
                        : "border-white/10 bg-white/5"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-[14px] font-semibold text-white">
                          {method.name}
                        </div>
                        <div className="mt-1 text-[12px] text-slate-400">
                          {method.description}
                        </div>
                      </div>
                      <div
                        className={cn(
                          "h-5 w-5 rounded-full border",
                          active ? "border-brand-200 bg-brand-400" : "border-white/20"
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="useWallet"
                  checked={Boolean(useWallet)}
                  onChange={(event) => form.setValue("useWallet", event.target.checked)}
                  className="mt-0.5"
                />
                <div className="space-y-1">
                  <Label htmlFor="useWallet" className="mb-0">
                    Use wallet balance
                  </Label>
                  <div className="text-[12px] text-slate-400">
                    Available now: {formatCurrency(walletBalance)}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="text-sm font-semibold text-white">Extra details</div>
              <p className="mt-1 text-[13px] text-slate-400">
                Optional contact details help support move faster if a supplier needs a review.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...form.register("email")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+998 __ ___ __ __"
                  {...form.register("phone")}
                />
              </div>
            </div>
            <div className="space-y-3">
              <Label htmlFor="promoCode">Promo code</Label>
              <div className="flex gap-2">
                <Input
                  id="promoCode"
                  value={promoInput}
                  onChange={(event) => setPromoInput(event.target.value)}
                  placeholder="Enter promo code"
                />
                <button
                  type="button"
                  onClick={() => setAppliedPromo(promoInput.trim().toUpperCase())}
                  className={cn(buttonVariants({ variant: "secondary", size: "md" }), "shrink-0")}
                >
                  Apply
                </button>
              </div>
              <AnimatePresence>
                {appliedPromo ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-[12px] text-emerald-200"
                  >
                    {appliedPromo} applied to this order.
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <label className="flex items-start gap-3 rounded-[22px] border border-white/10 bg-white/5 p-4">
              <Checkbox
                checked={form.watch("agreeToTerms")}
                onChange={(event) =>
                  form.setValue("agreeToTerms", event.target.checked)
                }
                className="mt-0.5"
              />
              <span className="text-[12px] leading-5 text-slate-300">
                I confirm the account details are correct and accept the terms for
                digital goods purchases.
              </span>
            </label>
            {submitError ? (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-[12px] text-rose-200">
                {submitError}
              </div>
            ) : null}
          </CardContent>
        </Card>
      </form>

      <div className="space-y-5">
        <Card className="laptop:sticky laptop:top-28">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[12px] text-slate-400">Game</div>
                <div className="text-[15px] font-semibold text-white">{game.name}</div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-slate-200">
                {selectedProduct?.deliveryEstimate}
              </div>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="text-[12px] text-slate-400">Selected product</div>
              <div className="mt-1 text-[15px] font-semibold text-white">
                {selectedProduct?.name}
              </div>
              <div className="mt-1 text-[12px] text-slate-400">
                {selectedProduct?.subtitle}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[13px] text-slate-300">
                <span>Subtotal</span>
                <span>{quote ? formatCurrency(quote.subtotal) : "-"}</span>
              </div>
              <div className="flex items-center justify-between text-[13px] text-slate-300">
                <span>Payment fee</span>
                <span>{quote ? formatCurrency(quote.feeAmount) : "-"}</span>
              </div>
              <div className="flex items-center justify-between text-[13px] text-slate-300">
                <span>Discount</span>
                <span className="text-emerald-300">
                  {quote ? `-${formatCurrency(quote.discountAmount)}` : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between text-[13px] text-slate-300">
                <span>Wallet</span>
                <span className="text-brand-200">
                  {quote ? `-${formatCurrency(quote.walletAmount)}` : "-"}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-[15px] font-semibold text-white">
                <span>Total</span>
                <span>{quote ? formatCurrency(quote.total) : "-"}</span>
              </div>
            </div>
            <div className="rounded-[24px] border border-emerald-400/20 bg-emerald-500/10 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
                <div className="space-y-1">
                  <div className="text-[13px] font-semibold text-emerald-100">
                    Verified checkout
                  </div>
                  <div className="text-[12px] leading-5 text-emerald-200/80">
                    The platform verifies payment server-side and tracks supplier
                    delivery separately.
                  </div>
                </div>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className={cn(buttonVariants({ size: "xl" }), "hidden w-full laptop:inline-flex")}
            >
              {isSubmitting ? "Processing..." : "Pay and continue"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </CardContent>
        </Card>
      </div>

      <div
        className={cn(
          "safe-px safe-pb fixed inset-x-0 bottom-0 z-20 transition duration-200 laptop:hidden",
          keyboardOpen && "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <div className="mobile-shell">
          <div className="mobile-sticky-bar">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[12px] text-slate-400">
                <Wallet className="h-3.5 w-3.5" />
                Total
              </div>
              <div className="text-[16px] font-semibold text-white">
                {quote ? formatCurrency(quote.total) : "-"}
              </div>
              <Link
                href="/support"
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-200"
              >
                <Headset className="h-3 w-3" />
                Need help?
              </Link>
            </div>
            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className={cn(buttonVariants({ size: "lg" }), "shrink-0")}
            >
              {isSubmitting ? "Processing..." : "Pay now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
