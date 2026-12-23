import { apiRequest } from "./apiClient";
import {
  alertFrequency,
  hourlyVolume,
  modelComparison,
  occupancy,
  waitTrend,
} from "@/lib/mock-data";

export const analyticsService = {
  /** GET /api/analytics */
  overview: () =>
    apiRequest("/analytics", {
      method: "GET",
      fallback: { hourlyVolume, waitTrend, occupancy, alertFrequency },
    }),

  /** GET /api/model/performance */
  modelPerformance: () =>
    apiRequest("/model/performance", {
      method: "GET",
      fallback: {
        accuracy: 95.43,
        precision: 0.95,
        recall: 0.95,
        f1: 0.95,
        rocAuc: 0.98,
        r2: 0.945,
        mae: 0.104,
        rmse: 0.153,
        predictionTimeMs: 820,
        comparison: modelComparison,
      },
    }),
};
