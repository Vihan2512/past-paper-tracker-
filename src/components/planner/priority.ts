import type { TaskPriority } from "../../lib/types";

export const PRIORITY_STYLES: Record<TaskPriority, { bg: string; border: string; text: string; dot: string }> = {
  High: { bg: "bg-rose-50", border: "border-rose-300", text: "text-rose-600", dot: "bg-rose-500" },
  Medium: { bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-700", dot: "bg-amber-400" },
  Low: { bg: "bg-indigo-50", border: "border-brand-blue/40", text: "text-brand-blue", dot: "bg-brand-blue" },
};
