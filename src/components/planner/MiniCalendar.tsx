import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import clsx from "clsx";
import { addMonths, startOfMonth, toISO } from "../../lib/dateUtils";

const MINI_LABELS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

function mondayFirstGrid(anchor: Date) {
  const first = startOfMonth(anchor);
  const weekday = (first.getDay() + 6) % 7; // 0 = Monday
  const start = new Date(first);
  start.setDate(first.getDate() - weekday);
  return Array.from({ length: 42 }).map((_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export default function MiniCalendar({
  anchor,
  setAnchor,
  selected,
  onSelect,
}: {
  anchor: Date;
  setAnchor: (d: Date) => void;
  selected: Date;
  onSelect: (d: Date) => void;
}) {
  const days = mondayFirstGrid(anchor);
  const todayISO = toISO(new Date());
  const selectedISO = toISO(selected);

  return (
    <div className="rounded-2xl bg-brand-navy p-5 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue">
            <CalendarIcon className="h-4.5 w-4.5" />
          </div>
          <div>
            <p className="font-display font-extrabold leading-tight">
              {anchor.toLocaleDateString(undefined, { month: "long" })}
            </p>
            <p className="text-xs text-white/50">{anchor.getFullYear()}</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setAnchor(addMonths(anchor, -1))}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setAnchor(addMonths(anchor, 1))}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-y-2 text-center">
        {MINI_LABELS.map((l) => (
          <span key={l} className="text-[11px] font-bold text-white/40">
            {l}
          </span>
        ))}
        {days.map((d) => {
          const inMonth = d.getMonth() === anchor.getMonth();
          const iso = toISO(d);
          return (
            <button
              key={iso}
              onClick={() => onSelect(d)}
              className={clsx(
                "mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                !inMonth && "text-white/20",
                inMonth && iso !== selectedISO && iso !== todayISO && "text-white/80 hover:bg-white/10",
                iso === todayISO && iso !== selectedISO && "text-brand-blue font-bold ring-1 ring-brand-blue/60",
                iso === selectedISO && "bg-white text-brand-navy"
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
