import { apiRequest } from "./apiClient";
import { makeVitalSeries } from "@/lib/mock-data";
import type { Vitals } from "@/lib/types";

export interface VitalSample {
  t: string;
  value: number;
}

/**
 * Real-time transport placeholder.
 * Replace `subscribe` with a WebSocket / Firebase listener when the
 * Flask + ESP32 gateway is connected; the component API stays identical.
 */
export const vitalService = {
  /** GET /api/vitals/:patientId */
  history: (patientId: string, base: Vitals) =>
    apiRequest<Record<string, VitalSample[]>>(`/vitals/${patientId}`, {
      method: "GET",
      fallback: {
        hr: makeVitalSeries(base.hr, 24, 8),
        spo2: makeVitalSeries(base.spo2, 24, 3),
        temp: makeVitalSeries(base.temp, 24, 0.6),
        systolic: makeVitalSeries(base.systolic, 24, 10),
      },
    }),

  /** Simulated live stream (WebSocket-ready interface). */
  subscribe(base: Vitals, onSample: (v: Vitals) => void, intervalMs = 2000) {
    let current = { ...base };
    const drift = (v: number, amount: number, min: number, max: number) =>
      Math.min(max, Math.max(min, v + (Math.random() - 0.5) * amount));
    const id = setInterval(() => {
      current = {
        hr: Math.round(drift(current.hr, 6, 40, 180)),
        spo2: Math.round(drift(current.spo2, 2, 80, 100)),
        systolic: Math.round(drift(current.systolic, 6, 80, 200)),
        diastolic: Math.round(drift(current.diastolic, 4, 50, 130)),
        temp: Math.round(drift(current.temp, 0.3, 35, 41) * 10) / 10,
        gcs: current.gcs,
        respRate: Math.round(drift(current.respRate, 2, 10, 40)),
      };
      onSample(current);
    }, intervalMs);
    return () => clearInterval(id);
  },
};
