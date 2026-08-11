"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TopicStat } from "@/lib/types";

function bandColor(score: number): string {
  if (score < 60) return "var(--status-critical)";
  if (score < 70) return "var(--status-serious)";
  if (score < 80) return "var(--status-warning)";
  return "var(--status-good)";
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: { payload: TopicStat }[] }) {
  if (!active || !payload?.length) return null;
  const stat = payload[0].payload;
  return (
    <div className="rounded-lg border border-hairline bg-card px-3 py-2 text-sm shadow-lg">
      <p className="font-bold text-ink-primary">{stat.topicLabel}</p>
      <p className="tabular-nums text-ink-secondary">متوسط الأداء: {stat.averageScore}%</p>
    </div>
  );
}

export function TopicChart({ topicStats }: { topicStats: TopicStat[] }) {
  return (
    <div>
      {/* Recharts lays out SVG in LTR coordinates; without this the browser mirrors it
          because it inherits the page's dir="rtl", overlapping labels onto the bars. */}
      <div dir="ltr" style={{ width: "100%", height: 44 * topicStats.length + 20 }}>
        <ResponsiveContainer>
          <BarChart data={topicStats} layout="vertical" margin={{ top: 4, right: 12, bottom: 4, left: 0 }} barSize={22}>
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: "var(--ink-muted)" }}
              axisLine={{ stroke: "var(--border-hairline)" }}
              tickLine={false}
              unit="%"
            />
            <YAxis
              type="category"
              dataKey="topicLabel"
              width={80}
              tick={{ fontSize: 13, fontWeight: 700, fill: "var(--ink-secondary)" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--surface-muted)" }} />
            <Bar dataKey="averageScore" radius={[6, 6, 6, 6]}>
              {topicStats.map((t) => (
                <Cell key={t.topic} fill={bandColor(t.averageScore)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-ink-muted">
        <LegendDot color="var(--status-good)" label="قوي (80+)" />
        <LegendDot color="var(--status-warning)" label="متوسط (70-79)" />
        <LegendDot color="var(--status-serious)" label="ضعيف (60-69)" />
        <LegendDot color="var(--status-critical)" label="حرج (أقل من 60)" />
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
