import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarRange, ChevronDown, ChevronUp } from "lucide-react";
import OnboardingShell from "../../components/onboarding/OnboardingShell";
import { useAppData } from "../../context/AppDataContext";
import { useAuth } from "../../context/AuthContext";
import { loadState, makeId } from "../../lib/storage";
import { papersForSubject } from "../../lib/seed";
import type { CatalogSubject } from "../../lib/igcseSubjects";
import type { PaperConfig, Subject } from "../../lib/types";

const ACCENTS = ["#3355fb", "#ef3d6a", "#10b981", "#f5a524", "#8b5cf6", "#06b6d4", "#f97316", "#14b8a6"];
const CURRENT_YEAR = new Date().getFullYear();
const FROM_YEAR_OPTIONS = Array.from({ length: 8 }).map((_, i) => CURRENT_YEAR - 1 + i);

function yearRange(start: number, end: number) {
  if (end < start) return [start];
  return Array.from({ length: end - start + 1 }).map((_, i) => start + i);
}

interface Draft {
  subject: CatalogSubject;
  papers: PaperConfig[];
  open: boolean;
}

export default function ChoosePapers() {
  const navigate = useNavigate();
  const { setSubjectsFromOnboarding } = useAppData();
  const { completeOnboarding } = useAuth();

  const [courseStart, setCourseStart] = useState(CURRENT_YEAR + 1);
  const [courseEnd, setCourseEnd] = useState(CURRENT_YEAR + 3);

  const [drafts, setDrafts] = useState<Draft[]>(() => {
    const picked = loadState("onboardingDraft", [] as CatalogSubject[]);
    if (picked.length === 0) return [];
    return picked.map((subject, i) => ({
      subject,
      papers: papersForSubject(subject.code),
      open: i === 0,
    }));
  });

  useEffect(() => {
    if (drafts.length === 0) navigate("/onboarding/subjects", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function togglePaper(subjectIdx: number, paperId: string) {
    setDrafts((prev) =>
      prev.map((d, i) =>
        i === subjectIdx
          ? { ...d, papers: d.papers.map((p) => (p.id === paperId ? { ...p, selected: !p.selected } : p)) }
          : d
      )
    );
  }

  function toggleOpen(subjectIdx: number) {
    setDrafts((prev) => prev.map((d, i) => (i === subjectIdx ? { ...d, open: !d.open } : d)));
  }

  function handleFromChange(value: number) {
    setCourseStart(value);
    if (courseEnd <= value) setCourseEnd(value + 2);
  }

  const readyCount = drafts.filter((d) => d.papers.some((p) => p.selected)).length;
  const allReady = drafts.length > 0 && readyCount === drafts.length;
  const toOptions = Array.from({ length: 5 }).map((_, i) => courseStart + 1 + i);

  function finish() {
    const examYears = yearRange(courseStart, courseEnd);
    const subjects: Subject[] = drafts.map((d, i) => ({
      id: makeId(),
      name: d.subject.name,
      code: d.subject.code,
      board: "Cambridge",
      level: "IGCSE",
      syllabusStart: courseStart,
      syllabusEnd: courseEnd,
      color: ACCENTS[i % ACCENTS.length],
      papers: d.papers,
      examYears,
    }));
    setSubjectsFromOnboarding(subjects);
    completeOnboarding();
    navigate("/app/performance");
  }

  if (drafts.length === 0) return null;

  return (
    <OnboardingShell
      step={2}
      title="Choose your papers & years"
      subtitle="Tell us your course years once, then just pick which papers you're sitting for each subject."
      footer={
        <>
          <p className="text-sm font-semibold text-slate-400">
            {readyCount} of {drafts.length} subjects ready
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/onboarding/subjects")}
              className="rounded-full px-6 py-3 font-display font-bold text-slate-400 hover:text-slate-600"
            >
              Back
            </button>
            <button
              onClick={finish}
              disabled={!allReady}
              className="rounded-full bg-brand-blue px-8 py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Finish Setup
            </button>
          </div>
        </>
      }
    >
      <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm shadow-slate-200/60">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50">
            <CalendarRange className="h-5 w-5 text-brand-blue" />
          </div>
          <div>
            <p className="font-display font-extrabold text-brand-navy">Which years are you doing your IGCSE course?</p>
            <p className="text-xs text-slate-400">This sets the exam years for every subject below.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">FROM YEAR</label>
            <select
              value={courseStart}
              onChange={(e) => handleFromChange(Number(e.target.value))}
              className="w-full rounded-xl border-2 border-slate-100 focus:border-brand-blue px-3 py-2.5 font-display font-bold text-brand-navy focus:outline-none transition-colors"
            >
              {FROM_YEAR_OPTIONS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">TO YEAR</label>
            <select
              value={courseEnd}
              onChange={(e) => setCourseEnd(Number(e.target.value))}
              className="w-full rounded-xl border-2 border-slate-100 focus:border-brand-blue px-3 py-2.5 font-display font-bold text-brand-navy focus:outline-none transition-colors"
            >
              {toOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {drafts.map((d, idx) => {
          const paperCount = d.papers.filter((p) => p.selected).length;
          const ready = paperCount > 0;
          return (
            <div key={d.subject.code + d.subject.name} className="rounded-2xl bg-white shadow-sm shadow-slate-200/60">
              <button
                onClick={() => toggleOpen(idx)}
                className="flex w-full items-center justify-between gap-3 p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-2.5 w-2.5 rounded-full ${ready ? "bg-emerald-500" : "bg-slate-300"}`}
                  />
                  <div className="text-left">
                    <p className="font-display font-extrabold text-brand-navy">{d.subject.name}</p>
                    <p className="text-xs text-slate-400">
                      {d.subject.code} · {paperCount} paper{paperCount === 1 ? "" : "s"} · Course years{" "}
                      {courseStart}–{courseEnd}
                    </p>
                  </div>
                </div>
                {d.open ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
              </button>

              {d.open && (
                <div className="border-t border-slate-100 p-5 pt-4">
                  <p className="mb-2 text-xs font-bold tracking-wide text-slate-400">PAPERS</p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {d.papers.map((p) => (
                      <label
                        key={p.id}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-sm font-bold transition-colors ${
                          p.selected ? "border-brand-blue bg-indigo-50 text-brand-blue" : "border-slate-100 text-slate-500"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={p.selected}
                          onChange={() => togglePaper(idx, p.id)}
                          className="h-4 w-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue/40"
                        />
                        {p.label}
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </OnboardingShell>
  );
}
