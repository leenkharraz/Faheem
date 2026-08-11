import Link from "next/link";
import { ArrowLeft, Users, Brain, Target, ListChecks, Upload, Sparkles } from "lucide-react";
import { Logo } from "@/components/Logo";
import { DEMO_STUDENTS } from "@/lib/demo-data";
import { computeDatasetSummary } from "@/lib/analytics";

const STEPS = [
  { icon: Upload, title: "ارفع النتائج", desc: "ارفع ملف CSV لنتائج طلابك أو جرّب البيانات التجريبية فوراً." },
  { icon: Brain, title: "يحلل Gemini الأداء", desc: "يقرأ Gemini بيانات الفصل ويكتشف الأنماط الفعلية بين الطلاب." },
  { icon: Target, title: "اكتشف نقاط الضعف", desc: "تحديد الفجوات التعليمية المشتركة والفردية بدقة." },
  { icon: ListChecks, title: "احصل على خطة تدخل", desc: "توصيات وخطوات عملية جاهزة للتنفيذ داخل الفصل." },
];

export default function LandingPage() {
  const summary = computeDatasetSummary(DEMO_STUDENTS);
  const maxAvg = Math.max(...summary.topicStats.map((t) => t.averageScore));

  return (
    <div className="flex-1">
      <header className="sticky top-0 z-20 border-b border-hairline bg-page/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo />
          <Link
            href="/analyze"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-navy-800"
          >
            ابدأ تحليل النتائج
            <ArrowLeft size={16} aria-hidden />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(60% 50% at 80% 0%, rgba(79,70,229,0.10) 0%, rgba(79,70,229,0) 70%), radial-gradient(50% 40% at 10% 10%, rgba(124,108,240,0.10) 0%, rgba(124,108,240,0) 70%)",
          }}
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-3.5 py-1.5 text-xs font-bold text-indigo-600 shadow-sm">
              <Sparkles size={14} aria-hidden />
              مساعد المعلم الذكي — مدعوم بـ Gemini
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.25] tracking-tight text-ink-primary sm:text-5xl">
              حوّل نتائج طلابك إلى قرارات تعليمية أذكى
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-secondary">
              فهيم يحلل أداء طلابك باستخدام Gemini لاكتشاف نقاط الضعف والأنماط المشتركة واقتراح تدخلات تعليمية تساعدك
              على اتخاذ القرار بسرعة.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-navy-800"
              >
                ابدأ تحليل النتائج
                <ArrowLeft size={18} aria-hidden />
              </Link>
              <Link
                href="/analyze?demo=1"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-6 py-3.5 text-base font-bold text-ink-primary transition hover:border-indigo-500 hover:text-indigo-600"
              >
                جرّب البيانات التجريبية
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-ink-muted">
              <Users size={16} aria-hidden />
              مصمم لتحليل أداء 30+ طالباً في دفعة واحدة
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative">
            <div className="rounded-2xl border border-hairline bg-card p-5 shadow-xl shadow-navy-950/5 sm:p-6">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-navy" />
                  <div>
                    <p className="text-sm font-extrabold text-ink-primary">تحليل الفصل</p>
                    <p className="text-xs text-ink-muted">الصف الخامس — الفصل الأول</p>
                  </div>
                </div>
                <span className="rounded-full bg-good-bg px-2.5 py-1 text-[11px] font-bold text-good-text">
                  مكتمل
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "طلاب الفصل", value: summary.studentCount },
                  { label: "متوسط الفصل", value: `${summary.classAverage}%` },
                  { label: "يحتاجون دعماً", value: 11 },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl bg-muted p-3 text-center">
                    <p className="tabular-nums text-lg font-extrabold text-ink-primary">{m.value}</p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5">
                {summary.topicStats.map((t) => {
                  const isWeak = t.averageScore < 60;
                  return (
                    <div key={t.topic} className="flex items-center gap-3">
                      <span className="w-16 shrink-0 text-xs font-bold text-ink-secondary">{t.topicLabel}</span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(t.averageScore / maxAvg) * 100}%`,
                            background: isWeak ? "var(--status-critical)" : "var(--status-good)",
                          }}
                        />
                      </div>
                      <span className="w-9 shrink-0 text-left text-xs font-bold tabular-nums text-ink-secondary">
                        {t.averageScore}%
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-indigo-500/15 bg-gradient-to-br from-indigo-50 to-violet-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-700">
                  <Sparkles size={13} aria-hidden />
                  تحليل Gemini
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  الكسور هي أكبر فجوة تعليمية مشتركة في هذا التقييم، وتؤثر على عدد كبير من الطلاب.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value chain */}
      <section className="border-y border-hairline bg-card/60">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4 text-center text-sm font-bold text-ink-secondary sm:text-base">
            <span className="rounded-full bg-muted px-4 py-2">30+ طالباً</span>
            <ArrowLeft size={16} className="text-ink-muted" aria-hidden />
            <span className="rounded-full bg-muted px-4 py-2">تحليل Gemini</span>
            <ArrowLeft size={16} className="text-ink-muted" aria-hidden />
            <span className="rounded-full bg-muted px-4 py-2">فجوات تعليمية</span>
            <ArrowLeft size={16} className="text-ink-muted" aria-hidden />
            <span className="rounded-full bg-muted px-4 py-2">مجموعات دعم</span>
            <ArrowLeft size={16} className="text-ink-muted" aria-hidden />
            <span className="rounded-full bg-navy px-4 py-2 text-white">خطة تدخل</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-primary">كيف يعمل فهيم؟</h2>
          <p className="mt-3 text-ink-secondary">من نتائج التقييم إلى خطة عمل واضحة في أقل من دقيقتين.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-hairline bg-card p-6 shadow-sm transition hover:shadow-md"
            >
              <span className="absolute -top-3 right-6 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-extrabold text-white">
                {i + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <step.icon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-extrabold text-ink-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-navy-800"
          >
            ابدأ تحليل النتائج
            <ArrowLeft size={18} aria-hidden />
          </Link>
        </div>
      </section>

      <footer className="border-t border-hairline">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-8 text-center text-sm text-ink-muted sm:flex-row sm:justify-between sm:text-right">
          <Logo size="sm" />
          <p>فهيم | Faheem — مساعد المعلم الذكي لتحليل أداء الطلاب</p>
        </div>
      </footer>
    </div>
  );
}
