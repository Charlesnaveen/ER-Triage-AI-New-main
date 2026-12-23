import { apiRequest } from "./apiClient";
import { patients } from "@/lib/mock-data";
import type { Patient } from "@/lib/types";

export const patientService = {
  /** GET /api/patients */
  list: () => apiRequest<Patient[]>("/patients", { method: "GET", fallback: patients }),

  /** GET /api/patients/:id */
  get: (id: string) =>
    apiRequest<Patient | undefined>(`/patients/${id}`, {
      method: "GET",
      fallback: patients.find((p) => p.id === id),
    }),

  /** POST /api/patients */
  create: (payload: Partial<Patient>) =>
    apiRequest<{ ok: boolean; id: string }>("/patients", {
      method: "POST",
      body: JSON.stringify(payload),
      fallback: { ok: true, id: payload.id ?? `ER-${1027 + Math.floor(Math.random() * 50)}` },
    }),

  /** PATCH /api/patients/:id */
  update: (id: string, payload: Partial<Patient>) =>
    apiRequest<{ ok: boolean }>(`/patients/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
      fallback: { ok: true },
    }),
};
