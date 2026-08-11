import { GoogleGenAI, Type } from "@google/genai";
import { DatasetSummary, Student } from "./types";
import { analysisResultSchema } from "./validation";
import type { AnalysisResult } from "./types";

export const GEMINI_MODEL = "gemini-3.5-flash-lite";

const severitySchema = { type: Type.STRING, enum: ["high", "medium", "low"] };

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    classSummary: {
      type: Type.OBJECT,
      properties: {
        averageScore: { type: Type.NUMBER },
        performanceLevel: { type: Type.STRING },
        summary: { type: Type.STRING },
      },
      required: ["averageScore", "performanceLevel", "summary"],
    },
    weakTopics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          averageScore: { type: Type.NUMBER },
          affectedStudents: { type: Type.INTEGER },
          severity: severitySchema,
          insight: { type: Type.STRING },
        },
        required: ["topic", "averageScore", "affectedStudents", "severity", "insight"],
      },
    },
    studentRisk: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          studentId: { type: Type.STRING },
          studentName: { type: Type.STRING },
          overallScore: { type: Type.NUMBER },
          riskLevel: severitySchema,
          weakTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
          reason: { type: Type.STRING },
        },
        required: ["studentId", "studentName", "overallScore", "riskLevel", "weakTopics", "reason"],
      },
    },
    studentGroups: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          groupName: { type: Type.STRING },
          studentIds: { type: Type.ARRAY, items: { type: Type.STRING } },
          studentNames: { type: Type.ARRAY, items: { type: Type.STRING } },
          sharedWeakness: { type: Type.STRING },
          priority: severitySchema,
          recommendedAction: { type: Type.STRING },
        },
        required: ["groupName", "studentIds", "studentNames", "sharedWeakness", "priority", "recommendedAction"],
      },
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          target: { type: Type.STRING },
          priority: severitySchema,
          reason: { type: Type.STRING },
          action: { type: Type.STRING },
        },
        required: ["title", "target", "priority", "reason", "action"],
      },
    },
    actionPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          priority: { type: Type.INTEGER },
          title: { type: Type.STRING },
          studentsAffected: { type: Type.INTEGER },
          action: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ["priority", "title", "studentsAffected", "action", "reason"],
      },
    },
  },
  required: ["classSummary", "weakTopics", "studentRisk", "studentGroups", "recommendations", "actionPlan"],
};

const SYSTEM_INSTRUCTION = `أنت "فهيم"، محلل أداء تعليمي خبير يساعد معلمي المرحلة الأساسية على فهم نتائج تقييمات الفصل.

قواعد صارمة:
- حلّل فقط البيانات المرسلة إليك، ولا تخترع طلاباً أو درجات غير موجودة.
- استشهد بأنماط فعلية من البيانات (نسب، أعداد طلاب متأثرين) في تفسيراتك.
- صنّف الاحتياجات التعليمية للدعم، ولا تضع تشخيصات نفسية أو طبية، ولا تصف أي طالب بشكل سلبي أو مسيء.
- اجمع الطلاب أصحاب نفس نقطة الضعف في مجموعات دعم عملية وواضحة.
- قدّم توصيات وخطة عمل قابلة للتنفيذ فعلياً من قبل المعلم داخل الفصل.
- اكتب جميع النصوص باللغة العربية الفصحى الواضحة والمهنية، بإيجاز ودقة (بدون حشو).
- أعد فقط مخرجات JSON مطابقة تماماً للمخطط المحدد، دون أي نص إضافي خارج JSON.`;

function buildPrompt(students: Student[], summary: DatasetSummary): string {
  const topicLines = summary.topicStats
    .map((t) => `- ${t.topicLabel} (${t.topic}): متوسط ${t.averageScore}%`)
    .join("\n");

  const studentLines = students
    .map(
      (s) =>
        `${s.studentId}\t${s.studentName}\tالجبر:${s.algebra}\tالهندسة:${s.geometry}\tالكسور:${s.fractions}\tالمعادلات:${s.equations}\tالإحصاء:${s.statistics}\tالمعدل:${s.overallScore}`
    )
    .join("\n");

  return `بيانات تقييم الفصل:

عدد الطلاب: ${summary.studentCount}
متوسط الفصل العام: ${summary.classAverage}%

متوسط الأداء حسب المهارة:
${topicLines}

بيانات كل طالب (المعرف، الاسم، ثم درجات المهارات الخمس، ثم المعدل العام):
${studentLines}

المطلوب منك إجراء تحليل تعليمي شامل وإرجاعه بصيغة JSON مطابقة للمخطط المحدد فقط، يتضمن:
1. classSummary: ملخص عام لأداء الفصل ومستواه.
2. weakTopics: أهم نقاط الضعف المشتركة (رتبها حسب الأولوية)، مع عدد الطلاب المتأثرين الفعلي من البيانات.
3. studentRisk: صنّف كل طالب من قائمة الطلاب أعلاه (بدون استثناء أي طالب) إلى مستوى دعم مرتفع/متوسط/منخفض (استخدم studentId وstudentName كما وردا تماماً)، مع weakTopics تضم أضعف مهارة أو مهارتين له فعلياً، وسبب واضح مبني على الدرجات.
4. studentGroups: مجموعات دعم مقترحة لطلاب لديهم نفس نقطة الضعف تقريباً (استخدم الأسماء والمعرفات الفعلية).
5. recommendations: توصيات تعليمية عملية للمعلم.
6. actionPlan: خطة عمل مرتبة بالأولوية (1 هي الأعلى)، تربط كل بند بعدد الطلاب المتأثرين وسبب الأولوية.

لا تكرر نفس الطالب في أكثر من مجموعة دعم رئيسية إن أمكن، وركّز على الوضوح والقابلية للتنفيذ.`;
}

export class GeminiAnalysisError extends Error {}

export async function analyzeClassPerformance(
  students: Student[],
  summary: DatasetSummary
): Promise<AnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new GeminiAnalysisError("GEMINI_API_KEY غير مُعرّف في بيئة الخادم.");
  }

  const ai = new GoogleGenAI({ apiKey });

  let response;
  try {
    response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: buildPrompt(students, summary),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema,
        temperature: 0.4,
      },
    });
  } catch (err) {
    console.error("[gemini] generateContent failed:", err instanceof Error ? err.message : err);
    throw new GeminiAnalysisError("تعذر الاتصال بخدمة Gemini.");
  }

  const text = response.text;
  if (!text) {
    throw new GeminiAnalysisError("لم يُرجع Gemini أي محتوى قابل للتحليل.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new GeminiAnalysisError("تعذر قراءة استجابة Gemini كبيانات JSON صالحة.");
  }

  const result = analysisResultSchema.safeParse(parsed);
  if (!result.success) {
    console.error("[gemini] response failed schema validation:", result.error.message);
    throw new GeminiAnalysisError("استجابة Gemini لا تطابق البنية المتوقعة للتحليل.");
  }

  return result.data;
}
