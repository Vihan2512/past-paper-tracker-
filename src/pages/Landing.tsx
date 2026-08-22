import { Link } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Calendar,
  Clock3,
  CheckCircle2,
  Trophy,
} from "lucide-react";
import HeroPreviewCards from "../components/landing/HeroPreviewCards";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it Works" },
  { href: "#pricing", label: "Pricing" },
];

export default function Landing() {
  return (
    <div className="bg-white">
      <header className="sticky top-0 z-30 border-b border-slate-100/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/jellyfish.svg" alt="" className="h-10 w-10" />
            <span className="font-display font-extrabold text-xl text-brand-navy tracking-tight">
              PastpaperTracker
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-10 font-display font-bold text-brand-navy">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-brand-blue transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <Link
            to="/app/performance"
            className="rounded-full bg-brand-blue px-6 py-2.5 font-display font-bold text-white shadow-lg shadow-brand-blue/30 hover:bg-brand-blue-dark transition-colors"
          >
            Login
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section
        id="features"
        className="relative overflow-hidden px-6 pt-20 pb-8 text-center"
        style={{
          backgroundImage:
            "linear-gradient(#e7ebf7 1px, transparent 1px), linear-gradient(90deg, #e7ebf7 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          backgroundPosition: "center",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-white/10 to-white" />
        <div className="relative mx-auto max-w-4xl">
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl leading-[1.05] text-brand-navy">
            Track Your{" "}
            <span className="relative inline-block text-brand-blue">
              Progress
              <svg
                viewBox="0 0 200 14"
                className="absolute -bottom-2 left-0 w-full text-brand-orange"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8c40-8 156-8 196 2"
                  stroke="currentColor"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            and{" "}
            <span className="relative inline-block text-brand-orange">
              Ace
              <svg
                viewBox="0 0 90 14"
                className="absolute -bottom-2 left-0 w-full text-brand-blue"
                preserveAspectRatio="none"
              >
                <path d="M2 3c25 10 60 10 86 0" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            Exams
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-500">
            All-in-one analytics platform for IGCSE, GCSE, International AS &amp; A Levels
            and UK A Levels. Track past papers, analyze performance, and improve grades
            across Cambridge, Edexcel &amp; AQA.
          </p>
          <Link
            to="/app/performance"
            className="mt-9 inline-block rounded-full bg-brand-blue px-10 py-4 font-display font-bold text-lg text-white shadow-xl shadow-brand-blue/30 hover:bg-brand-blue-dark transition-colors"
          >
            Get Started
          </Link>
        </div>

        <div className="relative">
          <HeroPreviewCards />
        </div>
      </section>

      {/* STUDY SMARTER */}
      <section className="relative bg-gradient-to-br from-rose-50 via-orange-50/60 to-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-brand-navy">
              Stop Studying Harder.
              <span className="text-brand-blue">Study Smarter.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-500 font-medium">
              Ditch the messy spreadsheets. Get the all-in-one toolkit designed to turn
              your effort into top grades.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:grid-rows-2">
            {/* Analytics - yellow, spans both rows */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-brand-navy bg-brand-yellow p-8 lg:row-span-2 min-h-[420px]">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-brand-navy bg-white px-4 py-1.5 font-display font-bold text-sm text-brand-navy">
                <TrendingUp className="h-4 w-4" /> Analytics
              </span>
              <h3 className="font-display font-extrabold text-3xl text-brand-navy mt-6 leading-tight">
                Stop Guessing. Start Improving.
              </h3>
              <p className="mt-4 max-w-xs font-semibold text-brand-navy/70">
                Don't just track your grades understand them. Instantly spot your weak
                papers and focus your revision where it actually counts.
              </p>
              <div className="absolute -bottom-10 -right-10 flex h-56 w-56 items-center justify-center rounded-full border-4 border-dashed border-brand-navy/30 bg-white">
                <Trophy className="h-20 w-20 text-brand-yellow" strokeWidth={2.2} fill="none" stroke="#0f1a3c" />
              </div>
            </div>

            {/* Planner - blue */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-brand-navy bg-brand-blue p-8 text-white">
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-4 py-1.5 font-display font-bold text-sm">
                  Planner
                </span>
                <Calendar className="h-7 w-7 text-white/70" />
              </div>
              <h3 className="font-display font-extrabold text-2xl mt-6">Organize Success</h3>
              <p className="mt-1 font-semibold text-white/80">Drag, drop, and plan revision.</p>
              <div className="mt-6 rounded-2xl bg-white p-4">
                <div className="flex gap-1.5 mb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                </div>
                <div className="h-2 w-4/5 rounded-full bg-slate-100 mb-2" />
                <div className="h-2 w-3/5 rounded-full bg-slate-100" />
              </div>
            </div>

            {/* Logging - teal */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-brand-navy bg-brand-teal p-8 text-white">
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-4 py-1.5 font-display font-bold text-sm">
                  Logging
                </span>
                <Clock3 className="h-7 w-7 text-white/70" />
              </div>
              <h3 className="font-display font-extrabold text-2xl mt-6">Ditch the Spreadsheets.</h3>
              <p className="mt-1 font-semibold text-white/80">
                Log your past papers in under 30 seconds. Less admin, more studying.
              </p>
              <div className="mt-6 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-display font-bold text-brand-navy">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                Paper 4 Logged!
              </div>
            </div>
          </div>

          {/* Conquer every topic - pink, full width */}
          <div className="mt-6 grid gap-8 rounded-3xl border-2 border-brand-navy bg-brand-pink p-8 text-white lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="font-display font-extrabold text-3xl">Conquer Every Topic</h3>
              <p className="mt-3 max-w-md font-semibold text-white/85">
                Track your subjects topic-by-topic. Fill the bars to 100% and walk into
                the exam hall with total confidence.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {["Algebra", "Sets", "Transformations"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/40 bg-white/10 px-5 py-2 font-display font-bold text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white p-6 text-brand-navy">
              {[
                ["DIFFERENTIATION", 85, "bg-rose-400"],
                ["INTEGRATION", 42, "bg-amber-400"],
                ["VECTORS", 90, "bg-emerald-400"],
              ].map(([label, pct, color]) => (
                <div key={label as string} className="mb-4 last:mb-0">
                  <div className="flex justify-between text-xs font-bold tracking-wide">
                    <span>{label}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full rounded-full border border-slate-200 bg-slate-50">
                    <div
                      className={`h-2.5 rounded-full ${color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-6 py-24 text-center">
        <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 font-display font-bold text-xs tracking-wide text-brand-blue">
          SIMPLE PROCESS
        </span>
        <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl text-brand-navy">
          How It <span className="text-brand-blue">Works</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-slate-500 font-medium">
          Three simple steps to transform your grades.
        </p>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-16 sm:grid-cols-3 sm:gap-6">
          {[
            { icon: Clock3, color: "text-emerald-500", n: 1, title: "Log Your Papers", desc: "Enter your past paper marks in seconds. No complex spreadsheets, just quick entry." },
            { icon: TrendingUp, color: "text-brand-blue", n: 2, title: "Spot Weaknesses", desc: "Our analytics instantly help you highlight which papers need more attention before the exam." },
            { icon: Trophy, color: "text-brand-pink", n: 3, title: "Ace the Exam", desc: "Focus your revision where it counts and walk into the exam hall with confidence." },
          ].map((step, i) => (
            <div key={step.n} className="relative flex flex-col items-center">
              {i < 2 && (
                <div className="absolute left-[calc(50%+40px)] top-9 hidden h-0.5 w-[calc(100%-8px)] bg-slate-200 sm:block" />
              )}
              <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-2xl border-2 border-brand-navy bg-white">
                <step.icon className={`h-8 w-8 ${step.color}`} strokeWidth={2.2} />
                <span className="absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-white">
                  {step.n}
                </span>
              </div>
              <h3 className="mt-5 font-display font-extrabold text-xl text-brand-navy">{step.title}</h3>
              <p className="mt-2 max-w-[240px] text-sm text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>

        <Link
          to="/app/performance"
          className="mt-16 inline-flex items-center gap-2 rounded-full bg-brand-blue px-9 py-4 font-display font-bold text-lg text-white shadow-xl shadow-brand-blue/30 hover:bg-brand-blue-dark transition-colors"
        >
          Start Tracking Now <ArrowRight className="h-5 w-5" />
        </Link>
      </section>

      <footer className="border-t border-slate-100 px-6 py-8 text-center text-sm text-slate-400" id="pricing">
        © {new Date().getFullYear()} PastpaperTracker. All rights reserved.
      </footer>
    </div>
  );
}
