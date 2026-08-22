import { useMemo, useState } from "react";
import { Eye, FileEdit, Trash2, ClipboardX } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAppData } from "../context/AppDataContext";
import QuickTips from "../components/QuickTips";
import Select from "../components/Select";
import { paperLabel, percentage, sortByDate, SESSIONS } from "../lib/paperUtils";
import type { LoggedPaper } from "../lib/types";

export default function History() {
  const { subjects, loggedPapers, removeLoggedPaper } = useAppData();
  const [subjectId, setSubjectId] = useState("");
  const [paperId, setPaperId] = useState("");
  const [variant, setVariant] = useState("");
  const [session, setSession] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [viewing, setViewing] = useState<LoggedPaper | null>(null);

  const subject = subjects.find((s) => s.id === subjectId);

  const filtered = useMemo(() => {
    return loggedPapers.filter((p) => {
      if (subjectId && p.subjectId !== subjectId) return false;
      if (paperId && p.paperId !== paperId) return false;
      if (variant && p.variant !== variant) return false;
      if (session && p.session !== session) return false;
      if (fromDate && p.dateCompleted < fromDate) return false;
      if (toDate && p.dateCompleted > toDate) return false;
      return true;
    });
  }, [loggedPapers, subjectId, paperId, variant, session, fromDate, toDate]);

  const rows = [...filtered].sort((a, b) => b.dateCompleted.localeCompare(a.dateCompleted));

  const subjectsWithData = subjectId
    ? subjects.filter((s) => s.id === subjectId)
    : subjects.filter((s) => loggedPapers.some((p) => p.subjectId === s.id));

  function reset() {
    setSubjectId("");
    setPaperId("");
    setVariant("");
    setSession("");
    setFromDate("");
    setToDate("");
  }

  return (
    <div>
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">History</h1>
      <p className="mt-2 text-slate-500 font-medium">View and manage your complete history of past papers.</p>

      <div className="mt-8">
        <QuickTips
          tips={[
            { bold: "Click on any paper row", rest: "to open a detailed view with all your notes and scores" },
            { bold: "Use the action buttons", rest: "on each row to quickly view, edit, or delete entries" },
            { bold: "Filter your papers", rest: "by subject, paper type, session, or date range to find what you need" },
          ]}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-4 rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
        <Select label="Subject" value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setPaperId(""); }}>
          <option value="">Select Subject</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </Select>
        <Select label="Paper Type" value={paperId} onChange={(e) => setPaperId(e.target.value)}>
          <option value="">All Papers</option>
          {(subject?.papers ?? []).map((p) => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </Select>
        <Select label="Variant" value={variant} onChange={(e) => setVariant(e.target.value)}>
          <option value="">All</option>
          {Array.from(new Set(loggedPapers.map((p) => p.variant))).filter(Boolean).map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </Select>
        <Select label="Session" value={session} onChange={(e) => setSession(e.target.value)}>
          <option value="">No sessions</option>
          {SESSIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </Select>
        <div className="flex-1 min-w-[170px]">
          <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">FROM DATE</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
          />
        </div>
        <div className="flex-1 min-w-[170px]">
          <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">TO DATE</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
          />
        </div>
        <button onClick={reset} className="rounded-xl px-5 py-3 font-display font-bold text-brand-blue hover:bg-indigo-50 transition-colors">
          Reset
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm shadow-slate-200/60">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold tracking-wide text-slate-400">
                <th className="px-6 py-4">PAPER DETAILS</th>
                <th className="px-6 py-4">DATE</th>
                <th className="px-6 py-4">VARIANT</th>
                <th className="px-6 py-4">SESSION</th>
                <th className="px-6 py-4">YEAR</th>
                <th className="px-6 py-4">SCORE</th>
                <th className="px-6 py-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const subj = subjects.find((s) => s.id === p.subjectId);
                return (
                  <tr key={p.id} className="border-t border-slate-50 hover:bg-slate-50/60 cursor-pointer" onClick={() => setViewing(p)}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-brand-navy">{subj?.name}</p>
                      <p className="text-xs text-slate-400">{paperLabel(subj, p)}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{new Date(p.dateCompleted).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-slate-500">{p.variant || "–"}</td>
                    <td className="px-6 py-4 text-slate-500">{p.session}</td>
                    <td className="px-6 py-4 text-slate-500">{p.year}</td>
                    <td className="px-6 py-4">
                      <span className="font-display font-bold text-brand-blue">{percentage(p)}%</span>
                      <span className="ml-1 text-xs text-slate-400">({p.mark}/{p.totalMarks})</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => setViewing(p)} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-brand-blue">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-brand-blue">
                          <FileEdit className="h-4 w-4" />
                        </button>
                        <button onClick={() => removeLoggedPaper(p.id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {rows.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ClipboardX className="h-10 w-10 text-slate-300" />
            <p className="mt-4 font-semibold text-slate-400">No history found matching your filters</p>
          </div>
        )}
      </div>

      {subjectsWithData.length > 0 && (
        <div className="mt-6">
          <p className="font-display font-extrabold text-xl text-brand-navy mb-4">Progress by Subject</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {subjectsWithData.map((s) => {
              const data = sortByDate(loggedPapers.filter((p) => p.subjectId === s.id)).map((p) => ({
                date: new Date(p.dateCompleted).toLocaleDateString(undefined, { day: "2-digit", month: "short" }),
                score: percentage(p),
              }));
              return (
                <div key={s.id} className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
                  <p className="font-display font-bold text-brand-navy">{s.name}</p>
                  <p className="text-xs text-slate-400 mb-3">Score over time</p>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#eef1fb" />
                        <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="score" stroke={s.color} strokeWidth={3} dot={{ r: 3 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setViewing(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="font-display font-extrabold text-xl text-brand-navy">
              {subjects.find((s) => s.id === viewing.subjectId)?.name} · {paperLabel(subjects.find((s) => s.id === viewing.subjectId), viewing)}
            </p>
            <p className="text-sm text-slate-400 mt-1">
              {viewing.year} · {viewing.session} · Variant {viewing.variant || "–"}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-bold text-slate-400">SCORE</p>
                <p className="font-display font-extrabold text-2xl text-brand-blue">
                  {viewing.mark}/{viewing.totalMarks} ({percentage(viewing)}%)
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-bold text-slate-400">TIME TAKEN</p>
                <p className="font-display font-extrabold text-2xl text-brand-navy">
                  {viewing.timeTakenSeconds
                    ? `${Math.floor(viewing.timeTakenSeconds / 60)}m ${viewing.timeTakenSeconds % 60}s`
                    : "–"}
                </p>
              </div>
            </div>
            {viewing.wrongQuestions.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-bold text-slate-400 mb-2">WRONG QUESTIONS</p>
                <ul className="space-y-1 text-sm text-brand-navy">
                  {viewing.wrongQuestions.map((q) => (
                    <li key={q.id} className="rounded-lg bg-rose-50 px-3 py-2">{q.question || "Untitled"}</li>
                  ))}
                </ul>
              </div>
            )}
            <button
              onClick={() => setViewing(null)}
              className="mt-6 w-full rounded-full bg-brand-blue py-3 font-display font-bold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
