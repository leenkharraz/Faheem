import { DatasetSummary, Student, TOPIC_KEYS, TOPIC_LABELS_AR, TopicKey } from "./types";

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function computeOverallScore(topicScores: Record<TopicKey, number>): number {
  return Math.round(mean(TOPIC_KEYS.map((k) => topicScores[k])));
}

export function computeDatasetSummary(students: Student[]): DatasetSummary {
  const topicStats = TOPIC_KEYS.map((topic) => ({
    topic,
    topicLabel: TOPIC_LABELS_AR[topic],
    averageScore: Math.round(mean(students.map((s) => s[topic]))),
  }));

  const classAverage = Math.round(mean(students.map((s) => s.overallScore)));

  return {
    studentCount: students.length,
    skillCount: TOPIC_KEYS.length,
    classAverage,
    topicStats,
  };
}

export function scoreSeverity(score: number): "high" | "medium" | "low" {
  if (score < 60) return "high";
  if (score < 75) return "medium";
  return "low";
}

export function riskLevelLabel(level: "high" | "medium" | "low"): string {
  return level === "high" ? "مرتفع" : level === "medium" ? "متوسط" : "منخفض";
}

export function severityLabel(level: "high" | "medium" | "low"): string {
  return level === "high" ? "أولوية عالية" : level === "medium" ? "أولوية متوسطة" : "أولوية منخفضة";
}
