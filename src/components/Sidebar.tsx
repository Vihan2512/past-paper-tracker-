import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  LayoutGrid,
  FileText,
  BookOpen,
  CalendarRange,
  Clock,
  CalendarDays,
  MessageSquare,
  CircleUserRound,
  LogOut,
} from "lucide-react";
import clsx from "clsx";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/app/performance", label: "Performance", icon: LayoutDashboard },
  { to: "/app/paper-tracker", label: "Paper Tracker", icon: LayoutGrid },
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
  const { account, logout } = useAuth();
  const initial = account?.name?.[0]?.toUpperCase() ?? account?.email?.[0]?.toUpperCase() ?? "U";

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
          Papertrail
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

      <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 mt-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue font-display font-bold text-white">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-brand-navy">{account?.name || "Your account"}</p>
          <p className="truncate text-xs text-slate-400">{account?.email}</p>
        </div>
        <button
          onClick={logout}
          aria-label="Log out"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-colors"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
