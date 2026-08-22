import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import clsx from "clsx";
import type { SyllabusTopic } from "../lib/types";

export default function SyllabusTopicRow({
  topic,
  depth,
  onToggle,
}: {
  topic: SyllabusTopic;
  depth: number;
  onToggle: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = !!topic.children?.length;

  return (
    <div className={clsx(depth === 0 && "rounded-xl overflow-hidden border border-slate-100")}>
      <div
        className={clsx(
          "flex items-center gap-3 px-4 py-3.5 cursor-pointer transition-colors",
          depth === 0 ? "bg-slate-50 hover:bg-slate-100" : "border border-slate-100 rounded-xl bg-white hover:border-brand-blue/40 mb-2"
        )}
        style={depth > 0 ? { marginLeft: depth * 24 } : undefined}
        onClick={() => hasChildren && setOpen((o) => !o)}
      >
        <input
          type="checkbox"
          checked={topic.completed}
          onClick={(e) => e.stopPropagation()}
          onChange={() => onToggle(topic.id)}
          className="h-5 w-5 shrink-0 rounded-md border-slate-300 text-brand-blue focus:ring-brand-blue/40"
        />
        <span className={clsx("flex-1 font-semibold", depth === 0 ? "text-brand-navy" : "text-brand-navy/90")}>
          {topic.code}. {topic.title}
        </span>
        {hasChildren &&
          (open ? (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronRight className="h-4 w-4 text-slate-400" />
          ))}
      </div>

      {hasChildren && open && (
        <div className={clsx(depth === 0 ? "bg-white p-3 space-y-2" : "space-y-2")}>
          {topic.children!.map((child) => (
            <SyllabusTopicRow key={child.id} topic={child} depth={depth + 1} onToggle={onToggle} />
          ))}
        </div>
      )}
    </div>
  );
}
