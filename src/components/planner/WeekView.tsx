import clsx from "clsx";
import { addDays, HOURS, hourLabel, minutesFromMidnight, startOfWeek, toISO, WEEKDAY_LABELS } from "../../lib/dateUtils";
import { useAppData } from "../../context/AppDataContext";
import type { PlannerTask } from "../../lib/types";
import { PRIORITY_STYLES } from "./priority";

const ROW_H = 52;

export default function WeekView({
  anchor,
  onSlotClick,
  onTaskClick,
}: {
  anchor: Date;
  onSlotClick: (date: Date, startTime: string) => void;
  onTaskClick: (task: PlannerTask) => void;
}) {
  const { tasks } = useAppData();
  const sunday = startOfWeek(anchor);
  const days = Array.from({ length: 7 }).map((_, i) => addDays(sunday, i));
  const todayISO = toISO(new Date());

  return (
    <div className="rounded-2xl bg-white shadow-sm shadow-slate-200/60 overflow-hidden">
      <div className="grid grid-cols-[64px_repeat(7,1fr)] border-b border-slate-100">
        <div />
        {days.map((d) => {
          const iso = toISO(d);
          const isToday = iso === todayISO;
          return (
            <div key={iso} className={clsx("py-3 text-center", isToday && "bg-indigo-50/60")}>
              <p className="text-xs font-bold tracking-wide text-slate-400">{WEEKDAY_LABELS[d.getDay()]}</p>
              <p className={clsx("mx-auto mt-1 flex h-8 w-8 items-center justify-center rounded-full font-display font-extrabold text-lg", isToday ? "bg-brand-blue text-white" : "text-brand-navy")}>
                {d.getDate()}
              </p>
            </div>
          );
        })}
      </div>

      <div className="max-h-[560px] overflow-y-auto">
        {HOURS.map((h) => (
          <div key={h} className="grid grid-cols-[64px_repeat(7,1fr)] border-b border-slate-50" style={{ minHeight: ROW_H }}>
            <div className="pt-1.5 pr-2 text-right text-[11px] font-semibold text-slate-400">{hourLabel(h)}</div>
            {days.map((d) => {
              const iso = toISO(d);
              const dayTasks = tasks.filter(
                (t) => t.date === iso && Math.floor(minutesFromMidnight(t.startTime) / 60) === h
              );
              return (
                <div
                  key={iso}
                  className="group relative border-l border-slate-50 px-1 py-0.5 cursor-pointer hover:bg-indigo-50/30"
                  onClick={() => onSlotClick(d, `${String(h).padStart(2, "0")}:00`)}
                >
                  {dayTasks.map((t) => {
                    const style = PRIORITY_STYLES[t.priority];
                    return (
                      <button
                        key={t.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onTaskClick(t);
                        }}
                        className={`mb-0.5 block w-full truncate rounded-md border ${style.border} ${style.bg} px-1.5 py-1 text-left text-[10px] font-bold ${style.text}`}
                      >
                        {t.title}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
