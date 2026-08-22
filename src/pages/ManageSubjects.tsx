import { useState } from "react";
import { BookOpen, FileText, Plus, RefreshCw, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useAppData } from "../context/AppDataContext";
import type { Board, Level } from "../lib/types";

const BOARDS: Board[] = ["Cambridge", "Edexcel", "AQA"];
const LEVELS: Level[] = ["IGCSE", "GCSE", "International AS & A Level", "UK A Level"];

export default function ManageSubjects() {
  const { subjects, addSubject, removeSubject, updateSubjectPapers, updateSubjectSyllabusYears } = useAppData();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [editingYears, setEditingYears] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const papersSelected = subjects.reduce((sum, s) => sum + s.papers.filter((p) => p.selected).length, 0);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">Manage Subjects</h1>
          <p className="mt-2 text-slate-500 font-medium">Configure your subjects, papers, and target scores</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 hover:bg-brand-blue-dark transition-colors"
        >
          <Plus className="h-5 w-5" /> Add Subject
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
          <div>
            <p className="text-xs font-bold tracking-wide text-slate-400">TOTAL SUBJECTS</p>
            <p className="mt-1 font-display font-extrabold text-3xl text-brand-navy">{subjects.length}</p>
            <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-500">
              Active
            </span>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
            <BookOpen className="h-6 w-6 text-brand-blue" />
          </div>
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
          <div>
            <p className="text-xs font-bold tracking-wide text-slate-400">PAPERS SELECTED</p>
            <p className="mt-1 font-display font-extrabold text-3xl text-brand-navy">{papersSelected}</p>
            <p className="mt-2 text-xs font-semibold text-slate-400">Across all subjects</p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
            <FileText className="h-6 w-6 text-brand-blue" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {subjects.map((s) => {
          const isOpen = expanded === s.id;
          return (
            <div key={s.id} className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
                    <BookOpen className="h-5 w-5 text-brand-blue" />
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg text-brand-navy">{s.name}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-brand-blue">{s.code}</span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-500">{s.board}</span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-500">{s.level}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeSubject(s.id)}
                  className="text-slate-300 hover:text-rose-500 transition-colors"
                  aria-label="Remove subject"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {editingYears === s.id ? (
                  <YearEditor
                    start={s.syllabusStart}
                    end={s.syllabusEnd}
                    onSave={(start, end) => {
                      updateSubjectSyllabusYears(s.id, start, end);
                      setEditingYears(null);
                    }}
                    onCancel={() => setEditingYears(null)}
                  />
                ) : (
                  <>
                    <span className="font-semibold text-emerald-600">
                      Syllabus: {s.syllabusStart}-{s.syllabusEnd}
                    </span>
                    <button
                      onClick={() => setEditingYears(s.id)}
                      className="inline-flex items-center gap-1 font-display font-bold text-brand-blue hover:underline"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Change
                    </button>
                  </>
                )}
              </div>

              {s.examYears.length > 0 && (
                <p className="mt-2 text-xs font-semibold text-slate-400">
                  Exam years: {s.examYears.join(", ")}
                </p>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm text-slate-400 font-medium">Configure papers &amp; targets</span>
                <button
                  onClick={() => setExpanded(isOpen ? null : s.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 font-display font-bold text-sm transition-colors ${
                    isOpen ? "border border-brand-blue text-brand-blue" : "text-brand-blue hover:bg-indigo-50"
                  }`}
                >
                  {isOpen ? "Collapse" : "Manage Papers"}
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>

              {isOpen && (
                <div className="mt-4 overflow-hidden rounded-xl bg-slate-50">
                  <div className="grid grid-cols-2 px-4 py-2.5 text-xs font-bold tracking-wide text-slate-400">
                    <span>PAPER</span>
                    <span className="text-right">TARGET SCORE (%)</span>
                  </div>
                  {s.papers.map((p) => (
                    <div key={p.id} className="grid grid-cols-2 items-center border-t border-white px-4 py-3">
                      <label className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={p.selected}
                          onChange={(e) =>
                            updateSubjectPapers(
                              s.id,
                              s.papers.map((pp) =>
                                pp.id === p.id
                                  ? { ...pp, selected: e.target.checked, targetScore: e.target.checked ? pp.targetScore ?? 80 : null }
                                  : pp
                              )
                            )
                          }
                          className="h-5 w-5 rounded-md border-slate-300 text-brand-blue focus:ring-brand-blue/40"
                        />
                        <span>
                          <span className="block font-bold text-brand-navy">{p.label}</span>
                          <span className="block text-xs text-slate-400">{p.marks} marks</span>
                        </span>
                      </label>
                      <div className="text-right">
                        {p.selected ? (
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={p.targetScore ?? ""}
                            onChange={(e) =>
                              updateSubjectPapers(
                                s.id,
                                s.papers.map((pp) =>
                                  pp.id === p.id ? { ...pp, targetScore: Number(e.target.value) } : pp
                                )
                              )
                            }
                            className="w-20 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-right font-bold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                          />
                        ) : (
                          <span className="italic text-slate-400">Not taking</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {modalOpen && <AddSubjectModal onClose={() => setModalOpen(false)} onAdd={addSubject} />}
    </div>
  );
}

function YearEditor({
  start,
  end,
  onSave,
  onCancel,
}: {
  start: number;
  end: number;
  onSave: (start: number, end: number) => void;
  onCancel: () => void;
}) {
  const [s, setS] = useState(String(start));
  const [e, setE] = useState(String(end));
  return (
    <span className="flex items-center gap-1.5">
      <input
        value={s}
        onChange={(ev) => setS(ev.target.value)}
        className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-sm font-semibold"
      />
      –
      <input
        value={e}
        onChange={(ev) => setE(ev.target.value)}
        className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-sm font-semibold"
      />
      <button
        onClick={() => onSave(Number(s), Number(e))}
        className="font-display font-bold text-brand-blue"
      >
        Save
      </button>
      <button onClick={onCancel} className="text-slate-400">
        Cancel
      </button>
    </span>
  );
}

function AddSubjectModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (s: {
    name: string;
    code: string;
    board: Board;
    level: Level;
    syllabusStart: number;
    syllabusEnd: number;
    color: string;
  }) => void;
}) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [board, setBoard] = useState<Board>("Cambridge");
  const [level, setLevel] = useState<Level>("IGCSE");
  const year = new Date().getFullYear();

  function submit() {
    if (!name.trim()) return;
    onAdd({
      name,
      code,
      board,
      level,
      syllabusStart: year,
      syllabusEnd: year + 2,
      color: "#3355fb",
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-display font-extrabold text-xl text-brand-navy">Add Subject</p>
        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">SUBJECT NAME</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. History"
              className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">SYLLABUS CODE</label>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. 0470"
              className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">BOARD</label>
              <select
                value={board}
                onChange={(e) => setBoard(e.target.value as Board)}
                className="w-full rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              >
                {BOARDS.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">LEVEL</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as Level)}
                className="w-full rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              >
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="font-display font-bold text-slate-400 px-4 py-2.5">
            Cancel
          </button>
          <button
            onClick={submit}
            className="rounded-full bg-brand-blue px-6 py-2.5 font-display font-bold text-white shadow-lg shadow-brand-blue/30"
          >
            Add Subject
          </button>
        </div>
      </div>
    </div>
  );
}
