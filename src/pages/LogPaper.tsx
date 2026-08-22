import { useEffect, useMemo, useRef, useState } from "react";
import { FileText, Clock, BarChart3, Plus, Trash2 } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import QuickTips from "../components/QuickTips";
import Select from "../components/Select";
import type { WrongQuestion } from "../lib/types";
import { makeId } from "../lib/storage";
import { SESSIONS } from "../lib/paperUtils";

const VARIANTS = ["11", "12", "13", "21", "22", "23", "31", "32", "33", "41", "42", "43", "51", "52", "53", "61", "62", "63"];
const YEARS = Array.from({ length: 14 }).map((_, i) => new Date().getFullYear() + 1 - i);

export default function LogPaper() {
  const { subjects, addLoggedPaper } = useAppData();

  const [subjectId, setSubjectId] = useState("");
  const [paperId, setPaperId] = useState("");
  const [year, setYear] = useState("");
  const [session, setSession] = useState("");
  const [variant, setVariant] = useState("");

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [mode, setMode] = useState<"Manual" | "Timer">("Manual");
  const [mins, setMins] = useState("");
  const [secs, setSecs] = useState("");
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const [mark, setMark] = useState("");
  const [total, setTotal] = useState("");
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestion[]>([]);

  const subject = subjects.find((s) => s.id === subjectId);
  const pct = useMemo(() => {
    const m = parseFloat(mark);
    const t = parseFloat(total);
    if (!m && m !== 0) return null;
    if (!t) return null;
    return Math.round((m / t) * 100);
  }, [mark, total]);

  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = window.setInterval(() => setTimerSeconds((s) => s + 1), 1000);
    } else if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [timerRunning]);

  function stopTimer() {
    setTimerRunning(false);
    setMins(String(Math.floor(timerSeconds / 60)));
    setSecs(String(timerSeconds % 60));
  }

  function clearForm() {
    setSubjectId("");
    setPaperId("");
    setYear("");
    setSession("");
    setVariant("");
    setDate(new Date().toISOString().slice(0, 10));
    setMode("Manual");
    setMins("");
    setSecs("");
    setTimerSeconds(0);
    setTimerRunning(false);
    setMark("");
    setTotal("");
    setWrongQuestions([]);
  }

  function submit() {
    if (!subjectId || !paperId || !year || !session || !mark || !total) return;
    addLoggedPaper({
      subjectId,
      paperId,
      year: Number(year),
      session: session as (typeof SESSIONS)[number],
      variant,
      dateCompleted: date,
      mark: Number(mark),
      totalMarks: Number(total),
      timeTakenSeconds: mins || secs ? Number(mins || 0) * 60 + Number(secs || 0) : null,
      wrongQuestions,
    });
    clearForm();
  }

  return (
    <div>
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">Log Paper</h1>
      <p className="mt-2 text-slate-500 font-medium">Record a new past paper attempt to track your progress</p>

      <div className="mt-8">
        <QuickTips
          tips={[
            { bold: "Use the built-in timer", rest: "to time yourself while solving a paper, or enter the time manually" },
            { bold: "Track wrong questions", rest: "to identify areas that need more practice" },
            { bold: "Log papers regularly", rest: "to build a comprehensive record of your progress over time" },
          ]}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50">
                <FileText className="h-5 w-5 text-brand-blue" />
              </div>
              <p className="font-display font-extrabold text-lg text-brand-navy">Paper Details</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Subject"
                value={subjectId}
                onChange={(e) => {
                  setSubjectId(e.target.value);
                  setPaperId("");
                }}
              >
                <option value="">Select subject</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Select>
              <Select label="Paper Type" value={paperId} onChange={(e) => setPaperId(e.target.value)} disabled={!subject}>
                <option value="">Select paper type</option>
                {(subject?.papers ?? []).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </Select>
              <Select label="Year" value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="">Select year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </Select>
              <Select label="Session" value={session} onChange={(e) => setSession(e.target.value)}>
                <option value="">Select session</option>
                {SESSIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <Select label="Variant" value={variant} onChange={(e) => setVariant(e.target.value)}>
                <option value="">Select variant</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
                <BarChart3 className="h-5 w-5 text-emerald-500" />
              </div>
              <p className="font-display font-extrabold text-lg text-brand-navy">Results</p>
            </div>
            <div className="grid grid-cols-[1fr_1fr_auto] gap-4 items-end">
              <div>
                <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">YOUR MARK</label>
                <input
                  value={mark}
                  onChange={(e) => setMark(e.target.value)}
                  placeholder="e.g. 80"
                  type="number"
                  className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">TOTAL MARKS</label>
                <input
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                  placeholder="e.g. 100"
                  type="number"
                  className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                />
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 px-5 py-3 text-center">
                <p className="text-[10px] font-bold tracking-wide text-slate-400">PERCENTAGE</p>
                <p className="font-display font-extrabold text-lg text-brand-navy">{pct === null ? "–" : `${pct}%`}</p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <p className="font-bold text-brand-navy mb-3">Wrong Questions (Optional)</p>
              <div className="space-y-2 mb-3">
                {wrongQuestions.map((q) => (
                  <div key={q.id} className="flex items-center gap-2">
                    <input
                      value={q.question}
                      onChange={(e) =>
                        setWrongQuestions((prev) =>
                          prev.map((wq) => (wq.id === q.id ? { ...wq, question: e.target.value } : wq))
                        )
                      }
                      placeholder="e.g. Question 4b"
                      className="flex-1 rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5 font-medium text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                    />
                    <button
                      onClick={() => setWrongQuestions((prev) => prev.filter((wq) => wq.id !== q.id))}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setWrongQuestions((prev) => [...prev, { id: makeId(), question: "" }])}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 font-display font-bold text-sm text-brand-navy hover:border-brand-blue hover:text-brand-blue transition-colors"
              >
                <Plus className="h-4 w-4" /> Add Question
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50">
                <Clock className="h-5 w-5 text-brand-orange" />
              </div>
              <p className="font-display font-extrabold text-lg text-brand-navy">Time Tracking</p>
            </div>

            <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">DATE COMPLETED</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
              <label className="text-xs font-bold tracking-wide text-slate-600">
                TIME TAKEN
                <br />
                (OPTIONAL)
              </label>
              <div className="flex rounded-full bg-slate-100 p-1">
                {(["Manual", "Timer"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`rounded-full px-4 py-1.5 font-display font-bold text-sm transition-colors ${
                      mode === m ? "bg-brand-blue text-white shadow" : "text-slate-400"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {mode === "Manual" ? (
              <div className="mt-4 flex items-center gap-2">
                <input
                  value={mins}
                  onChange={(e) => setMins(e.target.value)}
                  placeholder="Mins"
                  type="number"
                  className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 text-center font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                />
                <span className="font-bold text-slate-300">:</span>
                <input
                  value={secs}
                  onChange={(e) => setSecs(e.target.value)}
                  placeholder="Secs"
                  type="number"
                  className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 text-center font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                />
              </div>
            ) : (
              <div className="mt-4 flex flex-col items-center gap-3 rounded-xl bg-slate-50 p-5">
                <p className="font-display font-extrabold text-3xl text-brand-navy tabular-nums">
                  {String(Math.floor(timerSeconds / 60)).padStart(2, "0")}:
                  {String(timerSeconds % 60).padStart(2, "0")}
                </p>
                <div className="flex gap-2">
                  {!timerRunning ? (
                    <button
                      onClick={() => setTimerRunning(true)}
                      className="rounded-full bg-brand-blue px-5 py-2 font-display font-bold text-sm text-white"
                    >
                      Start
                    </button>
                  ) : (
                    <button
                      onClick={stopTimer}
                      className="rounded-full bg-rose-500 px-5 py-2 font-display font-bold text-sm text-white"
                    >
                      Stop
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerSeconds(0);
                    }}
                    className="rounded-full border border-slate-200 px-5 py-2 font-display font-bold text-sm text-slate-500"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
            <p className="mt-2 text-xs text-slate-400">Enter manually or use the timer.</p>
          </div>

          <button
            onClick={submit}
            disabled={!subjectId || !paperId || !year || !session || !mark || !total}
            className="mt-6 w-full rounded-full bg-brand-blue py-4 font-display font-bold text-lg text-white shadow-lg shadow-brand-blue/30 hover:bg-brand-blue-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Log Paper
          </button>
          <button
            onClick={clearForm}
            className="mt-3 w-full text-center font-semibold text-slate-400 hover:text-slate-600 transition-colors"
          >
            Clear Form
          </button>
        </div>
      </div>
    </div>
  );
}
