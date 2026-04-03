import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";
import { formatCurrency } from "@/lib/formatters/currency";

export default async function AdminProductsPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-5">
      {snapshot.games.map((game) => (
        <Card key={game.id}>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div className="text-sm font-semibold text-white">{game.name}</div>
            <div className="grid gap-3 lg:grid-cols-3">
              {game.products.map((product) => (
                <div
                  key={product.id}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-4"
                >
                  <div className="text-[14px] font-semibold text-white">{product.name}</div>
                  <div className="mt-1 text-[12px] text-slate-400">{product.subtitle}</div>
                  <div className="mt-3 text-[13px] font-semibold text-white">
                    {formatCurrency(product.price)}
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    Routing: {product.supplierPriority.join(" -> ")}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
