import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { alerts as seedAlerts, patients as seedPatients } from "./mock-data";
import type { AlertItem, Patient, Priority } from "./types";
import type { TriageResult } from "@/services/triageService";

interface ERStoreValue {
  patients: Patient[];
  alerts: AlertItem[];
  lastTriage: { patient: Partial<Patient>; result: TriageResult } | null;
  acknowledgeAlert: (id: string) => void;
  acknowledgeAll: () => void;
  updatePatient: (id: string, patch: Partial<Patient>) => void;
  changePriority: (id: string, priority: Priority) => void;
  addPatient: (p: Patient) => void;
  setLastTriage: (v: { patient: Partial<Patient>; result: TriageResult } | null) => void;
}

const ERStoreContext = createContext<ERStoreValue | null>(null);

export function ERStoreProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(seedPatients);
  const [alerts, setAlerts] = useState<AlertItem[]>(seedAlerts);
  const [lastTriage, setLastTriage] = useState<ERStoreValue["lastTriage"]>(null);

  const acknowledgeAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
  }, []);
  const acknowledgeAll = useCallback(() => {
    setAlerts((prev) => prev.map((a) => ({ ...a, acknowledged: true })));
  }, []);
  const updatePatient = useCallback((id: string, patch: Partial<Patient>) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);
  const changePriority = useCallback((id: string, priority: Priority) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, priority } : p)));
  }, []);
  const addPatient = useCallback((p: Patient) => {
    setPatients((prev) => [p, ...prev]);
  }, []);

  const value = useMemo(
    () => ({
      patients,
      alerts,
      lastTriage,
      acknowledgeAlert,
      acknowledgeAll,
      updatePatient,
      changePriority,
      addPatient,
      setLastTriage,
    }),
    [patients, alerts, lastTriage, acknowledgeAlert, acknowledgeAll, updatePatient, changePriority, addPatient],
  );

  return <ERStoreContext.Provider value={value}>{children}</ERStoreContext.Provider>;
}

export function useERStore() {
  const ctx = useContext(ERStoreContext);
  if (!ctx) throw new Error("useERStore must be used within ERStoreProvider");
  return ctx;
}
