import { useMemo, useState } from "react";
import { Check, LayoutGrid, Plus } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import {
  GRID_SESSIONS,
  buildGridColumns,
  buildGridYears,
  gridTotalCells,
  sessionHasVariant,
  type GridColumn,
  type GridSession,
} from "../lib/pastPapersGrid";
import PaperCellModal from "../components/papertracker/PaperCellModal";
import LogEntryModal from "../components/papertracker/LogEntryModal";
import { getPaperDocuments } from "../lib/paperDocuments";

interface Selected {
  column: GridColumn;
  session: GridSession;
  year: number;
}

export default function PaperTracker() {
  const { subjects, loggedPapers } = useAppData();
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [cellModal, setCellModal] = useState<Selected | null>(null);
  const [logModal, setLogModal] = useState<Selected | null>(null);

  const subject = subjects.find((s) => s.id === subjectId);
  const years = useMemo(() => buildGridYears(11), []);
  const columns = useMemo(() => (subject ? buildGridColumns(subject) : []), [subject]);
  const total = useMemo(() => gridTotalCells(columns, years), [columns, years]);

  const loggedSet = useMemo(() => {
    const set = new Set<string>();
    for (const p of loggedPapers) {
      if (p.subjectId !== subjectId) continue;
      set.add(`${p.paperId}:${p.variant}:${p.session}:${p.year}`);
    }
    return set;
  }, [loggedPapers, subjectId]);

  const completed = useMemo(() => {
    let count = 0;
    for (const session of GRID_SESSIONS) {
      for (const col of columns) {
        if (!sessionHasVariant(session, col.variant)) continue;
        for (const year of years) {
          if (loggedSet.has(`${col.paper.id}:${col.variantCode}:${session}:${year}`)) count++;
        }
      }
    }
    return count;
  }, [columns, years, loggedSet]);

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  if (subjects.length === 0) {
    return (
      <div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">Paper Tracker</h1>
        <p className="mt-2 text-slate-500 font-medium">
          Add subjects in Manage Subjects to see your past paper grid here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue text-white">
            <LayoutGrid className="h-5.5 w-5.5" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy">Paper Tracker</h1>
            <p className="text-sm text-slate-400">
              {years[years.length - 1]}–{years[0]}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-slate-400">
            {completed}/{total}
          </span>
          <span
            className={`rounded-full px-3 py-1 font-display font-bold text-sm ${
              pct > 0 ? "bg-emerald-50 text-emerald-500" : "bg-rose-50 text-rose-500"
            }`}
          >
            {pct}%
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {subjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setSubjectId(s.id)}
            className={`rounded-full border-2 px-5 py-2.5 font-display font-bold text-sm transition-colors ${
              s.id === subjectId
                ? "border-brand-blue bg-indigo-50 text-brand-blue"
                : "border-slate-100 text-slate-500 hover:border-slate-200"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {!subject || columns.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-white py-24 text-center shadow-sm shadow-slate-200/60">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <LayoutGrid className="h-7 w-7 text-brand-blue" />
          </div>
          <p className="mt-5 font-display font-extrabold text-xl text-brand-navy">No Papers Configured</p>
          <p className="mt-1 text-slate-400">Select papers for this subject in Manage Subjects first.</p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm shadow-slate-200/60">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 bg-white px-4 py-3 text-left text-xs font-bold tracking-wide text-slate-400">
                    YEAR
                  </th>
                  {GRID_SESSIONS.map((session) => (
                    <th
                      key={session}
                      colSpan={columns.length}
                      className="border-l border-slate-100 bg-slate-50 px-4 py-2.5 text-center text-xs font-bold tracking-wide text-slate-400"
                    >
                      {session.toUpperCase()}
                    </th>
                  ))}
                </tr>
                <tr>
                  <th className="sticky left-0 z-10 bg-white px-4 py-2 text-left" />
                  {GRID_SESSIONS.map((session) =>
                    columns.map((col, i) => (
                      <th
                        key={`${session}-${col.shortLabel}`}
                        className={`px-2 py-2 text-center text-xs font-bold text-slate-400 ${
                          i === 0 ? "border-l border-slate-100" : ""
                        }`}
                      >
                        {col.shortLabel}
                      </th>
                    ))
                  )}
                </tr>
              </thead>
              <tbody>
                {years.map((year) => (
                  <tr key={year} className="group/row border-t border-slate-50 hover:bg-slate-50/60">
                    <td className="sticky left-0 z-10 bg-white px-4 py-2 font-display font-bold text-brand-navy group-hover/row:bg-slate-50/60">
                      {year}
                    </td>
                    {GRID_SESSIONS.map((session) =>
                      columns.map((col, i) => {
                        const available = sessionHasVariant(session, col.variant);
                        const isLogged = loggedSet.has(`${col.paper.id}:${col.variantCode}:${session}:${year}`);
                        return (
                          <td
                            key={`${session}-${col.shortLabel}`}
                            className={`px-1.5 py-1.5 text-center ${i === 0 ? "border-l border-slate-100" : ""}`}
                          >
                            {!available ? (
                              <span className="inline-flex h-8 w-8 items-center justify-center text-slate-200">–</span>
                            ) : (
                              <button
                                onClick={() => setCellModal({ column: col, session, year })}
                                title={col.shortLabel}
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-150 hover:scale-110 ${
                                  isLogged
                                    ? "border-emerald-200 bg-emerald-50 text-emerald-500 hover:bg-emerald-100"
                                    : "border-slate-100 bg-slate-50 text-slate-300 hover:border-brand-blue/40 hover:bg-indigo-50 hover:text-brand-blue"
                                }`}
                              >
                                {isLogged ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                              </button>
                            )}
                          </td>
                        );
                      })
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {cellModal && subject && (
        <PaperCellModal
          subjectName={subject.name}
          column={cellModal.column}
          session={cellModal.session}
          year={cellModal.year}
          documents={getPaperDocuments(
            subject.code,
            cellModal.year,
            cellModal.session,
            cellModal.column.variantCode
          )}
          onClose={() => setCellModal(null)}
          onLog={() => {
            setLogModal(cellModal);
            setCellModal(null);
          }}
        />
      )}

      {logModal && subject && (
        <LogEntryModal
          subjectId={subject.id}
          subjectName={subject.name}
          column={logModal.column}
          session={logModal.session}
          year={logModal.year}
          onClose={() => setLogModal(null)}
        />
      )}
    </div>
  );
}
