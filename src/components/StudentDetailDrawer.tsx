"use client";

import { useEffect } from "react";
import { X, TrendingUp, TrendingDown, Lightbulb } from "lucide-react";
import { RiskBadge } from "./SeverityBadge";
import { TOPIC_KEYS, TOPIC_LABELS_AR, type Student, type StudentGroup, type StudentRisk } from "@/lib/types";

export function StudentDetailDrawer({
  student,
  risk,
  group,
  onClose,
}: {
  student: Student;
  risk?: StudentRisk;
  group?: StudentGroup;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const topics = TOPIC_KEYS.map((k) => ({ key: k, label: TOPIC_LABELS_AR[k], score: student[k] }));
  const strongest = topics.reduce((max, t) => (t.score > max.score ? t : max), topics[0]);
  const weakest = topics.reduce((min, t) => (t.score < min.score ? t : min), topics[0]);
  const weakTopics = topics.filter((t) => t.score < 60);

  const reasons: string[] = [];
  if (student.overallScore < 60) reasons.push(`المعدل العام منخفض: ${student.overallScore}%`);
  weakTopics.forEach((t) => reasons.push(`${t.label}: ${t.score}%`));
  if (weakTopics.length > 1) reasons.push("وجود أكثر من فجوة تعليمية رئيسية");
  if (risk?.reason) reasons.push(risk.reason);

  const intervention = group?.recommendedAction ?? "راجع أداء الطالب في المهارات الأضعف وخصص وقتاً إضافياً للتدريب الموجه.";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`تفاصيل الطالب ${student.studentName}`}>
      <button
        type="button"
        aria-label="إغلاق"
        onClick={onClose}
        className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm"
      />
      <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-hairline bg-card p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق التفاصيل"
          className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-ink-secondary transition hover:bg-border-strong/60"
        >
          <X size={16} aria-hidden />
        </button>

        <div className="flex items-start justify-between gap-3 pe-10">
          <div>
            <h3 className="text-xl font-extrabold text-ink-primary">{student.studentName}</h3>
            <p className="mt-1 tabular-nums text-sm text-ink-muted">المعدل العام: {student.overallScore}%</p>
          </div>
          {risk && <RiskBadge level={risk.riskLevel} />}
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-extrabold text-ink-primary">الأداء حسب المهارة</h4>
          <div className="mt-3 space-y-2.5">
            {topics.map((t) => (
              <div key={t.key} className="flex items-center gap-3">
                <span className="w-16 shrink-0 text-xs font-bold text-ink-secondary">{t.label}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${t.score}%`,
                      background: t.score < 60 ? "var(--status-critical)" : t.score < 75 ? "var(--status-warning)" : "var(--status-good)",
                    }}
                  />
                </div>
                <span className="w-9 shrink-0 text-left text-xs font-bold tabular-nums text-ink-secondary">{t.score}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-good-bg p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-good-text">
              <TrendingUp size={14} aria-hidden />
              أقوى مهارة
            </p>
            <p className="mt-1 font-bold text-ink-primary">
              {strongest.label} <span className="tabular-nums text-ink-muted">({strongest.score}%)</span>
            </p>
          </div>
          <div className="rounded-xl bg-critical-bg p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-critical-text">
              <TrendingDown size={14} aria-hidden />
              أضعف مهارة
            </p>
            <p className="mt-1 font-bold text-ink-primary">
              {weakest.label} <span className="tabular-nums text-ink-muted">({weakest.score}%)</span>
            </p>
          </div>
        </div>

        {risk && (
          <div className="mt-5 rounded-xl border border-hairline p-4">
            <p className="font-extrabold text-ink-primary">احتياج {risk.riskLevel === "high" ? "مرتفع" : risk.riskLevel === "medium" ? "متوسط" : "منخفض"} للدعم</p>
            <p className="mt-1 text-xs font-bold text-ink-muted">الأسباب:</p>
            <ul className="mt-1.5 list-inside list-disc space-y-1 text-sm leading-relaxed text-ink-secondary">
              {reasons.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 flex items-start gap-2 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 p-4">
          <Lightbulb size={16} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden />
          <div>
            <p className="text-xs font-extrabold text-indigo-700">التدخل المقترح</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-primary">{intervention}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
