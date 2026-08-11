export const TOPIC_KEYS = [
  "algebra",
  "geometry",
  "fractions",
  "equations",
  "statistics",
] as const;

export type TopicKey = (typeof TOPIC_KEYS)[number];

export const TOPIC_LABELS_AR: Record<TopicKey, string> = {
  algebra: "الجبر",
  geometry: "الهندسة",
  fractions: "الكسور",
  equations: "المعادلات",
  statistics: "الإحصاء",
};

export interface Student {
  studentId: string;
  studentName: string;
  algebra: number;
  geometry: number;
  fractions: number;
  equations: number;
  statistics: number;
  overallScore: number;
}

export interface TopicStat {
  topic: TopicKey;
  topicLabel: string;
  averageScore: number;
}

export interface DatasetSummary {
  studentCount: number;
  skillCount: number;
  classAverage: number;
  topicStats: TopicStat[];
}

export type Severity = "high" | "medium" | "low";
export type RiskLevel = "high" | "medium" | "low";

export interface ClassSummary {
  averageScore: number;
  performanceLevel: string;
  summary: string;
}

export interface WeakTopic {
  topic: string;
  averageScore: number;
  affectedStudents: number;
  severity: Severity;
  insight: string;
}

export interface StudentRisk {
  studentId: string;
  studentName: string;
  overallScore: number;
  riskLevel: RiskLevel;
  weakTopics: string[];
  reason: string;
}

export interface StudentGroup {
  groupName: string;
  studentIds: string[];
  studentNames: string[];
  sharedWeakness: string;
  priority: Severity;
  recommendedAction: string;
}

export interface Recommendation {
  title: string;
  target: string;
  priority: Severity;
  reason: string;
  action: string;
}

export interface ActionPlanItem {
  priority: number;
  title: string;
  studentsAffected: number;
  action: string;
  reason: string;
}

export interface AnalysisResult {
  classSummary: ClassSummary;
  weakTopics: WeakTopic[];
  studentRisk: StudentRisk[];
  studentGroups: StudentGroup[];
  recommendations: Recommendation[];
  actionPlan: ActionPlanItem[];
}

export interface AnalyzeApiResponse {
  analysis: AnalysisResult;
  modelUsed: string;
}
