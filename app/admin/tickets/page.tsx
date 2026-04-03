import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";
import { formatDateTime } from "@/lib/formatters/date";

export default async function AdminTicketsPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4">
      {snapshot.tickets.map((ticket) => (
        <Card key={ticket.id}>
          <CardContent className="flex items-center justify-between gap-4 p-5">
            <div>
              <div className="text-[14px] font-semibold text-white">{ticket.subject}</div>
              <div className="mt-1 text-[12px] text-slate-400">
                Updated {formatDateTime(ticket.updatedAt)}
              </div>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200">
              {ticket.status}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
