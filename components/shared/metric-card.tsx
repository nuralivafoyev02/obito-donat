import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <Card className="min-h-[104px]">
      <CardContent className="flex h-full flex-col justify-between p-5">
        <div className="text-[12px] font-medium text-slate-400">{label}</div>
        <div className="text-2xl font-semibold text-white">{value}</div>
      </CardContent>
    </Card>
  );
}
