// Links to past-paper PDFs hosted on bestexamhelp.com, generated from Cambridge's own
// official past-paper filename convention rather than files we host ourselves. This
// replaces an earlier approach of downloading PDFs into public/papers and re-serving them -
// that made the deployed site (and its repo) tens of megabytes larger for no real benefit,
// since bestexamhelp.com already hosts these.
//
// Cambridge's official filename convention is:
//   <code>_<session><yy>_<qp|ms>_<variant>.pdf
// e.g. 0580_s25_qp_22.pdf = Mathematics (0580), May/June 2025, Question Paper, Paper 2 Variant 2.
// Session letters: s = May/June, w = Oct/Nov, m = Feb/March.
//
// bestexamhelp.com serves these at:
//   https://bestexamhelp.com/exam/cambridge-igcse/<subject-slug>-<code>/<year>/<filename>.pdf
//
// The Mathematics (0580) slug is confirmed - the user checked both the question paper and
// mark scheme URLs directly against the live site and they matched this exactly.
// bestexamhelp.com itself is blocked from this sandbox's network (like most external sites
// in this environment), so nothing else here could be independently checked: every other
// subject's slug below is a best-effort guess (lowercased, hyphenated subject name) and may
// 404 for some subjects/years/variants. If a link is wrong for a subject you use, open
// bestexamhelp.com yourself, find the correct slug, and tell me - it's a one-line fix.
import type { GridSession } from "./pastPapersGrid";

const SESSION_LETTER: Record<GridSession, string> = {
  "Feb/March": "m",
  "May/June": "s",
  "Oct/Nov": "w",
};

// Syllabus code -> bestexamhelp.com subject slug (without the trailing "-<code>", which is
// appended automatically). Only "0580" (Mathematics) is confirmed against the live site;
// the rest are inferred from the same naming convention.
const SUBJECT_SLUGS: Record<string, string> = {
  "0500": "first-language-english",
  "0510": "english-as-a-second-language",
  "0475": "english-literature",
  "0520": "french-foreign-language",
  "0525": "german-foreign-language",
  "0530": "spanish-foreign-language",
  "0547": "mandarin-chinese-foreign-language",
  "0544": "arabic-foreign-language",
  "0549": "hindi-as-a-second-language",
  "0470": "history",
  "0460": "geography",
  "0490": "religious-studies",
  "0495": "sociology",
  "0457": "global-perspectives",
  "0455": "economics",
  "0450": "business-studies",
  "0452": "accounting",
  "0471": "travel-and-tourism",
  "0610": "biology",
  "0620": "chemistry",
  "0625": "physics",
  "0653": "combined-science",
  "0654": "co-ordinated-sciences-double-award",
  "0680": "environmental-management",
  "0580": "mathematics", // confirmed against the live site
  "0607": "international-mathematics",
  "0606": "additional-mathematics",
  "0478": "computer-science",
  "0417": "information-and-communication-technology",
  "0445": "design-and-technology",
  "0400": "art-and-design",
  "0410": "music",
  "0411": "drama",
  "0413": "physical-education",
  "0648": "food-and-nutrition",
};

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
  const slug = SUBJECT_SLUGS[code];
  if (!slug) return undefined;

  const sessionLetter = SESSION_LETTER[session];
  const yy = String(year).slice(-2);
  const base = `https://bestexamhelp.com/exam/cambridge-igcse/${slug}-${code}/${year}/${code}_${sessionLetter}${yy}`;

  return {
    qp: `${base}_qp_${variantCode}.pdf`,
    ms: `${base}_ms_${variantCode}.pdf`,
  };
}
