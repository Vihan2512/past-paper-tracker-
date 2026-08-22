import { useState } from "react";
import { FileText } from "lucide-react";
import { getSyllabusFor, useAppData } from "../context/AppDataContext";
import SyllabusTopicRow from "../components/SyllabusTopicRow";

export default function Syllabus() {
  const { subjects, syllabus, toggleTopic } = useAppData();
  const [subjectId, setSubjectId] = useState("");
  const subject = subjects.find((s) => s.id === subjectId);
  const topics = subject ? getSyllabusFor(syllabus, subject.id) : [];

  const completedCount = topics.filter((t) => t.completed).length;
  const pct = topics.length ? Math.round((completedCount / topics.length) * 100) : 0;

  return (
    <div>
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">Syllabus Progress</h1>
      <p className="mt-2 text-slate-500 font-medium">Track your progress through your selected subjects</p>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
        <label className="mb-2 block text-xs font-bold tracking-wide text-slate-400">SELECT SUBJECT</label>
        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          className="w-full rounded-xl border-2 border-slate-100 focus:border-brand-blue px-4 py-3.5 font-display font-bold text-brand-navy focus:outline-none transition-colors"
        >
          <option value="">Choose a subject...</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.board} {s.level} {s.name} ({s.code}) - {s.syllabusStart}-{s.syllabusEnd}
            </option>
          ))}
        </select>

        {!subject ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
              <FileText className="h-7 w-7 text-brand-blue" />
            </div>
            <p className="mt-5 font-display font-extrabold text-xl text-brand-navy">Select a Subject</p>
            <p className="mt-1 text-slate-400">Choose a subject from the dropdown above to view your progress</p>
          </div>
        ) : (
          <div className="mt-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-5">
              <div>
                <p className="font-display font-extrabold text-xl text-brand-navy">{subject.name} Progress</p>
                <p className="text-sm text-slate-400">
                  {completedCount} of {topics.length} topics completed
                </p>
              </div>
              <div className="text-right">
                <p className="font-display font-extrabold text-3xl text-brand-blue">{pct}%</p>
                <p className="text-xs font-bold tracking-wide text-slate-400">COMPLETE</p>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 mb-6">
              <div
                className="h-2 rounded-full bg-brand-blue transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="space-y-3">
              {topics.map((topic) => (
                <SyllabusTopicRow
                  key={topic.id}
                  topic={topic}
                  depth={0}
                  onToggle={(id) => toggleTopic(subject.id, id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
