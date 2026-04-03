import { Check, Clock3, OctagonAlert } from "lucide-react";

import type { OrderTimelineEvent } from "@/lib/data/types";
import { formatDateTime } from "@/lib/formatters/date";
import { cn } from "@/lib/utils/cn";

export function OrderTimeline({ events }: { events: OrderTimelineEvent[] }) {
  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const isDone = event.status === "done";
        const isCurrent = event.status === "current";
        const isIssue = event.status === "issue";

        return (
        <div key={event.id} className="flex items-start gap-3">
          <div className="flex w-6 flex-col items-center">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border",
                  isDone && "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
                  isCurrent && "border-brand-400/30 bg-brand-500/10 text-brand-100",
                  isIssue && "border-rose-400/30 bg-rose-500/10 text-rose-200",
                  event.status === "pending" &&
                    "border-white/10 bg-white/5 text-slate-400"
                )}
              >
                {isDone ? (
                  <Check className="h-3.5 w-3.5" />
                ) : isIssue ? (
                  <OctagonAlert className="h-3.5 w-3.5" />
                ) : (
                  <Clock3 className="h-3.5 w-3.5" />
                )}
              </div>
              {index < events.length - 1 ? (
                <div className="mt-2 h-full w-px bg-white/10" />
              ) : null}
            </div>
            <div className="min-w-0 flex-1 rounded-[22px] border border-white/10 bg-white/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[14px] font-semibold text-white">{event.title}</div>
                <div className="text-[11px] text-slate-500">
                  {formatDateTime(event.timestamp)}
                </div>
              </div>
              <p className="mt-2 text-[13px] text-slate-400">{event.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
