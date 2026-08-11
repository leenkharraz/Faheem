"use client";

import { useSyncExternalStore } from "react";
import { AnalysisResult, Student } from "./types";

const STUDENTS_KEY = "faheem_students";
const ANALYSIS_KEY = "faheem_analysis";
const MODEL_KEY = "faheem_model";

export function saveDatasetResult(students: Student[], analysis: AnalysisResult, modelUsed: string) {
  sessionStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  sessionStorage.setItem(ANALYSIS_KEY, JSON.stringify(analysis));
  sessionStorage.setItem(MODEL_KEY, modelUsed);
}

export function loadDatasetResult(): { students: Student[]; analysis: AnalysisResult; modelUsed: string } | null {
  try {
    const studentsRaw = sessionStorage.getItem(STUDENTS_KEY);
    const analysisRaw = sessionStorage.getItem(ANALYSIS_KEY);
    const modelUsed = sessionStorage.getItem(MODEL_KEY) ?? "";
    if (!studentsRaw || !analysisRaw) return null;
    return {
      students: JSON.parse(studentsRaw) as Student[],
      analysis: JSON.parse(analysisRaw) as AnalysisResult,
      modelUsed,
    };
  } catch {
    return null;
  }
}

export function clearDatasetResult() {
  sessionStorage.removeItem(STUDENTS_KEY);
  sessionStorage.removeItem(ANALYSIS_KEY);
  sessionStorage.removeItem(MODEL_KEY);
}

type DatasetResult = { students: Student[]; analysis: AnalysisResult; modelUsed: string } | null;

let snapshotCache: DatasetResult | undefined;

function getSnapshot(): DatasetResult {
  if (snapshotCache === undefined) {
    snapshotCache = loadDatasetResult();
  }
  return snapshotCache;
}

function getServerSnapshot(): DatasetResult {
  return null;
}

function subscribe(): () => void {
  return () => {};
}

/** Reads the sessionStorage-backed dataset result without causing hydration mismatches. */
export function useDatasetResult(): DatasetResult {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
