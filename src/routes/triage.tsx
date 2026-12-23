import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  FileText,
  HeartPulse,
  Info,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { ConfidenceMeter } from "@/components/er/ConfidenceMeter";
import { computeTriage } from "@/services/triageService";
import { useERStore } from "@/lib/er-store";
import type { Priority } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/triage")({
  component: TriagePage,
});

function TriagePage() {
  const { patients, updatePatient } = useERStore();

  const [selectedPatientId, setSelectedPatientId] = useState<string>("CUSTOM");

  // Vitals State
  const [spo2, setSpo2] = useState(90);
  const [hr, setHr] = useState(116);
  const [systolic, setSystolic] = useState(162);
  const [diastolic, setDiastolic] = useState(96);
  const [temp, setTemp] = useState(38.2);
  const [gcs, setGcs] = useState(13);
  const [respRate, setRespRate] = useState(25);
  const [chiefComplaint, setChiefComplaint] = useState("Severe acute chest pain radiating to left jaw");

  // Clinician Override State
  const [overridePriority, setOverridePriority] = useState<Priority | "NONE">("NONE");
  const [overrideReason, setOverrideReason] = useState("");
  const [overrideSubmitted, setOverrideSubmitted] = useState(false);

  // Compute AI Result
  const triageResult = computeTriage({
    spo2,
    hr,
    systolic,
    diastolic,
    temp,
    gcs,
    respRate,
    chiefComplaint,
  });

  const effectivePriority = overridePriority !== "NONE" ? overridePriority : triageResult.priority;

  const handleSelectPatient = (id: string) => {
    setSelectedPatientId(id);
    if (id === "CUSTOM") {
      setOverridePriority("NONE");
      setOverrideReason("");
      return;
    }
    const found = patients.find((p) => p.id === id);
    if (found) {
      setSpo2(found.vitals.spo2);
      setHr(found.vitals.hr);
      setSystolic(found.vitals.systolic);
      setDiastolic(found.vitals.diastolic);
      setTemp(found.vitals.temp);
      setGcs(found.vitals.gcs);
      setRespRate(found.vitals.respRate);
      setChiefComplaint(found.chiefComplaint);
      setOverridePriority("NONE");
      setOverrideReason("");
    }
  };

  const handleApplyOverride = () => {
    if (overridePriority === "NONE") {
      toast.error("Please select an override priority");
      return;
    }
    if (!overrideReason.trim()) {
      toast.error("Please provide clinical rationale for overriding AI decision");
      return;
    }

    if (selectedPatientId !== "CUSTOM") {
      updatePatient(selectedPatientId, {
        priority: overridePriority,
        notes: `Clinician Override: AI recommended ${triageResult.priority}, manually overridden to ${overridePriority}. Rationale: ${overrideReason}`,
      });
      toast.success(`Priority updated to ${overridePriority} for patient ${selectedPatientId}`);
    } else {
      toast.success(`Override to ${overridePriority} recorded in clinical session log.`);
    }
    setOverrideSubmitted(true);
  };

  return (
    <AppShell
      pageTitle="AI Triage Assessment & Explainability Suite"
      pageSubtitle="Multi-model consensus inference (XGBoost + NLP + LLM Reasoning) with SHAP feature impact breakdown"
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSpo2(98);
              setHr(76);
              setSystolic(120);
              setDiastolic(80);
              setTemp(36.8);
              setGcs(15);
              setRespRate(16);
              setChiefComplaint("Minor skin laceration");
              setOverridePriority("NONE");
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Baseline</span>
          </button>
        </div>
      }
    >
      {/* Patient Selector Strip */}
      <div className="card-clinical p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold text-foreground">Select Patient to Evaluate:</span>
        </div>
        <select
          value={selectedPatientId}
          onChange={(e) => handleSelectPatient(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary max-w-sm"
        >
          <option value="CUSTOM">-- Custom Simulated Case (Manual Input) --</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.id} — {p.name} ({p.priority}) [{p.chiefComplaint}]
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Inputs & Sliders */}
        <div className="lg:col-span-6 space-y-6">
          <div className="card-clinical p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-teal" />
                <span>Physiological Vitals & Symptoms</span>
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">Reactive Inputs</span>
            </h3>

            {/* Sliders */}
            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                  <span>Oxygen Saturation (SpO₂)</span>
                  <span className={`font-mono font-bold ${spo2 < 92 ? "text-critical" : "text-foreground"}`}>
                    {spo2}%
                  </span>
                </div>
                <input
                  type="range"
                  min="70"
                  max="100"
                  value={spo2}
                  onChange={(e) => setSpo2(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                  <span>Heart Rate</span>
                  <span className={`font-mono font-bold ${hr > 120 || hr < 50 ? "text-critical" : "text-foreground"}`}>
                    {hr} bpm
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="190"
                  value={hr}
                  onChange={(e) => setHr(Number(e.target.value))}
                  className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                    <span>Systolic BP</span>
                    <span className="font-mono font-bold">{systolic} mmHg</span>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="220"
                    value={systolic}
                    onChange={(e) => setSystolic(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                    <span>Diastolic BP</span>
                    <span className="font-mono font-bold">{diastolic} mmHg</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="140"
                    value={diastolic}
                    onChange={(e) => setDiastolic(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                    <span>Temperature</span>
                    <span className="font-mono font-bold">{temp}°C</span>
                  </div>
                  <input
                    type="range"
                    step="0.1"
                    min="35"
                    max="42"
                    value={temp}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                    <span>Glasgow Coma Scale</span>
                    <span className={`font-mono font-bold ${gcs <= 12 ? "text-critical" : "text-foreground"}`}>
                      {gcs} / 15
                    </span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="15"
                    value={gcs}
                    onChange={(e) => setGcs(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Chief Complaint / Symptom Narrative (NLP Analyzed)
                </label>
                <textarea
                  rows={2}
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          {/* Human Clinician Override Panel */}
          <div className="card-clinical p-5 sm:p-6 space-y-4">
            <h3 className="text-sm font-bold text-foreground border-b border-border pb-3 flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-primary" />
              <span>Human Clinician Triage Override</span>
            </h3>
            <p className="text-xs text-muted-foreground">
              Qualified emergency clinicians may adjust the assigned acuity classification with mandatory rationale logging.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Override Acuity Level
                </label>
                <select
                  value={overridePriority}
                  onChange={(e) => setOverridePriority(e.target.value as any)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="NONE">Keep AI Recommendation ({triageResult.priority})</option>
                  <option value="CRITICAL">Override to CRITICAL (Immediate Resuscitation)</option>
                  <option value="HIGH">Override to HIGH (Urgent &lt; 5 min)</option>
                  <option value="MODERATE">Override to MODERATE (&lt; 15 min)</option>
                  <option value="LOW">Override to LOW (Routine &lt; 60 min)</option>
                </select>
              </div>

              {overridePriority !== "NONE" && (
                <div className="space-y-2 animate-in fade-in">
                  <label className="block text-xs font-medium text-foreground">
                    Clinical Justification / Rationale *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Document physician clinical reasoning for overriding AI score..."
                    value={overrideReason}
                    onChange={(e) => setOverrideReason(e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={handleApplyOverride}
                    className="w-full rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition"
                  >
                    Commit Clinician Override to Patient Record
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: AI Model Explainability & Consensus Output */}
        <div className="lg:col-span-6 space-y-6">
          {/* Classification & Confidence Card */}
          <div className="card-clinical p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Acuity Decision
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <PriorityBadge priority={effectivePriority} size="md" />
                  {overridePriority !== "NONE" && (
                    <span className="rounded bg-high/15 px-2 py-0.5 text-[10px] font-bold text-high uppercase">
                      Overridden
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Ensemble Confidence
                </div>
                <div className="text-lg font-bold text-foreground tabular-nums">
                  {triageResult.confidence}%
                </div>
              </div>
            </div>

            <ConfidenceMeter value={triageResult.confidence} label="Ensemble Prediction Confidence" />

            <div className="rounded-lg bg-secondary/70 p-3.5 text-xs text-foreground leading-relaxed border border-border">
              <span className="font-bold text-primary">Directive: </span>
              {triageResult.recommendation}
            </div>
          </div>

          {/* SHAP Factor Impact Breakdown */}
          <div className="card-clinical p-5 sm:p-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <BrainCircuit className="h-4 w-4 text-primary" />
              <span>SHAP Feature Impact Breakdown</span>
            </h3>
            <p className="text-[11px] text-muted-foreground">
              Mathematical attribution of each clinical parameter to the triage severity score
            </p>

            <div className="space-y-3 pt-2">
              {triageResult.factors.map((factor) => (
                <div key={factor.label} className="text-xs">
                  <div className="flex justify-between font-medium text-foreground mb-1">
                    <span>
                      {factor.label}: <strong className="font-mono text-muted-foreground">{factor.value}</strong>
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        factor.impact === "HIGH"
                          ? "text-critical"
                          : factor.impact === "MEDIUM"
                            ? "text-high"
                            : "text-muted-foreground"
                      }`}
                    >
                      {factor.impact} IMPACT ({factor.weight}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        factor.impact === "HIGH"
                          ? "bg-critical"
                          : factor.impact === "MEDIUM"
                            ? "bg-high"
                            : "bg-primary"
                      }`}
                      style={{ width: `${Math.min(100, factor.weight * 2.5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Multi-Model Consensus Architecture */}
          <div className="card-clinical p-5 sm:p-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-teal" />
              <span>Multi-Model Consensus Scoring</span>
            </h3>

            <div className="space-y-2 pt-1">
              {triageResult.consensus.map((c) => (
                <div key={c.model} className="flex items-center justify-between p-2 rounded-lg bg-secondary/50 text-xs">
                  <span className="font-medium text-foreground">{c.model}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-teal rounded-full" style={{ width: `${c.score}%` }} />
                    </div>
                    <span className="font-mono font-bold text-foreground tabular-nums">{c.score}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
