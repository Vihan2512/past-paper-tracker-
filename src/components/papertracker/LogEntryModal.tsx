import { useMemo, useState } from "react";
import { RefreshCw, Save, X } from "lucide-react";
import { useAppData } from "../../context/AppDataContext";
import type { GridColumn, GridSession } from "../../lib/pastPapersGrid";
import { GRADE_COLORS, GRADE_ORDER, computeGrade } from "../../lib/grades";
import type { GradeThresholds } from "../../lib/types";
import { makeId } from "../../lib/storage";

export default function LogEntryModal({
  subjectId,
  subjectName,
  column,
  session,
  year,
  onClose,
}: {
  subjectId: string;
  subjectName: string;
  column: GridColumn;
  session: GridSession;
  year: number;
  onClose: () => void;
}) {
  const { addLoggedPaper, gradeThresholds, updateGradeThresholds } = useAppData();
  const thresholdKey = `${subjectId}:${column.paper.id}`;
  const savedThresholds = gradeThresholds[thresholdKey];

  const [mark, setMark] = useState("");
  const [total, setTotal] = useState(String(column.paper.marks || ""));
  const [thresholds, setThresholds] = useState<GradeThresholds>(savedThresholds ?? {});
  const [wrongQuestions, setWrongQuestions] = useState("");
  const [notes, setNotes] = useState("");
  const [timeTaken, setTimeTaken] = useState("");

  const pct = useMemo(() => {
    const m = parseFloat(mark);
    const t = parseFloat(total);
    if (Number.isNaN(m) || !t) return null;
    return Math.round((m / t) * 100);
  }, [mark, total]);

  const grade = computeGrade(pct, thresholds);

  function setThreshold(letter: (typeof GRADE_ORDER)[number], value: string) {
    setThresholds((prev) => ({ ...prev, [letter]: value }));
  }

  function refetchThresholds() {
    // Placeholder: no external grade-boundary source is wired up yet, so "re-fetch" just
    // restores whatever was last saved for this paper.
    setThresholds(savedThresholds ?? {});
  }

  function submit() {
    if (!mark || !total) return;
    updateGradeThresholds(thresholdKey, thresholds);
    addLoggedPaper({
      subjectId,
      paperId: column.paper.id,
      year,
      session,
      variant: column.variantCode,
      dateCompleted: new Date().toISOString().slice(0, 10),
      mark: Number(mark),
      totalMarks: Number(total),
      timeTakenSeconds: timeTaken ? Number(timeTaken) * 60 : null,
      wrongQuestions: wrongQuestions
        .split("\n")
        .map((q) => q.trim())
        .filter(Boolean)
        .map((question) => ({ id: makeId(), question })),
      notes,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 p-6">
          <div>
            <p className="font-display font-extrabold text-xl text-brand-navy">{subjectName}</p>
            <p className="text-sm text-slate-400">
              {column.shortLabel} · {session} {year}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-100 text-slate-400 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid grid-cols-4 gap-3">
            <div className="col-span-1">
              <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">MARKS GOT</label>
              <input
                type="number"
                value={mark}
                onChange={(e) => setMark(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
            </div>
            <div className="col-span-1">
              <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">TOTAL MARKS</label>
              <input
                type="number"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
            </div>
            <div className="col-span-1 rounded-xl bg-slate-50 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold tracking-wide text-slate-400">%</p>
              <p className="font-display font-extrabold text-lg text-brand-navy">{pct === null ? "–" : `${pct}%`}</p>
            </div>
            <div className="col-span-1 rounded-xl bg-slate-50 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold tracking-wide text-slate-400">GRADE</p>
              <p
                className="font-display font-extrabold text-lg"
                style={{ color: grade in GRADE_COLORS ? GRADE_COLORS[grade as keyof typeof GRADE_COLORS] : "#0f1a3c" }}
              >
                {grade}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold tracking-wide text-slate-400">GRADE THRESHOLDS (% PER GRADE)</p>
              <button
                onClick={refetchThresholds}
                className="inline-flex items-center gap-1 font-display font-bold text-xs text-brand-blue hover:underline"
              >
                <RefreshCw className="h-3 w-3" /> Re-fetch
              </button>
            </div>
            {savedThresholds && (
              <p className="mb-3 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-brand-blue">
                Thresholds loaded from saved data
              </p>
            )}
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {GRADE_ORDER.map((g) => (
                <div key={g}>
                  <label className="mb-1 block text-center text-xs font-bold" style={{ color: GRADE_COLORS[g] }}>
                    {g}
                  </label>
                  <input
                    value={thresholds[g] ?? ""}
                    onChange={(e) => setThreshold(g, e.target.value)}
                    placeholder="–"
                    className="w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1.5 text-center text-sm font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                  />
                </div>
              ))}
            </div>
            <p className="mt-2 flex items-center gap-1 text-[11px] text-slate-400">
              Auto-fetched where available. Override any field. Saved per paper.
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">
              WRONG QUESTIONS <span className="font-normal normal-case text-slate-400">(one per line)</span>
            </label>
            <textarea
              value={wrongQuestions}
              onChange={(e) => setWrongQuestions(e.target.value)}
              placeholder={"Q1, Q4(b)..."}
              rows={3}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 font-medium text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">NOTES</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 font-medium text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">TIME TAKEN (MINS)</label>
              <input
                type="number"
                value={timeTaken}
                onChange={(e) => setTimeTaken(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-100 p-6">
          <button onClick={onClose} className="font-display font-bold text-slate-400 px-4 py-2.5">
            Cancel
          </button>
          <button
            onClick={submit}
            disabled={!mark || !total}
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-2.5 font-display font-bold text-white shadow-lg shadow-brand-blue/30 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4" /> Save Entry
          </button>
        </div>
      </div>
    </div>
  );
}
