// Real Cambridge IGCSE paper/component structures, keyed by syllabus code.
//
// For the three single sciences this mirrors the well-known Core/Extended + Practical model:
// Papers 1/3 (MCQ/Theory) for Core candidates, Papers 2/4 (MCQ/Theory) for Extended, and
// Paper 5 (Practical Test) or Paper 6 (Alternative to Practical) either way — confirmed by
// the user. The rest was compiled the same way as syllabusContent.ts: general knowledge,
// spot-checked against web search snippets where available (e.g. Business 0450's Paper 1/2
// split, Geography 0460 and History 0470's Core/Extended + coursework-or-alternative
// structure, Music 0410's Listening/Performing/Composing components, and the standard
// Listening/Reading/Speaking/Writing four-paper model shared across Cambridge's foreign
// language syllabuses) — not copied from an official document, since every syllabus site
// tested from this sandbox is blocked by the network egress policy. Verify against the
// current syllabus for your exact exam session before relying on the exact paper numbers.

export interface PaperSeed {
  label: string;
  marks: number;
}

export const PAPERS_BY_CODE: Record<string, PaperSeed[]> = {
  // ---------------------------------------------------------------- Sciences
  // Core: 1 + 3 + (5 or 6). Extended: 2 + 4 + (5 or 6).
  "0610": [
    { label: "Paper 1 - Multiple Choice (Core)", marks: 40 },
    { label: "Paper 2 - Multiple Choice (Extended)", marks: 40 },
    { label: "Paper 3 - Theory (Core)", marks: 80 },
    { label: "Paper 4 - Theory (Extended)", marks: 80 },
    { label: "Paper 5 - Practical Test", marks: 40 },
    { label: "Paper 6 - Alternative to Practical", marks: 40 },
  ],
  "0620": [
    { label: "Paper 1 - Multiple Choice (Core)", marks: 40 },
    { label: "Paper 2 - Multiple Choice (Extended)", marks: 40 },
    { label: "Paper 3 - Theory (Core)", marks: 80 },
    { label: "Paper 4 - Theory (Extended)", marks: 80 },
    { label: "Paper 5 - Practical Test", marks: 40 },
    { label: "Paper 6 - Alternative to Practical", marks: 40 },
  ],
  "0625": [
    { label: "Paper 1 - Multiple Choice (Core)", marks: 40 },
    { label: "Paper 2 - Multiple Choice (Extended)", marks: 40 },
    { label: "Paper 3 - Theory (Core)", marks: 80 },
    { label: "Paper 4 - Theory (Extended)", marks: 80 },
    { label: "Paper 5 - Practical Test", marks: 40 },
    { label: "Paper 6 - Alternative to Practical", marks: 40 },
  ],
  "0653": [
    { label: "Paper 1 - Multiple Choice (Core)", marks: 40 },
    { label: "Paper 2 - Multiple Choice (Extended)", marks: 40 },
    { label: "Paper 3 - Theory (Core)", marks: 80 },
    { label: "Paper 4 - Theory (Extended)", marks: 80 },
    { label: "Paper 5 - Practical Test", marks: 40 },
    { label: "Paper 6 - Alternative to Practical", marks: 40 },
  ],
  "0654": [
    { label: "Paper 1 - Multiple Choice (Core)", marks: 60 },
    { label: "Paper 2 - Multiple Choice (Extended)", marks: 60 },
    { label: "Paper 3 - Theory (Core)", marks: 120 },
    { label: "Paper 4 - Theory (Extended)", marks: 120 },
    { label: "Paper 5 - Practical Test", marks: 60 },
    { label: "Paper 6 - Alternative to Practical", marks: 60 },
  ],
  "0680": [
    { label: "Paper 1", marks: 80 },
    { label: "Paper 2", marks: 80 },
  ],

  // ---------------------------------------------------------------- Mathematics
  "0580": [
    { label: "Paper 1 - Non-calculator (Core)", marks: 80 },
    { label: "Paper 2 - Non-calculator (Extended)", marks: 100 },
    { label: "Paper 3 - Calculator (Core)", marks: 80 },
    { label: "Paper 4 - Calculator (Extended)", marks: 100 },
  ],
  "0607": [
    { label: "Paper 1 - Non-calculator (Core)", marks: 60 },
    { label: "Paper 2 - Non-calculator (Extended)", marks: 75 },
    { label: "Paper 3 - Calculator (Core)", marks: 60 },
    { label: "Paper 4 - Calculator (Extended)", marks: 75 },
    { label: "Paper 5 - Investigation (Core)", marks: 40 },
    { label: "Paper 6 - Investigation and Modelling (Extended)", marks: 50 },
  ],
  "0606": [
    { label: "Paper 1 - Non-calculator", marks: 80 },
    { label: "Paper 2 - Calculator", marks: 80 },
  ],

  // ---------------------------------------------------------------- Languages
  "0500": [
    { label: "Paper 1 - Reading", marks: 80 },
    { label: "Paper 2 - Directed Writing and Composition", marks: 80 },
    { label: "Component 3 - Coursework Portfolio (alt. to Paper 2)", marks: 80 },
    { label: "Component 4 - Speaking and Listening (endorsement)", marks: 40 },
  ],
  "0510": [
    { label: "Paper 1 - Reading", marks: 60 },
    { label: "Paper 2 - Writing", marks: 60 },
    { label: "Paper 3 - Listening", marks: 40 },
    { label: "Paper 4 - Speaking (endorsement)", marks: 30 },
  ],
  "0475": [
    { label: "Paper 1 - Poetry and Prose", marks: 50 },
    { label: "Paper 2 - Drama", marks: 50 },
    { label: "Paper 3 - Drama (Open Text)", marks: 25 },
    { label: "Paper 4 - Unseen", marks: 25 },
    { label: "Component 5 - Coursework (alt. to Paper 3+4)", marks: 50 },
  ],
  "0520": [
    { label: "Paper 1 - Listening", marks: 30 },
    { label: "Paper 2 - Reading and Directed Writing", marks: 50 },
    { label: "Paper 3 - Speaking", marks: 30 },
    { label: "Paper 4 - Continuous Writing", marks: 30 },
  ],
  "0525": [
    { label: "Paper 1 - Listening", marks: 30 },
    { label: "Paper 2 - Reading and Directed Writing", marks: 50 },
    { label: "Paper 3 - Speaking", marks: 30 },
    { label: "Paper 4 - Continuous Writing", marks: 30 },
  ],
  "0530": [
    { label: "Paper 1 - Listening", marks: 30 },
    { label: "Paper 2 - Reading and Directed Writing", marks: 50 },
    { label: "Paper 3 - Speaking", marks: 30 },
    { label: "Paper 4 - Continuous Writing", marks: 30 },
  ],
  "0547": [
    { label: "Paper 1 - Listening", marks: 30 },
    { label: "Paper 2 - Reading and Directed Writing", marks: 50 },
    { label: "Paper 3 - Speaking", marks: 30 },
    { label: "Paper 4 - Continuous Writing", marks: 30 },
  ],
  "0544": [
    { label: "Paper 1 - Listening", marks: 30 },
    { label: "Paper 2 - Reading and Directed Writing", marks: 50 },
    { label: "Paper 3 - Speaking", marks: 30 },
    { label: "Paper 4 - Continuous Writing", marks: 30 },
  ],
  "0549": [
    { label: "Paper 1 - Reading and Writing", marks: 80 },
    { label: "Paper 2 - Listening", marks: 40 },
  ],

  // -------------------------------------------------- Humanities & Social Sciences
  "0470": [
    { label: "Paper 1 - Structured Essays", marks: 40 },
    { label: "Paper 2 - Source-based", marks: 40 },
    { label: "Component 3 - Coursework", marks: 40 },
    { label: "Paper 4 - Alternative to Coursework", marks: 40 },
  ],
  "0460": [
    { label: "Paper 1 - Geographical Themes (Core)", marks: 75 },
    { label: "Paper 2 - Geographical Themes (Extended)", marks: 75 },
    { label: "Paper 3 - Alternative to Coursework (Core)", marks: 60 },
    { label: "Paper 4 - Alternative to Coursework (Extended)", marks: 60 },
    { label: "Component 3 - Coursework", marks: 60 },
  ],
  "0490": [
    { label: "Paper 1 - First Chosen Religion", marks: 80 },
    { label: "Paper 2 - Second Chosen Religion", marks: 80 },
  ],
  "0495": [
    { label: "Paper 1 - Research Methods, Identity and Inequality", marks: 80 },
    { label: "Paper 2 - Family, Education and Crime", marks: 80 },
  ],
  "0457": [
    { label: "Component 1 - Written Examination", marks: 50 },
    { label: "Component 2 - Individual Report", marks: 50 },
    { label: "Component 3 - Team Project", marks: 50 },
  ],
  "0455": [
    { label: "Paper 1 - Multiple Choice", marks: 30 },
    { label: "Paper 2 - Structured Questions", marks: 90 },
    { label: "Paper 3 - Coursework (school-dependent alternative)", marks: 40 },
  ],
  "0450": [
    { label: "Paper 1 - Short Answer and Data Response", marks: 80 },
    { label: "Paper 2 - Case Study", marks: 80 },
  ],
  "0452": [
    { label: "Paper 1 - Multiple Choice", marks: 35 },
    { label: "Paper 2 - Structured Written Paper", marks: 100 },
  ],
  "0471": [
    { label: "Paper 1 - Core Module", marks: 100 },
    { label: "Paper 2 - Alternative to Coursework", marks: 100 },
    { label: "Paper 3 - Coursework Investigation", marks: 60 },
  ],

  // ---------------------------------------------------------- Computing, ICT & Design
  "0478": [
    { label: "Paper 1 - Theory", marks: 75 },
    { label: "Paper 2 - Problem-solving and Programming", marks: 75 },
  ],
  "0417": [
    { label: "Paper 1 - Theory", marks: 80 },
    { label: "Paper 2 - Practical (Document Production, Databases, Presentations)", marks: 80 },
    { label: "Paper 3 - Practical (Data Analysis, Website Authoring)", marks: 80 },
  ],
  "0445": [
    { label: "Paper 1 - Product Design", marks: 50 },
    { label: "Component 2 - Project (Coursework)", marks: 100 },
    { label: "Paper 3 - Materials (optional)", marks: 50 },
  ],

  // ---------------------------------------------------------------- Creative & Vocational
  "0400": [
    { label: "Component 1 - Coursework/Portfolio", marks: 100 },
    { label: "Component 2 - Externally Set Assignment", marks: 100 },
  ],
  "0410": [
    { label: "Component 1 - Listening", marks: 70 },
    { label: "Component 2 - Performing (Coursework)", marks: 50 },
    { label: "Component 3 - Composing (Coursework)", marks: 50 },
  ],
  "0411": [
    { label: "Component 1 - Written Examination", marks: 80 },
    { label: "Component 2 - Coursework", marks: 120 },
  ],
  "0413": [
    { label: "Paper 1 - Written Examination", marks: 80 },
    { label: "Paper 2 - Coursework (Practical)", marks: 80 },
  ],
  "0648": [
    { label: "Paper 1 - Written", marks: 100 },
    { label: "Paper 2 - Practical Test", marks: 100 },
  ],
};

export function genericPaperSeeds(): PaperSeed[] {
  return [
    { label: "Paper 1", marks: 75 },
    { label: "Paper 2", marks: 75 },
    { label: "Component 3", marks: 60 },
    { label: "Paper 4", marks: 60 },
  ];
}
