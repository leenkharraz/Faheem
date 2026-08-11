import { Users } from "lucide-react";
import { SeverityBadge } from "./SeverityBadge";
import type { WeakTopic } from "@/lib/types";

export function WeakTopicsList({ weakTopics }: { weakTopics: WeakTopic[] }) {
  const sorted = [...weakTopics].sort((a, b) => a.averageScore - b.averageScore);

  return (
    <div className="space-y-4">
      {sorted.map((t) => (
        <div key={t.topic} className="rounded-2xl border border-hairline bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h4 className="text-base font-extrabold text-ink-primary">{t.topic}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{t.insight}</p>
            </div>
            <SeverityBadge level={t.severity} className="shrink-0" />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div>
              <span className="tabular-nums text-lg font-extrabold text-ink-primary">{t.averageScore}%</span>
              <span className="mr-1.5 text-ink-muted">متوسط الأداء</span>
            </div>
            <div className="flex items-center gap-1.5 text-ink-secondary">
              <Users size={15} aria-hidden />
              <span className="tabular-nums font-bold">{t.affectedStudents}</span>
              طالباً متأثراً
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
