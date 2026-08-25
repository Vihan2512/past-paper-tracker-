export type Board = "Cambridge" | "Edexcel" | "AQA";
export type Level = "IGCSE" | "GCSE" | "International AS & A Level" | "UK A Level";

export interface PaperConfig {
  id: string;
  label: string; // e.g. "Paper 1", "Component 3"
  marks: number;
  selected: boolean;
  targetScore: number | null; // percentage, null when "Not taking" / unset
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  board: Board;
  level: Level;
  syllabusStart: number;
  syllabusEnd: number;
  color: string; // accent color for charts
  papers: PaperConfig[];
  examYears: number[]; // exam years the student is preparing past papers for
}

export interface WrongQuestion {
  id: string;
  question: string;
}

export interface LoggedPaper {
  id: string;
  subjectId: string;
  paperId: string; // references PaperConfig.id
  year: number;
  session: "Feb/March" | "May/June" | "Oct/Nov";
  variant: string; // e.g. "11", "21", "v21"
  dateCompleted: string; // ISO date
  mark: number;
  totalMarks: number;
  timeTakenSeconds: number | null;
  wrongQuestions: WrongQuestion[];
  notes?: string;
}

export type GradeLetter = "A*" | "A" | "B" | "C" | "D" | "E" | "F" | "G";

// Grade boundaries as a percentage, per paper. Keyed in AppDataContext by
// `${subjectId}:${paperId}`. A blank/undefined value means "not set".
export type GradeThresholds = Partial<Record<GradeLetter, string>>;

export type TaskPriority = "High" | "Medium" | "Low";
export type TaskType =
  | "Revision"
  | "Exam"
  | "Past Paper"
  | "Assignment"
  | "Mock Test"
  | "Study"
  | "Other";
export type TaskRepeat = "Does not repeat" | "Daily" | "Weekly" | "Monthly";

export interface PlannerTask {
  id: string;
  title: string;
  date: string; // ISO date
  allDay: boolean;
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  priority: TaskPriority;
  type: TaskType;
  subjectId: string | null;
  repeat: TaskRepeat;
  notes: string;
  completed: boolean;
}

export interface SyllabusTopic {
  id: string;
  code: string; // "1", "1.1", "1.1.2"
  title: string;
  completed: boolean;
  children?: SyllabusTopic[];
}

export interface SyllabusTree {
  subjectId: string;
  topics: SyllabusTopic[];
}

export interface Profile {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  memberSince: string; // ISO date
}
