import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminGamesPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {snapshot.games.map((game) => (
        <Card key={game.id}>
          <CardContent className="space-y-3 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[15px] font-semibold text-white">{game.name}</div>
                <div className="mt-1 text-[12px] text-slate-400">{game.category}</div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-200">
                {game.fields.length} fields
              </div>
            </div>
            <p>{game.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
