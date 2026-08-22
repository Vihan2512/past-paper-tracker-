import type { LoggedPaper, Subject } from "./types";

export function percentage(p: LoggedPaper) {
  return p.totalMarks > 0 ? Math.round((p.mark / p.totalMarks) * 100) : 0;
}

export function paperLabel(subject: Subject | undefined, p: LoggedPaper) {
  return subject?.papers.find((pp) => pp.id === p.paperId)?.label ?? "Paper";
}

export function bestScore(papers: LoggedPaper[]) {
  if (papers.length === 0) return 0;
  return Math.max(...papers.map(percentage));
}

export function avgScore(papers: LoggedPaper[]) {
  if (papers.length === 0) return 0;
  return Math.round(papers.reduce((sum, p) => sum + percentage(p), 0) / papers.length);
}

export function sortByDate(papers: LoggedPaper[]) {
  return [...papers].sort((a, b) => a.dateCompleted.localeCompare(b.dateCompleted));
}

export const SESSIONS = ["Feb/March", "May/June", "Oct/Nov"] as const;
