import { Plus } from "lucide-react";
import clsx from "clsx";
import { monthGrid, toISO, WEEKDAY_LABELS } from "../../lib/dateUtils";
import { useAppData } from "../../context/AppDataContext";
import type { PlannerTask } from "../../lib/types";
import { PRIORITY_STYLES } from "./priority";

export default function MonthView({
  anchor,
  onDayAdd,
  onTaskClick,
}: {
  anchor: Date;
  onDayAdd: (date: Date) => void;
  onTaskClick: (task: PlannerTask) => void;
}) {
  const { tasks } = useAppData();
  const days = monthGrid(anchor);
  const todayISO = toISO(new Date());

  return (
    <div className="rounded-2xl bg-white shadow-sm shadow-slate-200/60 overflow-hidden">
      <div className="grid grid-cols-7 border-b border-slate-100">
        {WEEKDAY_LABELS.map((l) => (
          <div key={l} className="py-3 text-center text-xs font-bold tracking-wide text-slate-400">
            {l}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((d) => {
          const iso = toISO(d);
          const inMonth = d.getMonth() === anchor.getMonth();
          const isToday = iso === todayISO;
          const dayTasks = tasks.filter((t) => t.date === iso);
          return (
            <div
              key={iso}
              className={clsx(
                "group relative min-h-[110px] border-b border-r border-slate-50 p-2 transition-colors",
                !inMonth && "bg-slate-50/40",
                isToday && "bg-indigo-50/50"
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={clsx(
                    "font-display font-bold text-sm",
                    !inMonth ? "text-slate-300" : isToday ? "flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-white" : "text-brand-navy"
                  )}
                >
                  {d.getDate()}
                </span>
                <button
                  onClick={() => onDayAdd(d)}
                  className="flex h-6 w-6 scale-75 items-center justify-center rounded-full bg-indigo-100 text-brand-blue opacity-0 transition-all duration-150 group-hover:scale-100 group-hover:opacity-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-1.5 space-y-1">
                {dayTasks.slice(0, 3).map((t) => {
                  const style = PRIORITY_STYLES[t.priority];
                  return (
                    <button
                      key={t.id}
                      onClick={() => onTaskClick(t)}
                      className={`block w-full truncate rounded-md border ${style.border} ${style.bg} px-1.5 py-0.5 text-left text-[10px] font-bold ${style.text}`}
                    >
                      {t.title}
                    </button>
                  );
                })}
                {dayTasks.length > 3 && (
                  <p className="text-[10px] font-bold text-slate-400">+{dayTasks.length - 3} more</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
