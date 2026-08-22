import { useState } from "react";
import { Calendar as CalendarIcon, CalendarDays, CalendarRange, ChevronLeft, ChevronRight, Clock3, Plus } from "lucide-react";
import clsx from "clsx";
import { useAppData } from "../context/AppDataContext";
import QuickTips from "../components/QuickTips";
import MiniCalendar from "../components/planner/MiniCalendar";
import DayView from "../components/planner/DayView";
import WeekView from "../components/planner/WeekView";
import MonthView from "../components/planner/MonthView";
import TaskModal from "../components/planner/TaskModal";
import TaskDetailModal from "../components/planner/TaskDetailModal";
import { PRIORITY_STYLES } from "../components/planner/priority";
import { addDays, addMonths, toISO } from "../lib/dateUtils";
import type { PlannerTask, TaskPriority } from "../lib/types";

type View = "Day" | "Week" | "Month";

export default function Planner() {
  const { tasks } = useAppData();
  const [view, setView] = useState<View>("Week");
  const [selected, setSelected] = useState(new Date());
  const [anchor, setAnchor] = useState(new Date());
  const [modal, setModal] = useState<{ date: Date; time?: string } | null>(null);
  const [detailTask, setDetailTask] = useState<PlannerTask | null>(null);

  function selectDate(d: Date) {
    setSelected(d);
    setAnchor(d);
  }

  function goToday() {
    selectDate(new Date());
  }

  function step(dir: 1 | -1) {
    if (view === "Day") selectDate(addDays(selected, dir));
    else if (view === "Week") selectDate(addDays(selected, dir * 7));
    else setAnchor(addMonths(anchor, dir));
  }

  const upcoming = tasks
    .filter((t) => t.date >= toISO(new Date()) && !t.completed)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
    .slice(0, 6);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue text-white">
            <CalendarIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy">
              {anchor.toLocaleDateString(undefined, { month: "long" })}, {anchor.getFullYear()}
            </p>
            <p className="text-sm text-slate-400">
              {selected.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => step(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:border-brand-blue hover:text-brand-blue">
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>
          <button onClick={() => step(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:border-brand-blue hover:text-brand-blue">
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1 rounded-full border border-slate-200 bg-white p-1">
          {([
            ["Day", Clock3],
            ["Week", CalendarRange],
            ["Month", CalendarDays],
          ] as const).map(([label, Icon]) => (
            <button
              key={label}
              onClick={() => setView(label)}
              className={clsx(
                "flex items-center gap-2 rounded-full px-5 py-2.5 font-display font-bold text-sm transition-colors",
                view === label ? "bg-brand-blue text-white shadow" : "text-slate-500 hover:text-brand-navy"
              )}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <button onClick={goToday} className="rounded-full border border-slate-200 bg-white px-5 py-3 font-display font-bold text-brand-blue hover:bg-indigo-50">
            Today
          </button>
          <button
            onClick={() => setModal({ date: selected })}
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 hover:bg-brand-blue-dark"
          >
            <Plus className="h-4.5 w-4.5" /> Add Task
          </button>
        </div>
      </div>

      <div className="mt-6">
        <QuickTips
          tips={[
            { bold: "Click on a task", rest: "to view details, edit, or mark it complete" },
            { bold: "Click on an empty time slot", rest: "to quickly add a task at that time" },
            { bold: "Set tasks to repeat", rest: "daily, weekly, or monthly for recurring events" },
          ]}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-6">
          <MiniCalendar anchor={anchor} setAnchor={setAnchor} selected={selected} onSelect={selectDate} />

          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
            <div className="flex items-center justify-between mb-4">
              <p className="font-display font-extrabold text-brand-navy">Upcoming Tasks</p>
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-indigo-50 px-2 text-xs font-bold text-brand-blue">
                {upcoming.length}
              </span>
            </div>
            {upcoming.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-50">
                  <CalendarIcon className="h-6 w-6 text-slate-300" />
                </div>
                <p className="mt-3 font-semibold text-slate-400">No upcoming tasks</p>
                <p className="text-xs text-slate-300">Click "Add Task" to get started</p>
              </div>
            ) : (
              <div className="space-y-2">
                {upcoming.map((t) => {
                  const style = PRIORITY_STYLES[t.priority];
                  return (
                    <button
                      key={t.id}
                      onClick={() => setDetailTask(t)}
                      className={`flex w-full items-center gap-2 rounded-xl border ${style.border} ${style.bg} px-3 py-2.5 text-left`}
                    >
                      <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
                      <span className="flex-1 truncate text-sm font-semibold text-brand-navy">{t.title}</span>
                      <span className="text-xs text-slate-400 shrink-0">{new Date(t.date).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
            <p className="font-display font-extrabold text-brand-navy mb-4">Priority Legend</p>
            <div className="space-y-2.5">
              {(["High", "Medium", "Low"] as TaskPriority[]).map((p) => {
                const style = PRIORITY_STYLES[p];
                return (
                  <div key={p} className={`flex items-center gap-2.5 rounded-xl border ${style.border} ${style.bg} px-4 py-2.5 font-display font-bold ${style.text}`}>
                    <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                    {p} Priority
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          {view === "Day" && (
            <DayView date={selected} onSlotClick={(time) => setModal({ date: selected, time })} onTaskClick={setDetailTask} />
          )}
          {view === "Week" && (
            <WeekView anchor={selected} onSlotClick={(d, time) => setModal({ date: d, time })} onTaskClick={setDetailTask} />
          )}
          {view === "Month" && (
            <MonthView anchor={anchor} onDayAdd={(d) => setModal({ date: d })} onTaskClick={setDetailTask} />
          )}
        </div>
      </div>

      {modal && <TaskModal defaultDate={modal.date} defaultStart={modal.time} onClose={() => setModal(null)} />}
      {detailTask && <TaskDetailModal task={detailTask} onClose={() => setDetailTask(null)} />}
    </div>
  );
}
