"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

const STAGES = [
  "تم تحميل بيانات الطلاب",
  "تم التحقق من النتائج",
  "Gemini يحلل أنماط الأداء",
  "اكتشاف نقاط الضعف المشتركة",
  "تحديد احتياجات الطلاب",
  "إنشاء مجموعات الدعم",
  "إعداد التوصيات",
];

export function AnalysisLoading() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= STAGES.length - 1) return;
    const timeout = setTimeout(() => setActiveIndex((i) => i + 1), 1100);
    return () => clearTimeout(timeout);
  }, [activeIndex]);

  return (
    <div
      className="mx-auto max-w-md rounded-2xl border border-hairline bg-card p-7 shadow-sm"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-navy shadow-sm">
          <Loader2 size={26} className="animate-spin text-white" aria-hidden />
        </span>
        <h2 className="mt-4 text-lg font-extrabold text-ink-primary">فهيم يحلل بيانات فصلك</h2>
        <p className="mt-1 text-sm text-ink-secondary">قد يستغرق هذا بضع ثوانٍ...</p>
      </div>

      <ul className="mt-6 space-y-3">
        {STAGES.map((stage, i) => {
          const done = i < activeIndex;
          const active = i === activeIndex;
          return (
            <li key={stage} className="flex items-center gap-3 text-sm">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] transition-colors ${
                  done
                    ? "bg-good text-white"
                    : active
                    ? "bg-indigo-600 text-white"
                    : "bg-muted text-ink-muted"
                }`}
              >
                {done ? <Check size={12} strokeWidth={3} /> : active ? "●" : "○"}
              </span>
              <span
                className={
                  done
                    ? "text-ink-secondary line-through decoration-good/40"
                    : active
                    ? "font-bold text-ink-primary"
                    : "text-ink-muted"
                }
              >
                {stage}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
