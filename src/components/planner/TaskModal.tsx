import { useState } from "react";
import { X, Calendar as CalendarIcon, Flag, Tag, BookOpen, Repeat } from "lucide-react";
import clsx from "clsx";
import { useAppData } from "../../context/AppDataContext";
import type { PlannerTask, TaskPriority, TaskRepeat, TaskType } from "../../lib/types";
import { toISO } from "../../lib/dateUtils";

const PRIORITIES: { label: TaskPriority; dot: string; active: string }[] = [
  { label: "High", dot: "bg-rose-500", active: "border-rose-500 bg-rose-50 text-rose-600" },
  { label: "Medium", dot: "bg-amber-400", active: "border-amber-500 bg-amber-500 text-white" },
  { label: "Low", dot: "bg-brand-blue", active: "border-brand-blue bg-white text-brand-blue" },
];

const TYPES: TaskType[] = ["Revision", "Exam", "Past Paper", "Assignment", "Mock Test", "Study", "Other"];
const REPEATS: TaskRepeat[] = ["Does not repeat", "Daily", "Weekly", "Monthly"];
const QUICK_TIMES = [
  { label: "Morning", start: "09:00" },
  { label: "Noon", start: "12:00" },
  { label: "Afternoon", start: "15:00" },
  { label: "Evening", start: "18:00" },
];

export default function TaskModal({
  defaultDate,
  defaultStart,
  onClose,
}: {
  defaultDate: Date;
  defaultStart?: string;
  onClose: () => void;
}) {
  const { addTask, subjects } = useAppData();
  const [title, setTitle] = useState("");
  const [allDay, setAllDay] = useState(false);
  const [date, setDate] = useState(toISO(defaultDate));
  const [start, setStart] = useState(defaultStart ?? "09:00");
  const [end, setEnd] = useState(defaultStart ?? "10:00");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [type, setType] = useState<TaskType>("Revision");
  const [subjectId, setSubjectId] = useState("");
  const [repeat, setRepeat] = useState<TaskRepeat>("Does not repeat");
  const [notes, setNotes] = useState("");

  function submit() {
    if (!title.trim() || !date) return;
    addTask({
      title,
      date,
      allDay,
      startTime: allDay ? "00:00" : start,
      endTime: allDay ? "23:59" : end,
      priority,
      type,
      subjectId: subjectId || null,
      repeat,
      notes,
    } satisfies Omit<PlannerTask, "id" | "completed">);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue">
            <CalendarIcon className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-display font-extrabold text-lg text-brand-navy">Add New Task</p>
            <p className="text-xs text-slate-400">Plan your study sessions</p>
          </div>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 text-slate-400 hover:bg-slate-50">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-brand-navy">What do you need to do? *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Physics Chapter 5 Revision"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="flex items-center gap-2 font-bold text-brand-navy">
                <CalendarIcon className="h-4 w-4 text-brand-blue" /> When?
              </p>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                <input type="checkbox" checked={allDay} onChange={(e) => setAllDay(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
                All day
              </label>
            </div>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
            <div className="mt-3 grid grid-cols-4 gap-2">
              {QUICK_TIMES.map((qt) => (
                <button
                  key={qt.label}
                  onClick={() => setStart(qt.start)}
                  className={clsx(
                    "rounded-xl border px-2 py-2 text-sm font-bold transition-colors",
                    start === qt.start ? "border-brand-blue bg-white text-brand-blue" : "border-slate-200 bg-white text-slate-500 hover:border-brand-blue/40"
                  )}
                >
                  {qt.label}
                </button>
              ))}
            </div>
            {!allDay && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-400">Start</label>
                  <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-semibold" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-400">End</label>
                  <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-semibold" />
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 flex items-center gap-2 font-bold text-brand-navy">
              <Flag className="h-4 w-4 text-brand-blue" /> Priority
            </p>
            <div className="grid grid-cols-3 gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setPriority(p.label)}
                  className={clsx(
                    "flex items-center justify-center gap-2 rounded-full border-2 px-3 py-2.5 font-display font-bold text-sm transition-colors",
                    priority === p.label ? p.active : "border-slate-200 text-slate-500"
                  )}
                >
                  <span className={clsx("h-2 w-2 rounded-full", p.dot)} /> {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-2 font-bold text-brand-navy">
              <Tag className="h-4 w-4 text-brand-blue" /> Type
            </p>
            <div className="grid grid-cols-3 gap-2">
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={clsx(
                    "rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors",
                    type === t ? "border-brand-blue bg-brand-blue text-white" : "border-slate-200 text-slate-600 hover:border-brand-blue/40"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-bold text-brand-navy">
                <BookOpen className="h-4 w-4 text-brand-blue" /> Subject
              </label>
              <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40">
                <option value="">None</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-bold text-brand-navy">
                <Repeat className="h-4 w-4 text-brand-blue" /> Repeat
              </label>
              <select value={repeat} onChange={(e) => setRepeat(e.target.value as TaskRepeat)} className="w-full rounded-xl border border-slate-200 px-3 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40">
                {REPEATS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-brand-navy">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional details..."
              rows={3}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 p-6">
          <button onClick={onClose} className="font-display font-bold text-slate-400">
            Cancel
          </button>
          <button
            onClick={submit}
            disabled={!title.trim()}
            className="rounded-full bg-brand-blue px-8 py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 disabled:opacity-40"
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  );
}
