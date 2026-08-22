import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";

export default function Feedback() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div>
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">Feedback</h1>
      <p className="mt-2 text-slate-500 font-medium">Tell us what's working, what's not, and what you'd love to see next.</p>

      <div className="mt-8 max-w-2xl rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50">
            <MessageSquare className="h-5 w-5 text-brand-blue" />
          </div>
          <p className="font-display font-extrabold text-lg text-brand-navy">Share your thoughts</p>
        </div>

        {sent ? (
          <p className="rounded-xl bg-emerald-50 px-4 py-4 font-semibold text-emerald-600">
            Thanks! Your feedback has been recorded.
          </p>
        ) : (
          <>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="What can we improve?"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
            <button
              onClick={() => message.trim() && setSent(true)}
              disabled={!message.trim()}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 font-display font-bold text-white shadow-lg shadow-brand-blue/30 disabled:opacity-40"
            >
              <Send className="h-4 w-4" /> Send Feedback
            </button>
          </>
        )}
      </div>
    </div>
  );
}
