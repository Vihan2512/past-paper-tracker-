import type { GradeLetter, GradeThresholds } from "./types";

export const GRADE_ORDER: GradeLetter[] = ["A*", "A", "B", "C", "D", "E", "F", "G"];

export const GRADE_COLORS: Record<GradeLetter, string> = {
  "A*": "#10b981",
  A: "#10b981",
  B: "#3355fb",
  C: "#f5a524",
  D: "#f97316",
  E: "#ef3d6a",
  F: "#ef3d6a",
  G: "#ef3d6a",
};

// Highest grade whose threshold the percentage clears, walking from A* down to G.
export function computeGrade(pct: number | null, thresholds: GradeThresholds): string {
  if (pct === null) return "–";
  for (const g of GRADE_ORDER) {
    const t = thresholds[g];
    if (t && t.trim() !== "" && pct >= Number(t)) return g;
  }
  return "U";
}
