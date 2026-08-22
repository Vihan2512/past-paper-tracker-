import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

export default function Select({ label, children, className = "", ...rest }: Props) {
  return (
    <div className="flex-1 min-w-[170px]">
      <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">
        {label.toUpperCase()}
      </label>
      <div className="relative">
        <select
          {...rest}
          className={`w-full appearance-none rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 pr-9 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40 ${className}`}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      </div>
    </div>
  );
}
