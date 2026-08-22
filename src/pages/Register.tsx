import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GoogleIcon from "../components/GoogleIcon";

export default function Register() {
  const navigate = useNavigate();
  const { registerWithEmail, registerWithGoogle } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function afterAuth() {
    navigate("/onboarding/subjects");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) return;
    registerWithEmail(name.trim(), email.trim());
    afterAuth();
  }

  function withGoogle() {
    registerWithGoogle();
    afterAuth();
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-6 py-12"
      style={{
        backgroundImage:
          "linear-gradient(#e7ebf7 1px, transparent 1px), linear-gradient(90deg, #e7ebf7 1px, transparent 1px)",
        backgroundSize: "34px 34px",
      }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/60">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-6">
          <img src="/jellyfish.svg" alt="" className="h-10 w-10" />
          <span className="font-display font-extrabold text-xl text-brand-navy">Papertrail</span>
        </Link>

        <h1 className="text-center font-display font-extrabold text-2xl text-brand-navy">Create your account</h1>
        <p className="mt-1 text-center text-sm text-slate-400">
          Track your progress and ace your exams.
        </p>

        <button
          onClick={withGoogle}
          className="mt-6 flex w-full items-center justify-center gap-3 rounded-full border-2 border-slate-200 py-3 font-display font-bold text-brand-navy hover:border-slate-300 transition-colors"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-100" />
          <span className="text-xs font-bold uppercase tracking-wide text-slate-300">or</span>
          <div className="h-px flex-1 bg-slate-100" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">FULL NAME</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Student"
              className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold tracking-wide text-slate-400">PASSWORD</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
            />
          </div>
          <button
            type="submit"
            disabled={!name.trim() || !email.trim() || !password}
            className="w-full rounded-full bg-brand-blue py-3.5 font-display font-bold text-white shadow-lg shadow-brand-blue/30 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-display font-bold text-brand-blue">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
