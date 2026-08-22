import { CheckCircle2, MousePointer2 } from "lucide-react";

const linePath1 = "M0,55 C15,45 30,50 45,35 C60,20 75,15 90,8 C100,4 110,2 120,0";
const linePath2 = "M0,70 C15,60 30,55 45,58 C60,60 75,40 90,30 C100,25 110,15 120,10";
const linePath3 = "M0,80 C15,85 30,75 45,72 C60,70 75,75 90,68 C100,64 110,62 120,60";

export default function HeroPreviewCards() {
  return (
    <div className="relative mx-auto mt-16 h-[420px] max-w-3xl">
      {/* Syllabus card (far left) */}
      <div className="absolute left-0 top-16 w-56 -rotate-12 rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-xl backdrop-blur-sm">
        <p className="font-display font-bold text-brand-navy">Syllabus</p>
        <p className="text-xs text-slate-400 mb-3">Cambridge Biology (0610)</p>
        <div className="h-1.5 w-full rounded-full bg-slate-100 mb-4">
          <div className="h-1.5 w-2/3 rounded-full bg-brand-blue" />
        </div>
        <ul className="space-y-2 text-[11px] text-slate-500">
          {["Characteristics of living organisms", "Organization of the organism", "Movement in and out of cells"].map(
            (t, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                {t}
              </li>
            )
          )}
        </ul>
      </div>

      {/* Recent activity card */}
      <div className="absolute left-24 top-6 w-56 -rotate-6 rounded-2xl border border-slate-100 bg-white/95 p-5 shadow-xl backdrop-blur-sm">
        <p className="font-display font-bold text-brand-navy">Recent Activity</p>
        <p className="text-xs text-slate-400 mb-3">Latest papers completed</p>
        <div className="space-y-3 text-xs">
          {[
            ["Paper 2", "2025 · May/June · v21", "34/40"],
            ["Paper 6", "2014 · May/June · v61", "31/40"],
            ["Paper 4", "2024 · May/June · v41", "80/80"],
          ].map(([title, meta, score]) => (
            <div key={title} className="flex items-center justify-between border-b border-slate-50 pb-2 last:border-0">
              <div>
                <p className="font-semibold text-brand-navy">{title}</p>
                <p className="text-[10px] text-slate-400">{meta}</p>
              </div>
              <span className="font-bold text-brand-blue">{score}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Score trend - center, largest */}
      <div className="absolute left-1/2 top-0 w-72 -translate-x-1/2 rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl">
        <p className="font-display font-bold text-brand-navy">Score Trend</p>
        <p className="text-xs text-slate-400 mb-3">Performance Overview</p>
        <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500 mb-2">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-violet-500" /> Paper 2
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-teal-500" /> Paper 4
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-orange-400" /> Paper 6
          </span>
        </div>
        <div className="relative">
          <svg viewBox="0 0 120 90" className="w-full h-24">
            <path d={linePath1} fill="none" stroke="#8b5cf6" strokeWidth="2" />
            <path d={linePath2} fill="none" stroke="#14b8a6" strokeWidth="2" />
            <path d={linePath3} fill="none" stroke="#fb923c" strokeWidth="2" />
            <circle cx="70" cy="22" r="3" fill="#8b5cf6" />
            <circle cx="70" cy="32" r="3" fill="#14b8a6" />
          </svg>
          <div className="absolute -top-1 right-6 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-brand-blue shadow-md border border-slate-100">
            <MousePointer2 className="h-3 w-3" /> Click cards to switch
          </div>
          <div className="absolute right-2 top-9 w-24 rounded-lg border border-slate-100 bg-white p-2 text-[10px] shadow-lg">
            <p className="font-semibold text-slate-400 mb-1">15 Jun</p>
            <p className="flex justify-between">
              <span className="text-violet-500">Paper 2:</span> <b>49</b>
            </p>
            <p className="flex justify-between">
              <span className="text-teal-500">Paper 4:</span> <b>55</b>
            </p>
            <p className="flex justify-between">
              <span className="text-orange-400">Paper 6:</span> <b>35</b>
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <div className="flex-1 rounded-xl bg-slate-50 p-3">
            <p className="text-[10px] font-semibold text-slate-400">Best Score</p>
            <p className="font-display font-bold text-emerald-500">85%</p>
          </div>
          <div className="flex-1 rounded-xl bg-slate-50 p-3">
            <p className="text-[10px] font-semibold text-slate-400">Avg Score</p>
            <p className="font-display font-bold text-brand-blue">74%</p>
          </div>
        </div>
      </div>

      {/* Paper 2 donut */}
      <div className="absolute right-24 top-6 w-52 rotate-6 rounded-2xl border border-slate-100 bg-white/95 p-5 shadow-xl backdrop-blur-sm">
        <p className="font-display font-bold text-brand-navy">Paper 2</p>
        <p className="text-xs text-slate-400 mb-2">Multiple Choice</p>
        <div className="relative mx-auto h-24 w-24">
          <svg viewBox="0 0 36 36" className="h-24 w-24 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#eef1fb" strokeWidth="4" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#3355fb"
              strokeWidth="4"
              strokeDasharray="97"
              strokeDashoffset="13"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] text-slate-400">GOAL</span>
            <span className="font-display font-bold text-sm text-brand-navy">87%</span>
          </div>
        </div>
        <p className="mt-2 text-center font-display font-bold text-brand-navy">84%</p>
        <p className="text-center text-[10px] text-slate-400">AVG SCORE · Target: 85%</p>
      </div>

      {/* Paper completion */}
      <div className="absolute right-0 top-16 w-56 rotate-12 rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-xl backdrop-blur-sm">
        <p className="font-display font-bold text-brand-navy">Paper Completion</p>
        <p className="text-xs text-slate-400 mb-3">Progress by paper type</p>
        <div className="relative mx-auto h-28 w-28">
          <svg viewBox="0 0 36 36" className="h-28 w-28 -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#eef1fb" strokeWidth="5" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#ef3d6a"
              strokeWidth="5"
              strokeDasharray="30 70"
              strokeLinecap="round"
            />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#3355fb"
              strokeWidth="5"
              strokeDasharray="45 55"
              strokeDashoffset="-30"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display font-bold text-sm text-brand-navy">99%</span>
            <span className="text-[9px] text-slate-400">Total</span>
          </div>
        </div>
      </div>
    </div>
  );
}
