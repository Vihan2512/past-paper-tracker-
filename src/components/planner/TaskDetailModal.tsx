import { CheckCircle2, Circle, Trash2, X } from "lucide-react";
import { useAppData } from "../../context/AppDataContext";
import type { PlannerTask } from "../../lib/types";
import { PRIORITY_STYLES } from "./priority";

export default function TaskDetailModal({ task, onClose }: { task: PlannerTask; onClose: () => void }) {
  const { subjects, toggleTask, removeTask } = useAppData();
  const style = PRIORITY_STYLES[task.priority];
  const subject = subjects.find((s) => s.id === task.subjectId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <span className={`inline-flex items-center gap-1.5 rounded-full border ${style.border} ${style.bg} px-3 py-1 text-xs font-bold ${style.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} /> {task.priority} priority
          </span>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className={`mt-4 font-display font-extrabold text-xl text-brand-navy ${task.completed ? "line-through opacity-50" : ""}`}>
          {task.title}
        </p>
        <p className="mt-1 text-sm text-slate-400">
          {new Date(task.date).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
          {!task.allDay && ` · ${task.startTime} – ${task.endTime}`}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-500">{task.type}</span>
          {subject && <span className="rounded-full bg-indigo-50 px-3 py-1 text-brand-blue">{subject.name}</span>}
          {task.repeat !== "Does not repeat" && <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-500">{task.repeat}</span>}
        </div>
        {task.notes && <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">{task.notes}</p>}

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => toggleTask(task.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-blue py-3 font-display font-bold text-white"
          >
            {task.completed ? <Circle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
            {task.completed ? "Mark Incomplete" : "Mark Complete"}
          </button>
          <button
            onClick={() => {
              removeTask(task.id);
              onClose();
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
