import { Check, Minus } from "lucide-react";
import type { ActivityDay } from "@/lib/domain/types";

export function ActivityStrip({ days }: { days: ActivityDay[] }) {
  return (
    <section aria-labelledby="week-heading" className="mt-12 border-t pt-5">
      <h2 id="week-heading" className="sr-only">Last seven days</h2>
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const label = new Intl.DateTimeFormat("en", { weekday: "narrow" }).format(new Date(`${day.date}T12:00:00`));
          const complete = day.planned > 0 && day.completed >= day.planned;
          return <div key={day.date} className="flex flex-col items-center gap-2 text-xs text-muted-foreground"><span>{label}</span><span className="flex size-7 items-center justify-center rounded-full border" aria-label={`${day.completed} of ${day.planned} tasks complete`}>{complete ? <Check aria-hidden="true" /> : <Minus aria-hidden="true" />}</span></div>;
        })}
      </div>
    </section>
  );
}
