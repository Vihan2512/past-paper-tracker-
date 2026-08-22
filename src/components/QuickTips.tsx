import { useState } from "react";
import { Lightbulb, X } from "lucide-react";

interface Tip {
  bold: string;
  rest: string;
}

export default function QuickTips({ tips }: { tips: Tip[] }) {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-indigo-50 border border-indigo-100 p-5 flex gap-4">
      <div className="shrink-0 h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center">
        <Lightbulb className="h-5 w-5 text-white" />
      </div>
      <div className="flex-1">
        <p className="font-bold text-brand-navy mb-1.5">Quick Tips</p>
        <ul className="space-y-1 text-sm text-slate-500">
          {tips.map((t, i) => (
            <li key={i}>
              <span className="font-semibold text-brand-blue">{t.bold}</span> {t.rest}
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={() => setOpen(false)}
        className="shrink-0 h-8 w-8 rounded-lg bg-white/70 hover:bg-white flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
