import { CheckCircle2, FileText, FileX, Plus, SquareArrowOutUpRight, X } from "lucide-react";
import type { GridColumn, GridSession } from "../../lib/pastPapersGrid";
import type { PaperDocumentLinks } from "../../lib/paperDocuments";

export default function PaperCellModal({
  subjectName,
  column,
  session,
  year,
  documents,
  onClose,
  onLog,
}: {
  subjectName: string;
  column: GridColumn;
  session: GridSession;
  year: number;
  documents?: PaperDocumentLinks;
  onClose: () => void;
  onLog: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="w-full max-w-sm rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <p className="font-display font-extrabold text-lg text-brand-navy">
              {subjectName} · {column.shortLabel}
            </p>
            <p className="text-sm text-slate-400">
              {session} {year}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2 px-6">
          {documents?.qp ? (
            <a
              href={documents.qp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-left transition-colors hover:border-rose-200 hover:bg-rose-50"
            >
              <FileText className="h-5 w-5 shrink-0 text-rose-500" />
              <span className="flex-1 font-semibold text-brand-navy">Question Paper</span>
              <SquareArrowOutUpRight className="h-4 w-4 shrink-0 text-slate-300" />
            </a>
          ) : (
            <div className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 opacity-50">
              <FileX className="h-5 w-5 shrink-0 text-slate-400" />
              <span className="flex-1 font-semibold text-slate-400">Question Paper not available</span>
            </div>
          )}
          {documents?.ms ? (
            <a
              href={documents.ms}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-left transition-colors hover:border-emerald-200 hover:bg-emerald-50"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
              <span className="flex-1 font-semibold text-brand-navy">Mark Scheme</span>
              <SquareArrowOutUpRight className="h-4 w-4 shrink-0 text-slate-300" />
            </a>
          ) : (
            <div className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 opacity-50">
              <FileX className="h-5 w-5 shrink-0 text-slate-400" />
              <span className="flex-1 font-semibold text-slate-400">Mark Scheme not available</span>
            </div>
          )}
        </div>

        <div className="p-6 pt-4">
          <div className="border-t border-slate-100 pt-4">
            <button
              onClick={onLog}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 transition-colors hover:bg-brand-blue-dark"
            >
              <Plus className="h-4.5 w-4.5" /> Log This Paper
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
