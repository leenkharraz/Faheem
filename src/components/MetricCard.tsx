import type { LucideIcon } from "lucide-react";

export function MetricCard({
  icon: Icon,
  label,
  value,
  tone = "default",
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  tone?: "default" | "critical" | "good";
}) {
  const iconTone =
    tone === "critical" ? "bg-critical-bg text-critical-text" : tone === "good" ? "bg-good-bg text-good-text" : "bg-indigo-50 text-indigo-600";

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-hairline bg-card p-5 shadow-sm">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconTone}`}>
        <Icon size={22} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="truncate tabular-nums text-2xl font-extrabold text-ink-primary">{value}</p>
        <p className="truncate text-sm text-ink-muted">{label}</p>
      </div>
    </div>
  );
}
