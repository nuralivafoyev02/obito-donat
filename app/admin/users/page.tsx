import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";
import { formatCurrency } from "@/lib/formatters/currency";

export default async function AdminUsersPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {snapshot.users.map((user) => (
        <Card key={user.id}>
          <CardContent className="space-y-3 p-5">
            <div className="text-[15px] font-semibold text-white">{user.name}</div>
            <div className="text-[12px] text-slate-400">{user.email}</div>
            <div className="text-[12px] text-slate-300">
              Wallet: {formatCurrency(user.walletBalance)}
            </div>
            <div className="text-[12px] text-slate-300">
              Saved accounts: {user.savedAccounts}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
