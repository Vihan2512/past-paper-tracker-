// Real question paper / mark scheme document lookup, generated from files the user
// supplied (see paperDocuments.generated.ts - regenerate with the same scan whenever more
// subjects/years are added under public/papers/<code>/<year>/). Currently covers Physics
// (0625), 2022-2026 (2026 stops at Summer since Winter 2026 hasn't happened yet).
import { PAPER_DOCUMENTS } from "./paperDocuments.generated";
import type { GridSession } from "./pastPapersGrid";

export interface PaperDocumentLinks {
  qp?: string;
  ms?: string;
}

export function getPaperDocuments(
  code: string,
  year: number,
  session: GridSession,
  variantCode: string
): PaperDocumentLinks | undefined {
  return PAPER_DOCUMENTS[code]?.[String(year)]?.[session]?.[variantCode];
}
