import { Outlet } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-brand-bg">
      <Sidebar />

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/30" onClick={() => setMobileOpen(false)}>
          <div className="w-72 h-full" onClick={(e) => e.stopPropagation()}>
            <Sidebar mobile onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="lg:hidden flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display font-bold text-brand-navy">PastPaperTracker</span>
          <div className="w-10" />
        </div>
        <main className="flex-1 min-w-0 p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
