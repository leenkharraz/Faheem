"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { RiskBadge } from "./SeverityBadge";
import { TOPIC_KEYS, TOPIC_LABELS_AR, type RiskLevel, type Student, type StudentRisk } from "@/lib/types";

const FILTERS: { key: RiskLevel | "all"; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "high", label: "مرتفع" },
  { key: "medium", label: "متوسط" },
  { key: "low", label: "منخفض" },
];

function weakestTopicLabel(student: Student | undefined): string {
  if (!student) return "—";
  const weakest = TOPIC_KEYS.reduce((min, k) => (student[k] < student[min] ? k : min), TOPIC_KEYS[0]);
  return TOPIC_LABELS_AR[weakest];
}

export function StudentRiskTable({
  risk,
  students,
  onSelect,
}: {
  risk: StudentRisk[];
  students: Student[];
  onSelect: (studentId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<RiskLevel | "all">("all");

  const studentById = useMemo(() => new Map(students.map((s) => [s.studentId, s])), [students]);

  const filtered = useMemo(() => {
    return risk.filter((r) => {
      if (filter !== "all" && r.riskLevel !== filter) return false;
      if (query.trim() && !r.studentName.includes(query.trim())) return false;
      return true;
    });
  }, [risk, filter, query]);

  return (
    <div className="rounded-2xl border border-hairline bg-card shadow-sm">
      <div className="flex flex-col gap-3 border-b border-hairline p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن طالب..."
            aria-label="ابحث عن طالب بالاسم"
            className="w-full rounded-full border border-hairline bg-muted py-2 pe-9 ps-4 text-sm text-ink-primary outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                filter === f.key ? "bg-navy text-white" : "bg-muted text-ink-secondary hover:bg-border-strong/60"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="bg-muted text-ink-secondary">
              <th className="px-4 py-3 text-right font-bold">الطالب</th>
              <th className="px-3 py-3 text-center font-bold">المعدل</th>
              <th className="px-3 py-3 text-center font-bold">أضعف مهارة</th>
              <th className="px-3 py-3 text-center font-bold">مستوى الدعم</th>
              <th className="px-3 py-3 text-center font-bold">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.studentId} className="border-t border-hairline">
                <td className="px-4 py-3 font-bold text-ink-primary">{r.studentName}</td>
                <td className="px-3 py-3 text-center tabular-nums text-ink-secondary">{r.overallScore}%</td>
                <td className="px-3 py-3 text-center text-ink-secondary">{weakestTopicLabel(studentById.get(r.studentId))}</td>
                <td className="px-3 py-3 text-center">
                  <RiskBadge level={r.riskLevel} className="mx-auto" />
                </td>
                <td className="px-3 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => onSelect(r.studentId)}
                    className="rounded-full border border-hairline px-3 py-1.5 text-xs font-bold text-indigo-600 transition hover:border-indigo-500 hover:bg-indigo-50"
                  >
                    عرض التفاصيل
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-ink-muted">
                  لا توجد نتائج مطابقة للبحث.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
