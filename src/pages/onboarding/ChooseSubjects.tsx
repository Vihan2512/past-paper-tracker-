import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Plus, Search } from "lucide-react";
import { CATALOG_CATEGORIES, IGCSE_SUBJECT_CATALOG, type CatalogSubject } from "../../lib/igcseSubjects";
import { loadState, saveState } from "../../lib/storage";
import OnboardingShell from "../../components/onboarding/OnboardingShell";

export default function ChooseSubjects() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CatalogSubject[]>(() => loadState("onboardingDraft", [] as CatalogSubject[]));
  const [customOpen, setCustomOpen] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customCode, setCustomCode] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return IGCSE_SUBJECT_CATALOG;
    return IGCSE_SUBJECT_CATALOG.filter(
      (s) => s.name.toLowerCase().includes(q) || s.code.includes(q)
    );
  }, [query]);

  function toggle(subject: CatalogSubject) {
    setSelected((prev) =>
      prev.some((s) => s.code === subject.code)
        ? prev.filter((s) => s.code !== subject.code)
        : [...prev, subject]
    );
  }

  function addCustom() {
    if (!customName.trim()) return;
    const subject: CatalogSubject = {
      name: customName.trim(),
      code: customCode.trim() || "—",
      category: "Custom",
    };
    setSelected((prev) => [...prev, subject]);
    setCustomName("");
    setCustomCode("");
    setCustomOpen(false);
  }

  function next() {
    saveState("onboardingDraft", selected);
    navigate("/onboarding/papers");
  }

  return (
    <OnboardingShell
      step={1}
      title="Choose your IGCSE subjects"
      subtitle="Select every subject you're studying. Search to filter, or add a custom one if it's missing."
      footer={
        <>
          <p className="text-sm font-semibold text-slate-400">
            {selected.length} subject{selected.length === 1 ? "" : "s"} selected
          </p>
          <button
            onClick={next}
            disabled={selected.length === 0}
            className="rounded-full bg-brand-blue px-8 py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </>
      }
    >
      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search subjects..."
          className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-4 font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
        />
      </div>

      {selected.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {selected.map((s) => (
            <button
              key={s.code + s.name}
              onClick={() => toggle(s)}
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 font-display font-bold text-sm text-white"
            >
              {s.name}
              <span className="text-white/70">×</span>
            </button>
          ))}
        </div>
      )}

      {query.trim() ? (
        <SubjectGrid subjects={filtered} selected={selected} onToggle={toggle} />
      ) : (
        CATALOG_CATEGORIES.map((cat) => (
          <div key={cat} className="mb-7">
            <p className="mb-3 font-display font-bold text-sm uppercase tracking-wide text-slate-400">{cat}</p>
            <SubjectGrid
              subjects={IGCSE_SUBJECT_CATALOG.filter((s) => s.category === cat)}
              selected={selected}
              onToggle={toggle}
            />
          </div>
        ))
      )}

      <div className="mt-4">
        {customOpen ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="mb-3 font-display font-bold text-brand-navy">Add a custom subject</p>
            <div className="flex flex-wrap gap-3">
              <input
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Subject name"
                className="flex-1 min-w-[160px] rounded-xl border border-slate-200 px-4 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
              <input
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                placeholder="Syllabus code (optional)"
                className="w-48 rounded-xl border border-slate-200 px-4 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
              />
              <button
                onClick={addCustom}
                className="rounded-xl bg-brand-blue px-5 py-2.5 font-display font-bold text-white"
              >
                Add
              </button>
              <button
                onClick={() => setCustomOpen(false)}
                className="rounded-xl px-5 py-2.5 font-display font-bold text-slate-400"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setCustomOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-5 py-2.5 font-display font-bold text-sm text-slate-500 hover:border-brand-blue hover:text-brand-blue transition-colors"
          >
            <Plus className="h-4 w-4" /> Can't find your subject? Add it manually
          </button>
        )}
      </div>
    </OnboardingShell>
  );
}

function SubjectGrid({
  subjects,
  selected,
  onToggle,
}: {
  subjects: CatalogSubject[];
  selected: CatalogSubject[];
  onToggle: (s: CatalogSubject) => void;
}) {
  if (subjects.length === 0) {
    return <p className="text-sm text-slate-400">No subjects match your search.</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {subjects.map((s) => {
        const isSelected = selected.some((x) => x.code === s.code);
        return (
          <button
            key={s.code + s.name}
            onClick={() => onToggle(s)}
            className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3.5 text-left transition-colors ${
              isSelected ? "border-brand-blue bg-indigo-50" : "border-slate-100 bg-white hover:border-slate-200"
            }`}
          >
            <span>
              <span className="block font-bold text-sm text-brand-navy">{s.name}</span>
              <span className="block text-xs text-slate-400">{s.code}</span>
            </span>
            {isSelected && (
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue">
                <Check className="h-3.5 w-3.5 text-white" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
