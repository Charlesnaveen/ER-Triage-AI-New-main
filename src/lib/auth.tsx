import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Role } from "./types";

export interface AuthUser {
  name: string;
  email: string;
  role: Role;
  department: string;
  token: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  ready: boolean;
  login: (email: string, password: string, role?: Role) => Promise<AuthUser>;
  logout: () => void;
  setRole: (role: Role) => void;
}

const STORAGE_KEY = "er-triage-session";

const AuthContext = createContext<AuthContextValue | null>(null);

const profiles: Record<Role, { name: string; email: string; department: string }> = {
  doctor: { name: "Dr. Meera Nair", email: "meera.nair@hospital.org", department: "Emergency Medicine" },
  nurse: { name: "N. Kavitha R", email: "kavitha.r@hospital.org", department: "Triage" },
  admin: { name: "S. Priyanka Das", email: "priyanka.das@hospital.org", department: "IT / Systems" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as AuthUser);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const login = useCallback(async (email: string, _password: string, role: Role = "doctor") => {
    await new Promise((r) => setTimeout(r, 650));
    const profile = profiles[role];
    const next: AuthUser = {
      name: profile.name,
      email: email || profile.email,
      role,
      department: profile.department,
      token: `mock.jwt.${btoa(`${role}:${Date.now()}`)}`,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUser(next);
    return next;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const setRole = useCallback((role: Role) => {
    setUser((prev) => {
      if (!prev) return prev;
      const profile = profiles[role];
      const next = { ...prev, role, name: profile.name, department: profile.department };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(() => ({ user, ready, login, logout, setRole }), [user, ready, login, logout, setRole]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
