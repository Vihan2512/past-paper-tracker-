import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadState, saveState } from "../lib/storage";

export interface Account {
  name: string;
  email: string;
  method: "google" | "email";
}

interface AuthValue {
  account: Account | null;
  onboardingComplete: boolean;
  registerWithEmail: (name: string, email: string) => void;
  registerWithGoogle: () => void;
  login: () => boolean;
  logout: () => void;
  completeOnboarding: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

// Note: there is no backend yet, so "Google sign-in" and email registration are both
// mocked client-side — they just create a local account record. Wiring up real OAuth
// (Google) and a real account/password backend is a follow-up.
function mockGoogleAccount(): Account {
  return { name: "Google User", email: "you@gmail.com", method: "google" };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(() => loadState("auth:account", null as Account | null));
  const [onboardingComplete, setOnboardingComplete] = useState<boolean>(() =>
    loadState("auth:onboardingComplete", false)
  );

  useEffect(() => saveState("auth:account", account), [account]);
  useEffect(() => saveState("auth:onboardingComplete", onboardingComplete), [onboardingComplete]);

  const value = useMemo<AuthValue>(
    () => ({
      account,
      onboardingComplete,
      registerWithEmail: (name, email) => setAccount({ name, email, method: "email" }),
      registerWithGoogle: () => setAccount(mockGoogleAccount()),
      login: () => {
        // Mock login: this environment has no backend/password check, so "logging in"
        // just resumes whatever account was previously registered on this device.
        return account !== null;
      },
      logout: () => {
        setAccount(null);
        setOnboardingComplete(false);
      },
      completeOnboarding: () => setOnboardingComplete(true),
    }),
    [account, onboardingComplete]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
