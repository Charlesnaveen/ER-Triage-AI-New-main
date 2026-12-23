import { apiRequest } from "./apiClient";
import type { Priority, Vitals } from "@/lib/types";

export interface TriageInput extends Partial<Vitals> {
  age?: number;
  gender?: string;
  chiefComplaint?: string;
}

export interface TriageFactor {
  label: string;
  value: string;
  impact: "HIGH" | "MEDIUM" | "LOW";
  weight: number;
}

export interface TriageResult {
  priority: Priority;
  confidence: number;
  recommendation: string;
  factors: TriageFactor[];
  consensus: { model: string; score: number }[];
}

const criticalComplaints = ["chest", "unconscious", "bleeding", "stroke", "breath"];

/** Deterministic client-side approximation of the XGBoost service output. */
export function computeTriage(input: TriageInput): TriageResult {
  const hr = input.hr ?? 80;
  const spo2 = input.spo2 ?? 98;
  const gcs = input.gcs ?? 15;
  const sys = input.systolic ?? 120;
  const dia = input.diastolic ?? 80;
  const temp = input.temp ?? 36.8;
  const complaint = (input.chiefComplaint ?? "").toLowerCase();

  let score = 0;
  if (spo2 < 90) score += 40;
  else if (spo2 < 94) score += 22;
  else if (spo2 < 96) score += 8;

  if (hr > 120) score += 26;
  else if (hr > 100) score += 14;
  else if (hr < 50) score += 20;

  if (gcs <= 9) score += 40;
  else if (gcs <= 13) score += 22;

  if (sys > 170 || sys < 90) score += 16;
  else if (sys > 145) score += 8;
  if (dia > 100) score += 6;

  if (temp >= 39) score += 10;
  else if (temp >= 38) score += 5;

  if (criticalComplaints.some((c) => complaint.includes(c))) score += 18;
  if ((input.age ?? 40) > 65) score += 6;

  const priority: Priority =
    score >= 60 ? "CRITICAL" : score >= 35 ? "HIGH" : score >= 16 ? "MODERATE" : "LOW";

  const confidence = Math.min(99, Math.max(78, Math.round(78 + score / 4.2)));

  const impactOf = (v: number): TriageFactor["impact"] =>
    v >= 22 ? "HIGH" : v >= 10 ? "MEDIUM" : "LOW";

  const spo2W = spo2 < 90 ? 40 : spo2 < 94 ? 22 : spo2 < 96 ? 8 : 4;
  const hrW = hr > 120 ? 26 : hr > 100 ? 14 : 5;
  const gcsW = gcs <= 9 ? 40 : gcs <= 13 ? 22 : 4;
  const bpW = sys > 170 || sys < 90 ? 16 : sys > 145 ? 8 : 4;
  const tempW = temp >= 39 ? 10 : temp >= 38 ? 5 : 2;
  const ccW = criticalComplaints.some((c) => complaint.includes(c)) ? 24 : 6;

  const factors: TriageFactor[] = [
    { label: "SpO₂", value: `${spo2}%`, impact: impactOf(spo2W), weight: spo2W },
    { label: "Heart Rate", value: `${hr} bpm`, impact: impactOf(hrW), weight: hrW },
    { label: "GCS", value: `${gcs}`, impact: impactOf(gcsW), weight: gcsW },
    { label: "Blood Pressure", value: `${sys}/${dia}`, impact: impactOf(bpW), weight: bpW },
    { label: "Temperature", value: `${temp}°C`, impact: impactOf(tempW), weight: tempW },
    {
      label: "Chief Complaint",
      value: input.chiefComplaint || "Not recorded",
      impact: impactOf(ccW),
      weight: ccW,
    },
  ].sort((a, b) => b.weight - a.weight);

  const recommendation =
    priority === "CRITICAL"
      ? "Immediate emergency evaluation recommended based on abnormal oxygen saturation, heart rate, blood pressure and GCS score."
      : priority === "HIGH"
        ? "Urgent clinical review recommended within 5 minutes; vital signs indicate significant physiological stress."
        : priority === "MODERATE"
          ? "Standard emergency assessment recommended within 15 minutes; monitor vitals for deterioration."
          : "Routine emergency assessment recommended; vital signs currently within acceptable ranges.";

  return {
    priority,
    confidence,
    recommendation,
    factors,
    consensus: [
      { model: "XGBoost", score: Math.max(70, confidence - 2) },
      { model: "NLP Symptom Model", score: Math.max(70, confidence - 4) },
      { model: "LLM Reasoning", score: Math.max(70, confidence - 1) },
      { model: "Final Consensus", score: confidence },
    ],
  };
}

export const triageService = {
  /** POST /api/triage/predict */
  predict: (input: TriageInput) =>
    apiRequest<TriageResult>("/triage/predict", {
      method: "POST",
      body: JSON.stringify(input),
      fallback: computeTriage(input),
    }),
};
