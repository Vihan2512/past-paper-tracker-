import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { GradeThresholds, LoggedPaper, PlannerTask, Profile, Subject, SyllabusTopic } from "../lib/types";
import { loadState, saveState, makeId } from "../lib/storage";
import { buildSyllabusTopics, papersForSubject } from "../lib/seed";

interface AppDataValue {
  subjects: Subject[];
  addSubject: (s: Omit<Subject, "id" | "papers" | "examYears">) => void;
  removeSubject: (id: string) => void;
  updateSubjectPapers: (subjectId: string, papers: Subject["papers"]) => void;
  updateSubjectSyllabusYears: (subjectId: string, start: number, end: number) => void;
  setSubjectsFromOnboarding: (subjects: Subject[]) => void;

  loggedPapers: LoggedPaper[];
  addLoggedPaper: (p: Omit<LoggedPaper, "id">) => void;
  removeLoggedPaper: (id: string) => void;

  tasks: PlannerTask[];
  addTask: (t: Omit<PlannerTask, "id" | "completed">) => void;
  updateTask: (id: string, patch: Partial<PlannerTask>) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;

  syllabus: Record<string, SyllabusTopic[]>;
  toggleTopic: (subjectId: string, topicId: string) => void;

  gradeThresholds: Record<string, GradeThresholds>;
  updateGradeThresholds: (key: string, thresholds: GradeThresholds) => void;

  profile: Profile;
  updateProfile: (patch: Partial<Profile>) => void;
}

const AppDataContext = createContext<AppDataValue | null>(null);

function setTopicChecked(topic: SyllabusTopic, checked: boolean): SyllabusTopic {
  return {
    ...topic,
    completed: checked,
    children: topic.children?.map((c) => setTopicChecked(c, checked)),
  };
}

function recomputeParent(topic: SyllabusTopic): SyllabusTopic {
  if (!topic.children || topic.children.length === 0) return topic;
  const children = topic.children.map(recomputeParent);
  const allDone = children.every((c) => c.completed);
  return { ...topic, children, completed: allDone };
}

function toggleInTree(topics: SyllabusTopic[], topicId: string): SyllabusTopic[] {
  const walk = (nodes: SyllabusTopic[]): [SyllabusTopic[], boolean] => {
    let hit = false;
    const next = nodes.map((n) => {
      if (n.id === topicId) {
        hit = true;
        return setTopicChecked(n, !n.completed);
      }
      if (n.children) {
        const [children, childHit] = walk(n.children);
        if (childHit) {
          hit = true;
          return recomputeParent({ ...n, children });
        }
      }
      return n;
    });
    return [next, hit];
  };
  const [next] = walk(topics);
  return next;
}

const defaultProfile: Profile = {
  firstName: "",
  lastName: "",
  displayName: "",
  email: "",
  memberSince: new Date().toISOString(),
};

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>(() => loadState("subjects", [] as Subject[]));
  const [loggedPapers, setLoggedPapers] = useState<LoggedPaper[]>(() => loadState("loggedPapers", []));
  const [tasks, setTasks] = useState<PlannerTask[]>(() => loadState("tasks", []));
  const [syllabus, setSyllabus] = useState<Record<string, SyllabusTopic[]>>(() =>
    loadState("syllabus", {} as Record<string, SyllabusTopic[]>)
  );
  const [profile, setProfile] = useState<Profile>(() => loadState("profile", defaultProfile));
  const [gradeThresholds, setGradeThresholds] = useState<Record<string, GradeThresholds>>(() =>
    loadState("gradeThresholds", {} as Record<string, GradeThresholds>)
  );

  useEffect(() => saveState("subjects", subjects), [subjects]);
  useEffect(() => saveState("loggedPapers", loggedPapers), [loggedPapers]);
  useEffect(() => saveState("tasks", tasks), [tasks]);
  useEffect(() => saveState("syllabus", syllabus), [syllabus]);
  useEffect(() => saveState("profile", profile), [profile]);
  useEffect(() => saveState("gradeThresholds", gradeThresholds), [gradeThresholds]);

  const value = useMemo<AppDataValue>(
    () => ({
      subjects,
      addSubject: (s) =>
        setSubjects((prev) => [...prev, { ...s, id: makeId(), papers: papersForSubject(s.code), examYears: [] }]),
      removeSubject: (id) => setSubjects((prev) => prev.filter((s) => s.id !== id)),
      updateSubjectPapers: (subjectId, papers) =>
        setSubjects((prev) => prev.map((s) => (s.id === subjectId ? { ...s, papers } : s))),
      updateSubjectSyllabusYears: (subjectId, start, end) =>
        setSubjects((prev) =>
          prev.map((s) => (s.id === subjectId ? { ...s, syllabusStart: start, syllabusEnd: end } : s))
        ),
      setSubjectsFromOnboarding: (newSubjects) => setSubjects(newSubjects),

      loggedPapers,
      addLoggedPaper: (p) => setLoggedPapers((prev) => [...prev, { ...p, id: makeId() }]),
      removeLoggedPaper: (id) => setLoggedPapers((prev) => prev.filter((p) => p.id !== id)),

      tasks,
      addTask: (t) => setTasks((prev) => [...prev, { ...t, id: makeId(), completed: false }]),
      updateTask: (id, patch) =>
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t))),
      removeTask: (id) => setTasks((prev) => prev.filter((t) => t.id !== id)),
      toggleTask: (id) =>
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))),

      syllabus,
      toggleTopic: (subjectId, topicId) =>
        setSyllabus((prev) => {
          const subject = subjects.find((s) => s.id === subjectId);
          const tree = prev[subjectId] ?? (subject ? buildSyllabusTopics(subject) : []);
          return { ...prev, [subjectId]: toggleInTree(tree, topicId) };
        }),

      gradeThresholds,
      updateGradeThresholds: (key, thresholds) =>
        setGradeThresholds((prev) => ({ ...prev, [key]: thresholds })),

      profile,
      updateProfile: (patch) => setProfile((prev) => ({ ...prev, ...patch })),
    }),
    [subjects, loggedPapers, tasks, syllabus, gradeThresholds, profile]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}

export function getSyllabusFor(
  syllabus: Record<string, SyllabusTopic[]>,
  subject: Subject
): SyllabusTopic[] {
  return syllabus[subject.id] ?? buildSyllabusTopics(subject);
}
