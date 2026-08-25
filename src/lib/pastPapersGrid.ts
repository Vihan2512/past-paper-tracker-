import type { PaperConfig, Subject } from "./types";

export const GRID_SESSIONS = ["May/June", "Oct/Nov", "Feb/March"] as const;
export type GridSession = (typeof GRID_SESSIONS)[number];

export interface GridColumn {
  paper: PaperConfig;
  paperNumber: number; // parsed from the paper's label, e.g. "Paper 2" -> 2
  variant: number; // 1, 2, 3
  variantCode: string; // "21" (paper 2, variant 1) - matches LoggedPaper.variant convention
  shortLabel: string; // "P2V1"
}

// Extracts the paper/component number from a label like "Paper 2 - Multiple Choice (Extended)"
// or "Component 3 - Coursework Portfolio". Falls back to the paper's position in the list.
export function paperNumberFromLabel(label: string, fallback: number): number {
  const match = label.match(/(?:paper|component)\s+(\d+)/i);
  return match ? Number(match[1]) : fallback;
}

// Feb/March is only offered in a subset of administrative zones, and typically only for
// variant 2 - the other variants aren't sat in that session.
export function sessionHasVariant(session: GridSession, variant: number) {
  return session === "Feb/March" ? variant === 2 : true;
}

// Which papers to show as grid columns: the ones the student actually selected for this
// subject (Manage Subjects / onboarding). Falls back to every defined paper if none are
// selected yet, so the grid isn't empty before that's configured.
export function gridPapersFor(subject: Subject): PaperConfig[] {
  const selected = subject.papers.filter((p) => p.selected);
  return selected.length > 0 ? selected : subject.papers;
}

export function buildGridColumns(subject: Subject): GridColumn[] {
  const papers = gridPapersFor(subject);
  return papers.flatMap((paper, i) => {
    const paperNumber = paperNumberFromLabel(paper.label, i + 1);
    return [1, 2, 3].map((variant) => ({
      paper,
      paperNumber,
      variant,
      variantCode: `${paperNumber}${variant}`,
      shortLabel: `P${paperNumber}V${variant}`,
    }));
  });
}

export function buildGridYears(count = 11): number[] {
  const current = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => current - i);
}

export function gridTotalCells(columns: GridColumn[], years: number[]): number {
  let total = 0;
  for (const session of GRID_SESSIONS) {
    for (const col of columns) {
      if (sessionHasVariant(session, col.variant)) total += years.length;
    }
  }
  return total;
}
