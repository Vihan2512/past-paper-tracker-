import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  CalendarRange,
  Clock,
  CalendarDays,
  MessageSquare,
  CircleUserRound,
  Clock as TrialClock,
} from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { to: "/app/performance", label: "Performance", icon: LayoutDashboard },
  { to: "/app/log-paper", label: "Log Past Paper", icon: FileText },
  { to: "/app/subjects", label: "Manage Subjects", icon: BookOpen },
  { to: "/app/syllabus", label: "Syllabus", icon: CalendarRange },
  { to: "/app/history", label: "History", icon: Clock },
  { to: "/app/planner", label: "Planner", icon: CalendarDays },
  { to: "/app/feedback", label: "Feedback", icon: MessageSquare },
  { to: "/app/profile", label: "Profile", icon: CircleUserRound },
];

export default function Sidebar({
  mobile = false,
  onClose,
}: {
  mobile?: boolean;
  onClose?: () => void;
}) {
  return (
    <aside
      className={clsx(
        "shrink-0 flex-col bg-white p-5 shadow-sm shadow-slate-200/60",
        mobile ? "flex w-72 h-full rounded-r-3xl" : "hidden lg:flex w-72 rounded-3xl m-4 mr-0"
      )}
    >
      <NavLink
        to="/app/performance"
        onClick={onClose}
        className="flex items-center gap-2.5 px-2 py-2 mb-4"
      >
        <img src="/jellyfish.svg" alt="" className="h-9 w-9" />
        <span className="font-display font-bold text-lg text-brand-navy tracking-tight">
          PastPaperTracker
        </span>
      </NavLink>

      <nav className="flex flex-col gap-1.5 flex-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold text-[15px] transition-colors",
                isActive
                  ? "bg-brand-blue text-white shadow-sm shadow-brand-blue/30"
                  : "text-slate-400 hover:bg-slate-50 hover:text-brand-navy"
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={2.25} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="relative overflow-hidden rounded-2xl bg-brand-blue p-4 text-white mt-4">
        <div className="absolute -right-4 -bottom-6 h-20 w-20 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-2 font-bold text-sm">
          <TrialClock className="h-4 w-4" />
          7-Day Free Trial
        </div>
        <p className="relative text-xs text-white/80 mt-1">Log a paper to start your trial</p>
      </div>
    </aside>
  );
}
