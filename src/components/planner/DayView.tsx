import { Plus } from "lucide-react";
import { HOURS, hourLabel, minutesFromMidnight, toISO } from "../../lib/dateUtils";
import { useAppData } from "../../context/AppDataContext";
import type { PlannerTask } from "../../lib/types";
import { PRIORITY_STYLES } from "./priority";

const ROW_H = 60;

export default function DayView({
  date,
  onSlotClick,
  onTaskClick,
}: {
  date: Date;
  onSlotClick: (startTime: string) => void;
  onTaskClick: (task: PlannerTask) => void;
}) {
  const { tasks, toggleTask } = useAppData();
  const iso = toISO(date);
  const dayTasks = tasks.filter((t) => t.date === iso);

  return (
    <div className="rounded-2xl bg-white shadow-sm shadow-slate-200/60 overflow-hidden">
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-brand-blue text-white">
            <span className="font-display font-extrabold text-lg leading-none">{date.getDate()}</span>
            <span className="text-[10px] font-bold">{date.toLocaleDateString(undefined, { weekday: "short" }).toUpperCase()}</span>
          </div>
          <div>
            <p className="font-display font-extrabold text-xl text-brand-navy">
              {date.toLocaleDateString(undefined, { weekday: "long" })}
            </p>
            <p className="text-sm text-slate-400">{date.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5">
          <span className="text-sm text-slate-400">Tasks today</span>
          <span className="font-display font-extrabold text-lg text-brand-navy">{dayTasks.length}</span>
        </div>
      </div>

      <div className="max-h-[560px] overflow-y-auto border-t border-slate-100">
        {HOURS.map((h) => {
          const slotTasks = dayTasks.filter((t) => Math.floor(minutesFromMidnight(t.startTime) / 60) === h);
          return (
            <div key={h} className="group flex border-b border-slate-50" style={{ minHeight: ROW_H }}>
              <div className="w-16 shrink-0 pt-2 text-right pr-3 text-xs font-semibold text-slate-400">{hourLabel(h)}</div>
              <div
                className="relative flex-1 border-l border-slate-50 py-1.5 pr-3 cursor-pointer"
                onClick={() => slotTasks.length === 0 && onSlotClick(`${String(h).padStart(2, "0")}:00`)}
              >
                {slotTasks.length === 0 && (
                  <div className="hidden h-full items-center justify-center rounded-lg border-2 border-dashed border-indigo-200 text-sm font-semibold text-brand-blue group-hover:flex">
                    <Plus className="h-4 w-4 mr-1" /> Add task
                  </div>
                )}
                {slotTasks.map((t) => {
                  const style = PRIORITY_STYLES[t.priority];
                  return (
                    <button
                      key={t.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onTaskClick(t);
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg border ${style.border} ${style.bg} px-3 py-2 text-left text-sm font-semibold ${style.text} ${t.completed ? "opacity-50 line-through" : ""}`}
                    >
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTask(t.id);
                        }}
                        className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`}
                      />
                      {t.title}
                      {!t.allDay && <span className="ml-auto text-xs font-normal">{t.startTime}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
