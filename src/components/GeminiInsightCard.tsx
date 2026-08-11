import { Sparkles, ArrowLeft } from "lucide-react";

export function GeminiInsightCard({ insight, nextStep }: { insight: string; nextStep?: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-50 via-violet-50 to-indigo-50 p-6 shadow-sm">
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-indigo-400/10 blur-2xl"
        aria-hidden
      />
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-white">
          <Sparkles size={16} aria-hidden />
        </span>
        <h3 className="font-extrabold text-navy">تحليل Gemini</h3>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-primary">{insight}</p>
      {nextStep && (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-card/70 p-3.5">
          <ArrowLeft size={16} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden />
          <div>
            <p className="text-xs font-extrabold text-indigo-700">الخطوة المقترحة</p>
            <p className="mt-0.5 text-sm leading-relaxed text-ink-secondary">{nextStep}</p>
          </div>
        </div>
      )}
    </div>
  );
}
