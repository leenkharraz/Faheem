import { AlertTriangle, AlertCircle, CheckCircle2 } from "lucide-react";
import type { Severity } from "@/lib/types";

const CONFIG: Record<Severity, { label: string; bg: string; text: string; Icon: typeof AlertTriangle }> = {
  high: { label: "أولوية عالية", bg: "bg-critical-bg", text: "text-critical-text", Icon: AlertTriangle },
  medium: { label: "أولوية متوسطة", bg: "bg-warning-bg", text: "text-warning-text", Icon: AlertCircle },
  low: { label: "أولوية منخفضة", bg: "bg-good-bg", text: "text-good-text", Icon: CheckCircle2 },
};

export function SeverityBadge({ level, className = "" }: { level: Severity; className?: string }) {
  const { label, bg, text, Icon } = CONFIG[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${bg} ${text} ${className}`}
    >
      <Icon size={13} strokeWidth={2.5} aria-hidden />
      {label}
    </span>
  );
}

const RISK_LABELS: Record<Severity, string> = { high: "مرتفع", medium: "متوسط", low: "منخفض" };

export function RiskBadge({ level, className = "" }: { level: Severity; className?: string }) {
  const { bg, text, Icon } = CONFIG[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${bg} ${text} ${className}`}
    >
      <Icon size={13} strokeWidth={2.5} aria-hidden />
      {RISK_LABELS[level]}
    </span>
  );
}
