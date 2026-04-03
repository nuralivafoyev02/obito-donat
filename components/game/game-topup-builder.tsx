"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Headset, ShieldCheck, Zap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { formatCurrency } from "@/lib/formatters/currency";
import type { Game } from "@/lib/data/types";
import { cn } from "@/lib/utils/cn";

export function GameTopupBuilder({ game }: { game: Game }) {
  const [selectedProductId, setSelectedProductId] = useState(game.products[0]?.id ?? "");
  const selectedProduct = useMemo(
    () => game.products.find((product) => product.id === selectedProductId) ?? game.products[0],
    [game.products, selectedProductId]
  );

  return (
    <>
      <div className="grid gap-5 laptop:grid-cols-[1.1fr,0.9fr]">
        <Card className="overflow-hidden">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-white">Choose a pack</div>
              <p className="text-[13px] text-slate-400">
                Popular denominations stay easy to scan on phone and expand cleanly
                on larger screens.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {game.products.map((product) => {
                const active = selectedProduct?.id === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedProductId(product.id)}
                    className={cn(
                      "rounded-[24px] border p-4 text-left transition",
                      active
                        ? "border-brand-400/30 bg-brand-500/10 shadow-glow"
                        : "border-white/10 bg-white/5 hover:bg-white/[0.07]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-[15px] font-semibold text-white">
                          {product.name}
                        </div>
                        <div className="text-[12px] text-slate-400">
                          {product.subtitle}
                        </div>
                      </div>
                      {product.badge ? <Chip active={active}>{product.badge}</Chip> : null}
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <div className="text-lg font-semibold text-white">
                          {formatCurrency(product.price)}
                        </div>
                        {product.originalPrice ? (
                          <div className="text-[12px] text-slate-500 line-through">
                            {formatCurrency(product.originalPrice)}
                          </div>
                        ) : null}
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
        <Card className="laptop:sticky laptop:top-28 laptop:self-start">
          <CardContent className="space-y-5 p-5 sm:p-6">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-white">Account fields</div>
              <p className="text-[13px] text-slate-400">
                The checkout form adapts automatically to the selected game.
              </p>
            </div>
            <div className="space-y-3">
              {game.fields.map((field) => (
                <div
                  key={field.key}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[13px] font-semibold text-white">{field.label}</div>
                    {field.required ? <Chip active>Required</Chip> : null}
                  </div>
                  <div className="mt-2 text-[12px] text-slate-400">{field.helpText}</div>
                  <div className="mt-3 rounded-2xl border border-dashed border-white/10 px-4 py-3 text-[12px] text-slate-500">
                    {field.placeholder}
                  </div>
                  <div className="mt-3 text-[11px] text-slate-500">{field.validationHint}</div>
                </div>
              ))}
            </div>
            {selectedProduct ? (
              <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[12px] text-slate-400">Selected pack</div>
                    <div className="text-[15px] font-semibold text-white">
                      {selectedProduct.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[12px] text-slate-400">Price</div>
                    <div className="text-[15px] font-semibold text-white">
                      {formatCurrency(selectedProduct.price)}
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid gap-2 text-[12px] text-slate-300">
                  <div className="flex items-center gap-2">
                    <Zap className="h-3.5 w-3.5 text-brand-200" />
                    Delivery estimate: {selectedProduct.deliveryEstimate}
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                    Payment and fulfillment tracked separately
                  </div>
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
      {selectedProduct ? (
        <div className="safe-px safe-pb fixed inset-x-0 bottom-0 z-20 laptop:hidden">
          <div className="mobile-shell">
            <div className="mobile-sticky-bar">
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12px] text-slate-400">
                  {selectedProduct.name}
                </div>
                <div className="text-[15px] font-semibold text-white">
                  {formatCurrency(selectedProduct.price)}
                </div>
                <Link
                  href="/support"
                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-200"
                >
                  <Headset className="h-3 w-3" />
                  Need help?
                </Link>
              </div>
              <Link
                href={`/checkout/${game.slug}?product=${selectedProduct.id}`}
                className={cn(buttonVariants({ size: "lg" }), "shrink-0")}
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
