import { Student, TOPIC_KEYS, TopicKey } from "./types";
import { computeOverallScore } from "./analytics";

const REQUIRED_COLUMNS = ["student_id", "student_name", ...TOPIC_KEYS];

export interface CsvParseResult {
  students: Student[];
  errors: string[];
}

function parseLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseStudentsCsv(text: string): CsvParseResult {
  const errors: string[] = [];
  const lines = text
    .split(/\r\n|\r|\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { students: [], errors: ["الملف فارغ. يرجى رفع ملف CSV يحتوي على بيانات الطلاب."] };
  }

  const header = parseLine(lines[0]).map((h) => h.toLowerCase().trim());
  const missing = REQUIRED_COLUMNS.filter((c) => !header.includes(c));
  if (missing.length > 0) {
    return {
      students: [],
      errors: [
        `الأعمدة التالية مفقودة في الملف: ${missing.join(", ")}. الأعمدة المطلوبة هي: ${REQUIRED_COLUMNS.join(", ")}.`,
      ],
    };
  }

  const colIndex: Record<string, number> = {};
  header.forEach((h, i) => (colIndex[h] = i));

  const students: Student[] = [];
  const seenIds = new Set<string>();

  for (let i = 1; i < lines.length; i++) {
    const rowNum = i + 1;
    const cells = parseLine(lines[i]);
    if (cells.every((c) => c === "")) continue;

    const studentId = cells[colIndex["student_id"]]?.trim();
    const studentName = cells[colIndex["student_name"]]?.trim();

    if (!studentId || !studentName) {
      errors.push(`السطر ${rowNum}: رقم الطالب أو الاسم مفقود.`);
      continue;
    }
    if (seenIds.has(studentId)) {
      errors.push(`السطر ${rowNum}: رقم الطالب "${studentId}" مكرر.`);
      continue;
    }

    const topicScores: Partial<Record<TopicKey, number>> = {};
    let rowValid = true;

    for (const topic of TOPIC_KEYS) {
      const raw = cells[colIndex[topic]]?.trim();
      const value = Number(raw);
      if (raw === undefined || raw === "" || Number.isNaN(value)) {
        errors.push(`السطر ${rowNum}: قيمة "${topic}" غير رقمية للطالب ${studentName}.`);
        rowValid = false;
        continue;
      }
      if (value < 0 || value > 100) {
        errors.push(`السطر ${rowNum}: قيمة "${topic}" يجب أن تكون بين 0 و100 للطالب ${studentName}.`);
        rowValid = false;
        continue;
      }
      topicScores[topic] = value;
    }

    if (!rowValid) continue;

    seenIds.add(studentId);
    const scores = topicScores as Record<TopicKey, number>;
    students.push({
      studentId,
      studentName,
      ...scores,
      overallScore: computeOverallScore(scores),
    });
  }

  if (students.length === 0 && errors.length === 0) {
    errors.push("لم يتم العثور على أي صفوف بيانات صالحة في الملف.");
  }

  return { students, errors };
}
