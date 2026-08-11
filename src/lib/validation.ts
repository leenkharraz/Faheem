import { z } from "zod";

const severityEnum = z.enum(["high", "medium", "low"]);

export const classSummarySchema = z.object({
  averageScore: z.number(),
  performanceLevel: z.string(),
  summary: z.string(),
});

export const weakTopicSchema = z.object({
  topic: z.string(),
  averageScore: z.number(),
  affectedStudents: z.number(),
  severity: severityEnum,
  insight: z.string(),
});

export const studentRiskSchema = z.object({
  studentId: z.string(),
  studentName: z.string(),
  overallScore: z.number(),
  riskLevel: severityEnum,
  weakTopics: z.array(z.string()),
  reason: z.string(),
});

export const studentGroupSchema = z.object({
  groupName: z.string(),
  studentIds: z.array(z.string()),
  studentNames: z.array(z.string()),
  sharedWeakness: z.string(),
  priority: severityEnum,
  recommendedAction: z.string(),
});

export const recommendationSchema = z.object({
  title: z.string(),
  target: z.string(),
  priority: severityEnum,
  reason: z.string(),
  action: z.string(),
});

export const actionPlanItemSchema = z.object({
  priority: z.number(),
  title: z.string(),
  studentsAffected: z.number(),
  action: z.string(),
  reason: z.string(),
});

export const analysisResultSchema = z.object({
  classSummary: classSummarySchema,
  weakTopics: z.array(weakTopicSchema).min(1),
  studentRisk: z.array(studentRiskSchema).min(1),
  studentGroups: z.array(studentGroupSchema).min(1),
  recommendations: z.array(recommendationSchema).min(1),
  actionPlan: z.array(actionPlanItemSchema).min(1),
});

export const analyzeRequestSchema = z.object({
  students: z
    .array(
      z.object({
        studentId: z.string().min(1).max(50),
        studentName: z.string().min(1).max(100),
        algebra: z.number().min(0).max(100),
        geometry: z.number().min(0).max(100),
        fractions: z.number().min(0).max(100),
        equations: z.number().min(0).max(100),
        statistics: z.number().min(0).max(100),
        overallScore: z.number().min(0).max(100),
      })
    )
    .min(1)
    .max(200),
});
