// A curated list of commonly-offered Cambridge IGCSE subjects and their syllabus codes,
// grouped by category. Compiled from general knowledge of the Cambridge IGCSE catalogue —
// Cambridge actually offers ~70 subjects in total, so this list favours the ones most
// schools offer rather than being exhaustive. Verify codes against the current Cambridge
// syllabus handbook before relying on them for anything official; anything missing can be
// added as a custom subject during onboarding.

export interface CatalogSubject {
  name: string;
  code: string;
  category: string;
}

export const IGCSE_SUBJECT_CATALOG: CatalogSubject[] = [
  // Languages
  { name: "First Language English", code: "0500", category: "Languages" },
  { name: "English as a Second Language", code: "0510", category: "Languages" },
  { name: "English Literature", code: "0475", category: "Languages" },
  { name: "French - Foreign Language", code: "0520", category: "Languages" },
  { name: "German - Foreign Language", code: "0525", category: "Languages" },
  { name: "Spanish - Foreign Language", code: "0530", category: "Languages" },
  { name: "Mandarin Chinese - Foreign Language", code: "0547", category: "Languages" },
  { name: "Arabic - Foreign Language", code: "0544", category: "Languages" },
  { name: "Hindi as a Second Language", code: "0549", category: "Languages" },

  // Humanities & Social Sciences
  { name: "History", code: "0470", category: "Humanities & Social Sciences" },
  { name: "Geography", code: "0460", category: "Humanities & Social Sciences" },
  { name: "Religious Studies", code: "0490", category: "Humanities & Social Sciences" },
  { name: "Sociology", code: "0495", category: "Humanities & Social Sciences" },
  { name: "Global Perspectives", code: "0457", category: "Humanities & Social Sciences" },
  { name: "Economics", code: "0455", category: "Humanities & Social Sciences" },
  { name: "Business", code: "0450", category: "Humanities & Social Sciences" },
  { name: "Accounting", code: "0452", category: "Humanities & Social Sciences" },
  { name: "Travel and Tourism", code: "0471", category: "Humanities & Social Sciences" },

  // Sciences
  { name: "Biology", code: "0610", category: "Sciences" },
  { name: "Chemistry", code: "0620", category: "Sciences" },
  { name: "Physics", code: "0625", category: "Sciences" },
  { name: "Combined Science", code: "0653", category: "Sciences" },
  { name: "Co-ordinated Sciences (Double Award)", code: "0654", category: "Sciences" },
  { name: "Environmental Management", code: "0680", category: "Sciences" },

  // Mathematics
  { name: "Mathematics", code: "0580", category: "Mathematics" },
  { name: "International Mathematics", code: "0607", category: "Mathematics" },
  { name: "Additional Mathematics", code: "0606", category: "Mathematics" },

  // Computing, ICT & Design
  { name: "Computer Science", code: "0478", category: "Computing, ICT & Design" },
  { name: "Information and Communication Technology", code: "0417", category: "Computing, ICT & Design" },
  { name: "Design and Technology", code: "0445", category: "Computing, ICT & Design" },

  // Creative & Vocational
  { name: "Art and Design", code: "0400", category: "Creative & Vocational" },
  { name: "Music", code: "0410", category: "Creative & Vocational" },
  { name: "Drama", code: "0411", category: "Creative & Vocational" },
  { name: "Physical Education", code: "0413", category: "Creative & Vocational" },
  { name: "Food and Nutrition", code: "0648", category: "Creative & Vocational" },
];

export const CATALOG_CATEGORIES = Array.from(new Set(IGCSE_SUBJECT_CATALOG.map((s) => s.category)));
