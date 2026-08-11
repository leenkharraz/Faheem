import { Student, TopicKey } from "./types";
import { computeOverallScore } from "./analytics";

/**
 * Hand-designed demo dataset (not random) so the analysis is reproducible and
 * demonstrates clear, judge-legible patterns:
 *  - Fractions is the major shared class weakness (~50-58%)
 *  - Algebra is a secondary weakness (~62-70%)
 *  - Statistics is the strongest topic (~80-85%)
 *  - ~6 strong students, ~10 students needing significant support, rest average
 */
type RawRow = [id: string, name: string, algebra: number, geometry: number, fractions: number, equations: number, statistics: number];

const RAW: RawRow[] = [
  ["S001", "سارة العتيبي", 48, 60, 35, 50, 65],
  ["S002", "أحمد الغامدي", 70, 79, 60, 71, 85],
  ["S003", "نورة القحطاني", 82, 92, 75, 88, 95],
  ["S004", "محمد الحربي", 75, 82, 55, 74, 88],
  ["S005", "ريم الزهراني", 55, 65, 42, 58, 70],
  ["S006", "خالد الشهري", 68, 77, 58, 69, 83],
  ["S007", "ليان الدوسري", 74, 81, 62, 73, 87],
  ["S008", "عمر المطيري", 88, 85, 68, 90, 93],
  ["S009", "جود العنزي", 65, 74, 50, 66, 80],
  ["S010", "فيصل السبيعي", 44, 58, 30, 47, 62],
  ["S011", "لمى الشمري", 78, 84, 65, 76, 89],
  ["S012", "يوسف البقمي", 69, 78, 57, 70, 84],
  ["S013", "دانة العمري", 71, 80, 59, 72, 86],
  ["S014", "عبدالله الجهني", 79, 94, 80, 84, 90],
  ["S015", "غلا الحارثي", 52, 63, 45, 55, 72],
  ["S016", "سلطان المالكي", 73, 79, 61, 71, 85],
  ["S017", "رهف السلمي", 66, 76, 53, 68, 82],
  ["S018", "تركي العسيري", 60, 81, 60, 65, 87],
  ["S019", "جنى الرشيدي", 46, 59, 33, 49, 66],
  ["S020", "ماجد الخالدي", 90, 88, 84, 92, 97],
  ["S021", "شهد العتيبي", 72, 80, 56, 73, 86],
  ["S022", "بندر الغامدي", 77, 83, 63, 75, 88],
  ["S023", "لينا القحطاني", 58, 68, 48, 60, 74],
  ["S024", "نايف الحربي", 63, 73, 48, 64, 79],
  ["S025", "هيا الزهراني", 76, 82, 64, 74, 87],
  ["S026", "سعود الشهري", 85, 91, 72, 83, 89],
  ["S027", "وعد الدوسري", 70, 78, 57, 70, 84],
  ["S028", "عبدالرحمن المطيري", 41, 55, 28, 44, 60],
  ["S029", "أروى العنزي", 68, 75, 54, 69, 83],
  ["S030", "فهد السبيعي", 74, 80, 60, 72, 86],
  ["S031", "مها الشمري", 53, 64, 40, 56, 71],
  ["S032", "حمد البقمي", 81, 87, 79, 85, 94],
  ["S033", "رغد العمري", 62, 72, 46, 63, 78],
  ["S034", "راشد الجهني", 79, 85, 66, 77, 90],
  ["S035", "تالا الحارثي", 49, 61, 37, 52, 68],
  ["S036", "طلال المالكي", 67, 77, 52, 67, 81],
  ["S037", "لجين السلمي", 56, 66, 44, 59, 73],
  ["S038", "وليد العسيري", 71, 79, 58, 71, 85],
];

export const DEMO_STUDENTS: Student[] = RAW.map(([studentId, studentName, algebra, geometry, fractions, equations, statistics]) => {
  const topics: Record<TopicKey, number> = { algebra, geometry, fractions, equations, statistics };
  return {
    studentId,
    studentName,
    algebra,
    geometry,
    fractions,
    equations,
    statistics,
    overallScore: computeOverallScore(topics),
  };
});
