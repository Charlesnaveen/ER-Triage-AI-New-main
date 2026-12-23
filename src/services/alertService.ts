import { apiRequest } from "./apiClient";
import { alerts } from "@/lib/mock-data";
import type { AlertItem } from "@/lib/types";

export const alertService = {
  /** GET /api/alerts */
  list: () => apiRequest<AlertItem[]>("/alerts", { method: "GET", fallback: alerts }),

  /** POST /api/alerts/:id/acknowledge */
  acknowledge: (id: string) =>
    apiRequest<{ ok: boolean }>(`/alerts/${id}/acknowledge`, {
      method: "POST",
      fallback: { ok: true },
    }),
};
