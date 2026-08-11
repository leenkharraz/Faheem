import { Users2, Target, Lightbulb } from "lucide-react";
import { SeverityBadge } from "./SeverityBadge";
import type { StudentGroup } from "@/lib/types";

export function StudentGroups({ groups }: { groups: StudentGroup[] }) {
  const sorted = [...groups].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((g) => (
        <div key={g.groupName} className="flex flex-col rounded-2xl border border-hairline bg-card p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <h4 className="text-base font-extrabold text-ink-primary">{g.groupName}</h4>
            <SeverityBadge level={g.priority} className="shrink-0" />
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-sm font-bold text-ink-secondary">
            <Users2 size={15} aria-hidden />
            {g.studentNames.length} طلاب
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-sm text-ink-secondary">
            <Target size={15} className="shrink-0 text-indigo-600" aria-hidden />
            <span>
              نقطة الضعف المشتركة: <span className="font-bold text-ink-primary">{g.sharedWeakness}</span>
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {g.studentNames.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="rounded-full bg-muted px-2.5 py-1 text-xs font-bold text-ink-secondary"
              >
                {name}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-indigo-50/60 p-3.5">
            <Lightbulb size={16} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden />
            <p className="text-sm leading-relaxed text-ink-primary">{g.recommendedAction}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
