"use client";

import { Suspense, useCallback, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FileUp, Sparkles, Users, BookOpenCheck, Percent, AlertTriangle, RotateCcw, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/Logo";
import { PrivacyNote } from "@/components/PrivacyNote";
import { AnalysisLoading } from "@/components/AnalysisLoading";
import { DEMO_STUDENTS } from "@/lib/demo-data";
import { parseStudentsCsv } from "@/lib/csv";
import { computeDatasetSummary } from "@/lib/analytics";
import { saveDatasetResult } from "@/lib/session-store";
import { TOPIC_LABELS_AR, type AnalyzeApiResponse, type Student } from "@/lib/types";

function AnalyzePageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startWithDemo = searchParams.get("demo") === "1";

  const [students, setStudents] = useState<Student[] | null>(startWithDemo ? DEMO_STUDENTS : null);
  const [source, setSource] = useState<"demo" | "csv" | null>(startWithDemo ? "demo" : null);
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);

  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  const loadDemo = useCallback(() => {
    setStudents(DEMO_STUDENTS);
    setSource("demo");
    setCsvErrors([]);
    setFileName(null);
    setAnalyzeError(null);
  }, []);

  function handleFile(file: File) {
    setFileName(file.name);
    setAnalyzeError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? "");
      const { students: parsed, errors } = parseStudentsCsv(text);
      setCsvErrors(errors);
      if (parsed.length > 0) {
        setStudents(parsed);
        setSource("csv");
      } else {
        setStudents(null);
        setSource(null);
      }
    };
    reader.onerror = () => {
      setCsvErrors(["تعذر قراءة الملف. تأكد من أنه ملف CSV صالح وحاول مرة أخرى."]);
      setStudents(null);
      setSource(null);
    };
    reader.readAsText(file, "utf-8");
  }

  async function handleAnalyze() {
    if (!students) return;
    setAnalyzing(true);
    setAnalyzeError(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ students }),
      });
      const data = (await res.json()) as AnalyzeApiResponse & { error?: string };
      if (!res.ok || !data.analysis) {
        throw new Error(data.error || "تعذر إكمال التحليل باستخدام Gemini.");
      }
      saveDatasetResult(students, data.analysis, data.modelUsed);
      router.push("/dashboard");
    } catch (err) {
      setAnalyzeError(err instanceof Error ? err.message : "تعذر إكمال التحليل باستخدام Gemini.");
      setAnalyzing(false);
    }
  }

  const summary = students ? computeDatasetSummary(students) : null;

  return (
    <div className="flex-1">
      <header className="border-b border-hairline bg-card/60">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Logo />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        {analyzing ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <AnalysisLoading />
          </div>
        ) : (
          <>
            <div className="mb-8 text-center sm:text-right">
              <h1 className="text-3xl font-extrabold tracking-tight text-ink-primary">حلل نتائج طلابك</h1>
              <p className="mt-2 text-ink-secondary">اختر مصدر البيانات لبدء تحليل أداء فصلك باستخدام Gemini.</p>
            </div>

            {analyzeError && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-critical bg-critical-bg p-4 text-critical-text">
                <AlertTriangle size={18} className="mt-0.5 shrink-0" aria-hidden />
                <div className="flex-1">
                  <p className="font-bold">تعذر إكمال التحليل باستخدام Gemini</p>
                  <p className="mt-1 text-sm">{analyzeError}</p>
                </div>
                <button
                  onClick={handleAnalyze}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-critical px-3.5 py-1.5 text-sm font-bold text-white transition hover:opacity-90"
                >
                  <RotateCcw size={14} aria-hidden />
                  إعادة المحاولة
                </button>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`group flex flex-col items-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
                  source === "csv"
                    ? "border-indigo-500 bg-indigo-50/50"
                    : "border-border-strong bg-card hover:border-indigo-400 hover:bg-indigo-50/30"
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-ink-secondary transition group-hover:bg-indigo-100 group-hover:text-indigo-600">
                  <FileUp size={24} aria-hidden />
                </span>
                <p className="mt-4 font-extrabold text-ink-primary">رفع ملف CSV</p>
                <p className="mt-1 text-sm text-ink-secondary">
                  student_id, student_name, algebra, geometry, fractions, equations, statistics
                </p>
                {fileName && <p className="mt-2 text-xs font-bold text-indigo-600">{fileName}</p>}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,text/csv"
                  className="hidden"
                  aria-label="رفع ملف CSV لنتائج الطلاب"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
              </button>

              <button
                type="button"
                onClick={loadDemo}
                className={`group flex flex-col items-center rounded-2xl border-2 p-8 text-center transition ${
                  source === "demo"
                    ? "border-indigo-500 bg-indigo-50/50"
                    : "border-hairline bg-card hover:border-indigo-400 hover:bg-indigo-50/30"
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <Sparkles size={24} aria-hidden />
                </span>
                <p className="mt-4 font-extrabold text-ink-primary">استخدام البيانات التجريبية</p>
                <p className="mt-1 text-sm text-ink-secondary">
                  38 طالباً ببيانات واقعية جاهزة — أسرع طريقة لتجربة فهيم فوراً.
                </p>
                {source === "demo" && (
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-good-text">
                    <CheckCircle2 size={14} aria-hidden />
                    تم تحميل البيانات
                  </span>
                )}
              </button>
            </div>

            {csvErrors.length > 0 && (
              <div className="mt-6 rounded-xl border border-critical bg-critical-bg p-4 text-critical-text">
                <p className="font-bold">تعذر قراءة الملف</p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                  {csvErrors.slice(0, 8).map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            )}

            {students && summary && (
              <div className="mt-10 rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-3 gap-4 sm:gap-6">
                  <Stat icon={Users} label="عدد الطلاب" value={summary.studentCount} />
                  <Stat icon={BookOpenCheck} label="عدد المهارات" value={summary.skillCount} />
                  <Stat icon={Percent} label="متوسط النتائج" value={`${summary.classAverage}%`} />
                </div>

                <div className="mt-7 overflow-x-auto rounded-xl border border-hairline">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead>
                      <tr className="bg-muted text-ink-secondary">
                        <th className="px-4 py-3 text-right font-bold">الطالب</th>
                        {Object.values(TOPIC_LABELS_AR).map((label) => (
                          <th key={label} className="px-3 py-3 text-center font-bold">
                            {label}
                          </th>
                        ))}
                        <th className="px-3 py-3 text-center font-bold">المعدل</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.slice(0, 5).map((s) => (
                        <tr key={s.studentId} className="border-t border-hairline">
                          <td className="px-4 py-2.5 font-bold text-ink-primary">{s.studentName}</td>
                          <td className="px-3 py-2.5 text-center tabular-nums text-ink-secondary">{s.algebra}</td>
                          <td className="px-3 py-2.5 text-center tabular-nums text-ink-secondary">{s.geometry}</td>
                          <td className="px-3 py-2.5 text-center tabular-nums text-ink-secondary">{s.fractions}</td>
                          <td className="px-3 py-2.5 text-center tabular-nums text-ink-secondary">{s.equations}</td>
                          <td className="px-3 py-2.5 text-center tabular-nums text-ink-secondary">{s.statistics}</td>
                          <td className="px-3 py-2.5 text-center tabular-nums font-bold text-ink-primary">
                            {s.overallScore}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {students.length > 5 && (
                  <p className="mt-2 text-xs text-ink-muted">
                    عرض 5 من أصل {students.length} طالباً — سيتم تضمين جميع الطلاب في التحليل.
                  </p>
                )}

                <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <PrivacyNote />
                  <button
                    onClick={handleAnalyze}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-navy-800 sm:w-auto"
                  >
                    <Sparkles size={18} aria-hidden />
                    تحليل باستخدام Gemini
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center rounded-xl bg-muted py-4 text-center sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:text-right">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-indigo-600 shadow-sm">
        <Icon size={18} aria-hidden />
      </span>
      <div className="mt-2 sm:mt-0">
        <p className="tabular-nums text-xl font-extrabold text-ink-primary">{value}</p>
        <p className="text-xs text-ink-muted">{label}</p>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense>
      <AnalyzePageInner />
    </Suspense>
  );
}
