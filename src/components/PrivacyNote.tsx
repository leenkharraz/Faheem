import { ShieldCheck } from "lucide-react";

export function PrivacyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs text-ink-muted ${className}`}>
      <ShieldCheck size={14} className="shrink-0" aria-hidden />
      تُستخدم بيانات الطلاب فقط لإجراء التحليل الحالي، ولا يتم تخزينها على خوادمنا.
    </p>
  );
}
