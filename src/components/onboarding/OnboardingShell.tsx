import type { ReactNode } from "react";

export default function OnboardingShell({
  step,
  title,
  subtitle,
  children,
  footer,
}: {
  step: 1 | 2;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-bg">
      <header className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5">
          <img src="/jellyfish.svg" alt="" className="h-9 w-9" />
          <span className="font-display font-extrabold text-lg text-brand-navy">Papertrail</span>
        </div>
        <div className="flex items-center gap-2">
          {([1, 2] as const).map((n) => (
            <div key={n} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full font-display font-bold text-sm ${
                  n <= step ? "bg-brand-blue text-white" : "bg-slate-100 text-slate-400"
                }`}
              >
                {n}
              </div>
              {n === 1 && <div className={`h-0.5 w-10 ${step > 1 ? "bg-brand-blue" : "bg-slate-200"}`} />}
            </div>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-32 pt-6">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">{title}</h1>
        <p className="mt-2 text-slate-500 font-medium">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 border-t border-slate-100 bg-white/90 backdrop-blur-md px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">{footer}</div>
      </div>
    </div>
  );
}
