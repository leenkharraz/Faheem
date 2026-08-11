import { Users } from "lucide-react";
import type { ActionPlanItem } from "@/lib/types";

export function ActionPlan({ items }: { items: ActionPlanItem[] }) {
  const sorted = [...items].sort((a, b) => a.priority - b.priority);

  return (
    <div className="space-y-4">
      {sorted.map((item) => (
        <div key={item.priority} className="flex gap-4 rounded-2xl border border-hairline bg-card p-5 shadow-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-white">
            {item.priority}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-extrabold text-ink-primary">{item.title}</h4>
              <span className="flex items-center gap-1.5 text-sm font-bold text-ink-secondary">
                <Users size={14} aria-hidden />
                {item.studentsAffected} طالباً
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-primary">{item.action}</p>
            <p className="mt-2 text-xs text-ink-muted">
              <span className="font-bold text-ink-secondary">لماذا: </span>
              {item.reason}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
