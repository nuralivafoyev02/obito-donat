import { Card, CardContent } from "@/components/ui/card";
import { getAdminSnapshot } from "@/lib/server/admin";

export default async function AdminSettingsPage() {
  const snapshot = await getAdminSnapshot();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {snapshot.settings.map((setting) => (
        <Card key={setting.name}>
          <CardContent className="space-y-2 p-5">
            <div className="text-[14px] font-semibold text-white">{setting.name}</div>
            <div className="text-[12px] text-slate-400">{setting.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
