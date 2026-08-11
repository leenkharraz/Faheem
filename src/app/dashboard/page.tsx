"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Users, Percent, AlertTriangle, TrendingDown, RefreshCcw } from "lucide-react";
import { Logo } from "@/components/Logo";
import { MetricCard } from "@/components/MetricCard";
import { GeminiInsightCard } from "@/components/GeminiInsightCard";
import { TopicChart } from "@/components/TopicChart";
import { WeakTopicsList } from "@/components/WeakTopicsList";
import { StudentGroups } from "@/components/StudentGroups";
import { StudentRiskTable } from "@/components/StudentRiskTable";
import { ActionPlan } from "@/components/ActionPlan";
import { StudentDetailDrawer } from "@/components/StudentDetailDrawer";
import { useDatasetResult } from "@/lib/session-store";
import { computeDatasetSummary } from "@/lib/analytics";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-extrabold tracking-tight text-ink-primary">{children}</h2>;
}

export default function DashboardPage() {
  const data = useDatasetResult();
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const summary = useMemo(() => (data ? computeDatasetSummary(data.students) : null), [data]);

  const weakestTopic = useMemo(() => {
    if (!summary) return null;
    return [...summary.topicStats].sort((a, b) => a.averageScore - b.averageScore)[0];
  }, [summary]);

  const supportCount = useMemo(
    () => data?.analysis.studentRisk.filter((r) => r.riskLevel === "high").length ?? 0,
    [data]
  );

  const topWeakTopic = useMemo(() => {
    if (!data) return null;
    return [...data.analysis.weakTopics].sort((a, b) => a.averageScore - b.averageScore)[0] ?? null;
  }, [data]);

  const topAction = useMemo(() => {
    if (!data) return null;
    return [...data.analysis.actionPlan].sort((a, b) => a.priority - b.priority)[0] ?? null;
  }, [data]);

  const selectedStudent = useMemo(
    () => data?.students.find((s) => s.studentId === selectedStudentId) ?? null,
    [data, selectedStudentId]
  );
  const selectedRisk = useMemo(
    () => data?.analysis.studentRisk.find((r) => r.studentId === selectedStudentId),
    [data, selectedStudentId]
  );
  const selectedGroup = useMemo(
    () => data?.analysis.studentGroups.find((g) => g.studentIds.includes(selectedStudentId ?? "")),
    [data, selectedStudentId]
  );

  if (data === null || !summary) {
    return (
      <div className="flex flex-1 flex-col">
        <header className="border-b border-hairline bg-card/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
            <Logo />
          </div>
        </header>
        <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center px-5 py-20 text-center">
          <h1 className="text-2xl font-extrabold text-ink-primary">لا توجد بيانات تحليل بعد</h1>
          <p className="mt-2 text-ink-secondary">ابدأ بتحليل نتائج طلابك أو جرّب البيانات التجريبية لعرض لوحة التحكم.</p>
          <Link
            href="/analyze"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-navy-800"
          >
            حلل نتائج طلابك
          </Link>
        </main>
      </div>
    );
  }

  const { students, analysis } = data;

  return (
    <div className="flex-1">
      <header className="sticky top-0 z-10 border-b border-hairline bg-page/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-4">
            <Logo />
            <div className="hidden sm:block">
              <p className="text-sm font-extrabold text-ink-primary">تحليل الفصل</p>
              <p className="text-xs text-ink-muted">
                {new Date().toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-4 py-2 text-sm font-bold text-ink-secondary transition hover:border-indigo-500 hover:text-indigo-600"
          >
            <RefreshCcw size={14} aria-hidden />
            تحليل جديد
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-5 py-10">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard icon={Users} label="طلاب الفصل" value={summary.studentCount} />
          <MetricCard icon={Percent} label="متوسط الفصل" value={`${summary.classAverage}%`} />
          <MetricCard icon={AlertTriangle} label="يحتاجون دعماً" value={supportCount} tone={supportCount > 0 ? "critical" : "good"} />
          <MetricCard icon={TrendingDown} label="أكبر فجوة تعليمية" value={weakestTopic?.topicLabel ?? "—"} />
        </section>

        <section>
          <SectionTitle>أداء الفصل حسب المهارة</SectionTitle>
          <div className="mt-4 rounded-2xl border border-hairline bg-card p-5 shadow-sm sm:p-6">
            <TopicChart topicStats={summary.topicStats} />
          </div>
        </section>

        {topWeakTopic && (
          <section>
            <GeminiInsightCard insight={topWeakTopic.insight} nextStep={topAction?.action} />
          </section>
        )}

        <section>
          <SectionTitle>نقاط الضعف المشتركة</SectionTitle>
          <div className="mt-4">
            <WeakTopicsList weakTopics={analysis.weakTopics} />
          </div>
        </section>

        <section>
          <SectionTitle>مجموعات الدعم المقترحة</SectionTitle>
          <div className="mt-4">
            <StudentGroups groups={analysis.studentGroups} />
          </div>
        </section>

        <section>
          <SectionTitle>احتياجات الطلاب</SectionTitle>
          <div className="mt-4">
            <StudentRiskTable risk={analysis.studentRisk} students={students} onSelect={setSelectedStudentId} />
          </div>
        </section>

        <section>
          <SectionTitle>خطة التدخل المقترحة</SectionTitle>
          <div className="mt-4">
            <ActionPlan items={analysis.actionPlan} />
          </div>
        </section>
      </main>

      {selectedStudent && (
        <StudentDetailDrawer
          student={selectedStudent}
          risk={selectedRisk}
          group={selectedGroup}
          onClose={() => setSelectedStudentId(null)}
        />
      )}
    </div>
  );
}
