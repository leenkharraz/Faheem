import { NextResponse } from "next/server";
import { computeDatasetSummary } from "@/lib/analytics";
import { GeminiAnalysisError, GEMINI_MODEL, analyzeClassPerformance } from "@/lib/gemini";
import { analyzeRequestSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "الطلب غير صالح. تعذرت قراءة البيانات المرسلة." }, { status: 400 });
  }

  const parsed = analyzeRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "بيانات الطلاب غير صالحة. تأكد من وجود طالب واحد على الأقل وأن الدرجات بين 0 و100." },
      { status: 400 }
    );
  }

  const { students } = parsed.data;
  const summary = computeDatasetSummary(students);

  try {
    const analysis = await analyzeClassPerformance(students, summary);
    return NextResponse.json({ analysis, modelUsed: GEMINI_MODEL });
  } catch (err) {
    if (err instanceof GeminiAnalysisError) {
      return NextResponse.json({ error: err.message }, { status: 502 });
    }
    return NextResponse.json({ error: "تعذر إكمال التحليل باستخدام Gemini." }, { status: 500 });
  }
}
