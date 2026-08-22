import { useState } from "react";
import { Clock, Mail, Pencil, User } from "lucide-react";
import { useAppData } from "../context/AppDataContext";

export default function Profile() {
  const { profile, updateProfile, subjects, loggedPapers, tasks } = useAppData();
  const [editingInfo, setEditingInfo] = useState(false);
  const [editingEmail, setEditingEmail] = useState(false);
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [email, setEmail] = useState(profile.email);

  const initials =
    (profile.firstName[0] ?? "") + (profile.lastName[0] ?? "") || (profile.displayName[0] ?? "U");

  function saveInfo() {
    updateProfile({ firstName, lastName, displayName });
    setEditingInfo(false);
  }
  function saveEmail() {
    updateProfile({ email });
    setEditingEmail(false);
  }

  return (
    <div>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm shadow-slate-200/60">
        <div className="h-40 bg-gradient-to-r from-brand-blue to-brand-blue-dark" />
        <div className="px-8 pb-8">
          <div className="-mt-14 flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-brand-orange">
            <span className="font-display font-extrabold text-3xl text-white uppercase">{initials.toUpperCase()}</span>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-display font-extrabold text-2xl text-brand-navy">
                {profile.displayName || `${profile.firstName} ${profile.lastName}`.trim() || "Your Name"}
              </p>
              <p className="text-slate-400 font-medium">Display name</p>
            </div>
            <div className="flex gap-8 text-center">
              <div>
                <p className="font-display font-extrabold text-2xl text-brand-navy">{loggedPapers.length}</p>
                <p className="text-sm text-slate-400">Papers</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-brand-navy">{subjects.length}</p>
                <p className="text-sm text-slate-400">Subjects</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-brand-navy">{tasks.length}</p>
                <p className="text-sm text-slate-400">Tasks</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-400">
            <Clock className="h-4 w-4" />
            Member since {new Date(profile.memberSince).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                <User className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <p className="font-display font-extrabold text-brand-navy">Personal Information</p>
                <p className="text-sm text-slate-400">Update your name and display preferences</p>
              </div>
            </div>
            {!editingInfo && (
              <button onClick={() => setEditingInfo(true)} className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-brand-blue">
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
            )}
          </div>

          <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
            {(["First Name", "Last Name", "Display Name"] as const).map((label) => {
              const value = label === "First Name" ? firstName : label === "Last Name" ? lastName : displayName;
              const setter = label === "First Name" ? setFirstName : label === "Last Name" ? setLastName : setDisplayName;
              return (
                <div key={label} className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-slate-400">{label}</span>
                  {editingInfo ? (
                    <input
                      value={value}
                      onChange={(e) => setter(e.target.value)}
                      className="w-48 rounded-lg border border-slate-200 px-3 py-1.5 text-right font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue/40"
                    />
                  ) : (
                    <span className="font-semibold text-brand-navy">{value || "—"}</span>
                  )}
                </div>
              );
            })}
            {editingInfo && (
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setEditingInfo(false)} className="font-display font-bold text-slate-400">
                  Cancel
                </button>
                <button onClick={saveInfo} className="rounded-full bg-brand-blue px-5 py-2 font-display font-bold text-white">
                  Save
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-200/60">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <Mail className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <p className="font-display font-extrabold text-brand-navy">Email Address</p>
                <p className="text-sm text-slate-400">Manage your email for login and notifications</p>
              </div>
            </div>
            {!editingEmail && (
              <button onClick={() => setEditingEmail(true)} className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-emerald-500">
                <Pencil className="h-3.5 w-3.5" /> Change
              </button>
            )}
          </div>

          <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-slate-400">Current Email</span>
              {editingEmail ? (
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-56 rounded-lg border border-slate-200 px-3 py-1.5 text-right font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                />
              ) : (
                <span className="font-semibold text-brand-navy">{email || "—"}</span>
              )}
            </div>
            {editingEmail && (
              <div className="flex justify-end gap-3 pt-2">
                <button onClick={() => setEditingEmail(false)} className="font-display font-bold text-slate-400">
                  Cancel
                </button>
                <button onClick={saveEmail} className="rounded-full bg-emerald-500 px-5 py-2 font-display font-bold text-white">
                  Save
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
