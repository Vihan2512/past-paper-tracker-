import { useMemo, useState } from "react";
import { Filter, TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAppData } from "../context/AppDataContext";
import Select from "../components/Select";
import { avgScore, bestScore, paperLabel, percentage, sortByDate } from "../lib/paperUtils";

export default function Performance() {
  const { subjects, loggedPapers } = useAppData();
  const [subjectId, setSubjectId] = useState("");
  const [paperId, setPaperId] = useState("");
  const [variant, setVariant] = useState("");
  const [session, setSession] = useState("");

  const subject = subjects.find((s) => s.id === subjectId);

  const filtered = useMemo(() => {
    return loggedPapers.filter((p) => {
      if (subjectId && p.subjectId !== subjectId) return false;
      if (paperId && p.paperId !== paperId) return false;
      if (variant && p.variant !== variant) return false;
      if (session && p.session !== session) return false;
      return true;
    });
  }, [loggedPapers, subjectId, paperId, variant, session]);

  const sorted = sortByDate(filtered);
  const chartData = sorted.map((p) => ({
    date: new Date(p.dateCompleted).toLocaleDateString(undefined, { day: "2-digit", month: "short" }),
    score: percentage(p),
  }));

  const sessions = Array.from(new Set(loggedPapers.filter((p) => !subjectId || p.subjectId === subjectId).map((p) => p.session)));
  const variants = Array.from(new Set(loggedPapers.filter((p) => !subjectId || p.subjectId === subjectId).map((p) => p.variant))).filter(Boolean);

  function reset() {
    setSubjectId("");
    setPaperId("");
    setVariant("");
    setSession("");
  }

  return (
    <div>
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
        Performance Tracker
      </h1>
      <p className="mt-2 text-slate-500 font-medium">
        Visualize your progress, spot trends, and reach your goals!
      </p>

      <div className="mt-8 flex flex-wrap items-end gap-4 rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
        <Select
          label="Subject"
          value={subjectId}
          onChange={(e) => {
            setSubjectId(e.target.value);
            setPaperId("");
          }}
        >
          <option value="">Select Subject</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </Select>
        <Select label="Paper Type" value={paperId} onChange={(e) => setPaperId(e.target.value)}>
          <option value="">All Papers</option>
          {(subject?.papers ?? []).map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </Select>
        <Select label="Variant" value={variant} onChange={(e) => setVariant(e.target.value)}>
          <option value="">All</option>
          {variants.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </Select>
        <Select label="Session" value={session} onChange={(e) => setSession(e.target.value)}>
          <option value="">No sessions</option>
          {sessions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
        <button
          onClick={reset}
          className="rounded-xl px-5 py-3 font-display font-bold text-brand-blue hover:bg-indigo-50 transition-colors"
        >
          Reset
        </button>
      </div>

      {!subjectId ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-white py-24 text-center shadow-sm shadow-slate-200/60">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <Filter className="h-7 w-7 text-brand-blue" />
          </div>
          <p className="mt-5 font-display font-extrabold text-xl text-brand-navy">No Subject Selected</p>
          <p className="mt-1 text-slate-400">Please select a subject to view your performance dashboard.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-white py-24 text-center shadow-sm shadow-slate-200/60">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <TrendingUp className="h-7 w-7 text-brand-blue" />
          </div>
          <p className="mt-5 font-display font-extrabold text-xl text-brand-navy">No Papers Logged Yet</p>
          <p className="mt-1 text-slate-400">Log a past paper for this subject to see your analytics.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60 lg:col-span-2">
            <p className="font-display font-bold text-brand-navy">Score Trend</p>
            <p className="text-xs text-slate-400 mb-4">Performance Overview</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eef1fb" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#3355fb" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex gap-4">
              <div className="flex-1 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-400">Best Score</p>
                <p className="font-display font-extrabold text-2xl text-emerald-500">{bestScore(filtered)}%</p>
              </div>
              <div className="flex-1 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-400">Avg Score</p>
                <p className="font-display font-extrabold text-2xl text-brand-blue">{avgScore(filtered)}%</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
            <p className="font-display font-bold text-brand-navy mb-1">Recent Activity</p>
            <p className="text-xs text-slate-400 mb-4">Latest papers completed</p>
            <div className="space-y-3">
              {sortByDate(filtered)
                .slice(-6)
                .reverse()
                .map((p) => (
                  <div key={p.id} className="flex items-center justify-between border-b border-slate-50 pb-3 last:border-0">
                    <div>
                      <p className="font-semibold text-sm text-brand-navy">{paperLabel(subject, p)}</p>
                      <p className="text-[11px] text-slate-400">
                        {p.year} · {p.session} · {p.variant}
                      </p>
                    </div>
                    <span className="font-display font-bold text-brand-blue">
                      {p.mark}/{p.totalMarks}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
