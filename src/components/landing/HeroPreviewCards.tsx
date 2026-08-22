import { useState } from "react";
import { CheckCircle2, MousePointer2 } from "lucide-react";

const linePath1 = "M0,55 C15,45 30,50 45,35 C60,20 75,15 90,8 C100,4 110,2 120,0";
const linePath2 = "M0,70 C15,60 30,55 45,58 C60,60 75,40 90,30 C100,25 110,15 120,10";
const linePath3 = "M0,80 C15,85 30,75 45,72 C60,70 75,75 90,68 C100,64 110,62 120,60";

type CardId = "syllabus" | "activity" | "trend" | "donut" | "completion";
type PaperId = "p2" | "p4" | "p6";

const CARD_META: Record<CardId, { rotate: number; centered?: boolean }> = {
  syllabus: { rotate: -12 },
  activity: { rotate: -6 },
  trend: { rotate: 0, centered: true },
  donut: { rotate: 6 },
  completion: { rotate: 12 },
};

const PAPER_STYLE: Record<PaperId, { dot: string; stroke: string; label: string }> = {
  p2: { dot: "bg-violet-500", stroke: "#8b5cf6", label: "Paper 2" },
  p4: { dot: "bg-teal-500", stroke: "#14b8a6", label: "Paper 4" },
  p6: { dot: "bg-orange-400", stroke: "#fb923c", label: "Paper 6" },
};

export default function HeroPreviewCards() {
  const [order, setOrder] = useState<CardId[]>(["syllabus", "activity", "trend", "donut", "completion"]);
  const [activePaper, setActivePaper] = useState<PaperId | null>(null);

  function bringToFront(id: CardId) {
    setOrder((prev) => [...prev.filter((x) => x !== id), id]);
  }

  function cardProps(id: CardId, extraClass: string) {
    const meta = CARD_META[id];
    const isFront = order[order.length - 1] === id;
    const z = order.indexOf(id) + 10;
    const transform = `${meta.centered ? "translateX(-50%) " : ""}rotate(${isFront ? 0 : meta.rotate}deg) scale(${
      isFront ? 1.06 : 1
    })`;
    return {
      onClick: () => bringToFront(id),
      style: { transform, zIndex: z },
      className: `absolute cursor-pointer select-none rounded-2xl border p-5 backdrop-blur-sm transition-[transform,box-shadow] duration-300 ease-out hover:ring-2 hover:ring-brand-blue/40 ${
        isFront ? "shadow-2xl border-brand-blue/30" : "shadow-xl border-slate-100"
      } ${extraClass}`,
    };
  }

  return (
    <div className="relative mx-auto mt-16 h-[420px] max-w-3xl">
      {/* Syllabus card (far left) */}
      <div {...cardProps("syllabus", "left-0 top-16 w-56 bg-white/90")}>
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
      <div {...cardProps("activity", "left-24 top-6 w-56 bg-white/95")}>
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

      {/* Score trend - center, largest, interactive legend */}
      <div {...cardProps("trend", "left-1/2 top-0 w-72 bg-white")}>
        <p className="font-display font-bold text-brand-navy">Score Trend</p>
        <p className="text-xs text-slate-400 mb-3">Performance Overview</p>
        <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500 mb-2">
          {(Object.keys(PAPER_STYLE) as PaperId[]).map((id) => (
            <button
              key={id}
              onClick={(e) => {
                e.stopPropagation();
                setActivePaper((prev) => (prev === id ? null : id));
              }}
              className={`flex items-center gap-1 rounded-full px-1.5 py-0.5 transition-colors ${
                activePaper === id ? "bg-slate-100 font-bold text-brand-navy" : "hover:bg-slate-50"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${PAPER_STYLE[id].dot}`} /> {PAPER_STYLE[id].label}
            </button>
          ))}
        </div>
        <div className="relative">
          <svg viewBox="0 0 120 90" className="w-full h-24">
            <path
              d={linePath1}
              fill="none"
              stroke={PAPER_STYLE.p2.stroke}
              strokeWidth={activePaper === "p2" || activePaper === null ? 2.5 : 1.5}
              opacity={activePaper === null || activePaper === "p2" ? 1 : 0.25}
            />
            <path
              d={linePath2}
              fill="none"
              stroke={PAPER_STYLE.p4.stroke}
              strokeWidth={activePaper === "p4" || activePaper === null ? 2.5 : 1.5}
              opacity={activePaper === null || activePaper === "p4" ? 1 : 0.25}
            />
            <path
              d={linePath3}
              fill="none"
              stroke={PAPER_STYLE.p6.stroke}
              strokeWidth={activePaper === "p6" || activePaper === null ? 2.5 : 1.5}
              opacity={activePaper === null || activePaper === "p6" ? 1 : 0.25}
            />
            <circle cx="70" cy="22" r="3" fill={PAPER_STYLE.p2.stroke} opacity={activePaper === null || activePaper === "p2" ? 1 : 0.25} />
            <circle cx="70" cy="32" r="3" fill={PAPER_STYLE.p4.stroke} opacity={activePaper === null || activePaper === "p4" ? 1 : 0.25} />
          </svg>
          <div className="absolute -top-1 right-6 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-brand-blue shadow-md border border-slate-100">
            <MousePointer2 className="h-3 w-3" /> Click to switch
          </div>
          <div className="absolute right-2 top-9 w-24 rounded-lg border border-slate-100 bg-white p-2 text-[10px] shadow-lg">
            <p className="font-semibold text-slate-400 mb-1">15 Jun</p>
            {(
              [
                ["p2", "Paper 2", 49],
                ["p4", "Paper 4", 55],
                ["p6", "Paper 6", 35],
              ] as [PaperId, string, number][]
            ).map(([id, label, val]) => (
              <p
                key={id}
                className={`flex justify-between transition-opacity ${
                  activePaper !== null && activePaper !== id ? "opacity-30" : ""
                } ${activePaper === id ? "font-bold" : ""}`}
              >
                <span style={{ color: PAPER_STYLE[id].stroke }}>{label}:</span> <b>{val}</b>
              </p>
            ))}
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
      <div {...cardProps("donut", "right-24 top-6 w-52 bg-white/95")}>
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
      <div {...cardProps("completion", "right-0 top-16 w-56 bg-white/90")}>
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
