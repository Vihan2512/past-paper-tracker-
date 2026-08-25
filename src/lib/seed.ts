import type { PaperConfig, Subject, SyllabusTopic } from "./types";
import { makeId } from "./storage";
import { SYLLABUS_TOPICS_BY_CODE } from "./syllabusContent";
import { PAPERS_BY_CODE, genericPaperSeeds } from "./paperStructures";

// Kept for anywhere that still wants a subject-agnostic placeholder (e.g. before a code is
// known). Prefer papersForSubject() once a subject's code is available.
export function genericPapers(): PaperConfig[] {
  return genericPaperSeeds().map((p) => ({ ...p, id: makeId(), selected: false, targetScore: null }));
}

// Builds the real Cambridge paper/component list for a subject's syllabus code (see
// paperStructures.ts), falling back to a generic Paper 1/2/Component 3/Paper 4 placeholder
// for a code with no real data (e.g. a custom subject added during onboarding).
export function papersForSubject(code: string): PaperConfig[] {
  const seeds = PAPERS_BY_CODE[code] ?? genericPaperSeeds();
  return seeds.map((p) => ({ ...p, id: makeId(), selected: false, targetScore: null }));
}

export const SUBJECT_SEED: Omit<Subject, "papers" | "examYears">[] = [
  { id: "geography", name: "Geography", code: "0460", board: "Cambridge", level: "IGCSE", syllabusStart: 2027, syllabusEnd: 2029, color: "#3355fb" },
  { id: "physics", name: "Physics", code: "0625", board: "Cambridge", level: "IGCSE", syllabusStart: 2026, syllabusEnd: 2028, color: "#ef3d6a" },
  { id: "biology", name: "Biology", code: "0610", board: "Cambridge", level: "IGCSE", syllabusStart: 2026, syllabusEnd: 2028, color: "#10b981" },
  { id: "chemistry", name: "Chemistry", code: "0620", board: "Cambridge", level: "IGCSE", syllabusStart: 2026, syllabusEnd: 2028, color: "#f5a524" },
  { id: "mathematics", name: "Mathematics", code: "0580", board: "Cambridge", level: "IGCSE", syllabusStart: 2027, syllabusEnd: 2029, color: "#8b5cf6" },
  { id: "english", name: "English Language", code: "0500", board: "Cambridge", level: "IGCSE", syllabusStart: 2026, syllabusEnd: 2028, color: "#06b6d4" },
  { id: "economics", name: "Economics", code: "0455", board: "Cambridge", level: "IGCSE", syllabusStart: 2027, syllabusEnd: 2029, color: "#f97316" },
  { id: "business", name: "Business Studies", code: "0450", board: "Cambridge", level: "IGCSE", syllabusStart: 2026, syllabusEnd: 2028, color: "#14b8a6" },
  { id: "computer-science", name: "Computer Science", code: "0478", board: "Cambridge", level: "IGCSE", syllabusStart: 2027, syllabusEnd: 2029, color: "#3355fb" },
  { id: "french", name: "French - Foreign Language", code: "0520", board: "Cambridge", level: "IGCSE", syllabusStart: 2026, syllabusEnd: 2028, color: "#ef3d6a" },
];

export function seedSubjects(): Subject[] {
  return SUBJECT_SEED.map((s) => ({ ...s, papers: papersForSubject(s.code), examYears: [] }));
}

// Generic placeholder syllabus (topics/subtopics) for subjects with no real syllabus data
// yet (e.g. a custom subject added during onboarding).
export function placeholderSyllabus(subjectId: string): SyllabusTopic[] {
  return Array.from({ length: 6 }).map((_, i) => {
    const n = i + 1;
    return {
      id: `${subjectId}-${n}`,
      code: String(n),
      title: `Topic ${n}`,
      completed: false,
      children: Array.from({ length: 3 }).map((_, j) => {
        const m = j + 1;
        return {
          id: `${subjectId}-${n}-${m}`,
          code: `${n}.${m}`,
          title: `Subtopic ${n}.${m}`,
          completed: false,
        };
      }),
    };
  });
}

// Builds the syllabus topic checklist for a subject: real Cambridge topic + sub-topic lists
// where we have them (keyed by syllabus code, see syllabusContent.ts), falling back to a
// generic placeholder otherwise.
export function buildSyllabusTopics(subject: Pick<Subject, "id" | "code">): SyllabusTopic[] {
  const topics = SYLLABUS_TOPICS_BY_CODE[subject.code];
  if (!topics) return placeholderSyllabus(subject.id);
  return topics.map((topic, i) => {
    const n = i + 1;
    return {
      id: `${subject.id}-${n}`,
      code: String(n),
      title: topic.title,
      completed: false,
      children: topic.subtopics?.length
        ? topic.subtopics.map((title, j) => ({
            id: `${subject.id}-${n}-${j + 1}`,
            code: `${n}.${j + 1}`,
            title,
            completed: false,
          }))
        : undefined,
    };
  });
}
