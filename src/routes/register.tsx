import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  HeartPulse,
  PlusCircle,
  Radio,
  RotateCcw,
  Sparkles,
  Stethoscope,
  User,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { useERStore } from "@/lib/er-store";
import { computeTriage } from "@/services/triageService";
import type { Patient, Priority } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { addPatient, setLastTriage } = useERStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">(45);
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [phone, setPhone] = useState("+91 98401 23456");
  const [emergencyContact, setEmergencyContact] = useState("+91 99310 98765");

  // Clinical Details
  const [chiefComplaint, setChiefComplaint] = useState("Severe acute retrosternal chest pain");
  const [conditions, setConditions] = useState("Hypertension, Type 2 Diabetes");
  const [allergies, setAllergies] = useState("Penicillin");
  const [medications, setMedications] = useState("Amlodipine 5mg OD, Metformin 500mg BD");
  const [notes, setNotes] = useState("Patient presented via emergency ambulance at triage desk.");

  // Vitals
  const [spo2, setSpo2] = useState(91);
  const [hr, setHr] = useState(118);
  const [systolic, setSystolic] = useState(165);
  const [diastolic, setDiastolic] = useState(98);
  const [temp, setTemp] = useState(38.4);
  const [gcs, setGcs] = useState(14);
  const [respRate, setRespRate] = useState(24);

  const [sensorSimulating, setSensorSimulating] = useState(false);

  // Compute live AI Triage result
  const triageResult = computeTriage({
    spo2,
    hr,
    systolic,
    diastolic,
    temp,
    gcs,
    respRate,
    chiefComplaint,
    age: typeof age === "number" ? age : 45,
    gender,
  });

  const handleSimulateIoTReadings = () => {
    setSensorSimulating(true);
    setTimeout(() => {
      setSpo2(89 + Math.floor(Math.random() * 6));
      setHr(105 + Math.floor(Math.random() * 30));
      setSystolic(150 + Math.floor(Math.random() * 30));
      setDiastolic(90 + Math.floor(Math.random() * 15));
      setTemp(37.8 + Math.round(Math.random() * 1.5 * 10) / 10);
      setRespRate(22 + Math.floor(Math.random() * 8));
      setSensorSimulating(false);
      toast.success("Vitals captured from ESP32 Pulse Oximeter & MLX90614 sensor");
    }, 600);
  };

  const handleFinalSubmit = () => {
    if (!name.trim()) {
      toast.error("Please provide patient name");
      setStep(1);
      return;
    }

    const newId = `ER-${1030 + Math.floor(Math.random() * 900)}`;
    const newPatient: Patient = {
      id: newId,
      name,
      age: typeof age === "number" ? age : 45,
      gender,
      phone,
      emergencyContact,
      arrivalTime: new Date().toTimeString().slice(0, 5),
      chiefComplaint,
      vitals: {
        hr,
        spo2,
        systolic,
        diastolic,
        temp,
        gcs,
        respRate,
      },
      priority: triageResult.priority,
      confidence: triageResult.confidence,
      waitingMinutes: 0,
      area:
        triageResult.priority === "CRITICAL"
          ? "Resuscitation"
          : triageResult.priority === "HIGH"
            ? "Emergency Room"
            : triageResult.priority === "MODERATE"
              ? "Observation"
              : "Waiting Area",
      status: triageResult.priority === "CRITICAL" ? "In Treatment" : "Waiting",
      doctor: "Dr. Meera Nair",
      nurse: "N. Kavitha R",
      allergies,
      conditions,
      medications,
      notes,
    };

    addPatient(newPatient);
    setLastTriage({ patient: newPatient, result: triageResult });
    toast.success(`Patient ${name} registered & triaged as ${triageResult.priority}`);
    navigate({ to: "/patients/$id", params: { id: newId } });
  };

  return (
    <AppShell
      pageTitle="Patient Registration & Triage Wizard"
      pageSubtitle="Step-by-step clinical intake, IoT sensor auto-ingestion, and explainable AI acuity scoring"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Wizard Steps Stepper */}
        <div className="card-clinical p-3 sm:p-4">
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center text-[11px] sm:text-xs">
            <button
              onClick={() => setStep(1)}
              className={`p-1.5 sm:p-2 rounded-lg border font-semibold flex items-center justify-center gap-1 transition ${
                step === 1
                  ? "bg-primary text-primary-foreground border-primary"
                  : step > 1
                    ? "bg-secondary text-foreground border-border"
                    : "bg-muted/40 text-muted-foreground border-transparent"
              }`}
            >
              <span className="truncate">1. Info</span>
              {step > 1 && <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-low shrink-0" />}
            </button>
            <button
              onClick={() => setStep(2)}
              className={`p-1.5 sm:p-2 rounded-lg border font-semibold flex items-center justify-center gap-1 transition ${
                step === 2
                  ? "bg-primary text-primary-foreground border-primary"
                  : step > 2
                    ? "bg-secondary text-foreground border-border"
                    : "bg-muted/40 text-muted-foreground border-transparent"
              }`}
            >
              <span className="truncate">2. History</span>
              {step > 2 && <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-low shrink-0" />}
            </button>
            <button
              onClick={() => setStep(3)}
              className={`p-1.5 sm:p-2 rounded-lg border font-semibold flex items-center justify-center gap-1 transition ${
                step === 3
                  ? "bg-primary text-primary-foreground border-primary"
                  : step > 3
                    ? "bg-secondary text-foreground border-border"
                    : "bg-muted/40 text-muted-foreground border-transparent"
              }`}
            >
              <span className="truncate">3. Vitals</span>
              {step > 3 && <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-low shrink-0" />}
            </button>
            <button
              onClick={() => setStep(4)}
              className={`p-1.5 sm:p-2 rounded-lg border font-semibold flex items-center justify-center gap-1 transition ${
                step === 4
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/40 text-muted-foreground border-transparent"
              }`}
            >
              <span className="truncate">4. Triage</span>
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-teal shrink-0" />
            </button>
          </div>
        </div>

        {/* Step 1: Patient Identity */}
        {step === 1 && (
          <div className="card-clinical p-6 space-y-4 animate-in fade-in">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
              <User className="h-4 w-4 text-primary" />
              <span>Step 1: Patient Demographics & Contact</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-foreground mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Chandra"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Age (Years) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  max="125"
                  value={age}
                  onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Emergency Contact / Next of Kin
                </label>
                <input
                  type="text"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (!name.trim()) {
                    toast.error("Please enter patient name");
                    return;
                  }
                  setStep(2);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition"
              >
                <span>Continue to Presentation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Clinical Presentation */}
        {step === 2 && (
          <div className="card-clinical p-6 space-y-4 animate-in fade-in">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
              <Stethoscope className="h-4 w-4 text-primary" />
              <span>Step 2: Chief Complaint & Medical History</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Chief Complaint / Presenting Symptoms *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acute chest pain radiating to left shoulder"
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Pre-existing Medical Conditions
                  </label>
                  <input
                    type="text"
                    value={conditions}
                    onChange={(e) => setConditions(e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Known Allergies
                  </label>
                  <input
                    type="text"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Ongoing Medications
                </label>
                <input
                  type="text"
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Clinical Admission Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition"
              >
                <span>Continue to Vitals</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Vitals & IoT Ingestion */}
        {step === 3 && (
          <div className="card-clinical p-6 space-y-4 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-2">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-primary" />
                <span>Step 3: Vital Signs Ingestion</span>
              </h3>
              <button
                type="button"
                onClick={handleSimulateIoTReadings}
                disabled={sensorSimulating}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-soft border border-teal/30 px-3 py-1.5 text-xs font-semibold text-teal hover:bg-teal/20 transition"
              >
                <Radio className={`h-3.5 w-3.5 ${sensorSimulating ? "animate-spin" : ""}`} />
                <span>{sensorSimulating ? "Streaming Sensors..." : "Fetch from ESP32 Gateway"}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Oxygen Saturation (SpO₂ %)
                </label>
                <input
                  type="number"
                  min="60"
                  max="100"
                  value={spo2}
                  onChange={(e) => setSpo2(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Heart Rate (BPM)
                </label>
                <input
                  type="number"
                  min="30"
                  max="220"
                  value={hr}
                  onChange={(e) => setHr(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Systolic BP (mmHg)
                </label>
                <input
                  type="number"
                  min="50"
                  max="260"
                  value={systolic}
                  onChange={(e) => setSystolic(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Diastolic BP (mmHg)
                </label>
                <input
                  type="number"
                  min="30"
                  max="160"
                  value={diastolic}
                  onChange={(e) => setDiastolic(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Body Temp (°C)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="34"
                  max="43"
                  value={temp}
                  onChange={(e) => setTemp(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Glasgow Coma Scale (3-15)
                </label>
                <input
                  type="number"
                  min="3"
                  max="15"
                  value={gcs}
                  onChange={(e) => setGcs(Number(e.target.value))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition"
              >
                <span>Generate AI Triage Score</span>
                <Sparkles className="h-4 w-4 text-teal" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: AI Triage Assessment Preview & Submission */}
        {step === 4 && (
          <div className="card-clinical p-6 space-y-6 animate-in fade-in">
            <div className="border-b border-border pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-primary" />
                <span>Step 4: AI Triage Recommendation & Explainability</span>
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Review machine learning acuity classification before admitting to live ER Queue
              </p>
            </div>

            {/* Acuity Result Header */}
            <div className="p-4 rounded-xl border border-border bg-gradient-to-r from-secondary/40 via-card to-secondary/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Predicted Priority Acuity
                </div>
                <div className="mt-1 flex items-center gap-3">
                  <PriorityBadge priority={triageResult.priority} size="md" />
                  <span className="text-sm font-bold text-foreground">
                    {triageResult.confidence}% Model Confidence
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Patient Assigned Area
                </div>
                <div className="text-sm font-bold text-foreground">
                  {triageResult.priority === "CRITICAL"
                    ? "Resuscitation Bay"
                    : triageResult.priority === "HIGH"
                      ? "Emergency Care Ward"
                      : triageResult.priority === "MODERATE"
                        ? "Observation Unit"
                        : "Waiting Hall"}
                </div>
              </div>
            </div>

            {/* Directive */}
            <div className="rounded-lg bg-secondary/80 p-3 text-xs leading-relaxed border border-border">
              <span className="font-bold text-foreground">Clinical Directive: </span>
              <span className="text-muted-foreground">{triageResult.recommendation}</span>
            </div>

            {/* SHAP Factor Impact */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                Key Decision Drivers (SHAP Factor Breakdown)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {triageResult.factors.map((factor) => (
                  <div key={factor.label} className="p-2.5 rounded-lg border border-border bg-card text-xs">
                    <div className="flex justify-between font-medium text-foreground">
                      <span>{factor.label}</span>
                      <span className="font-mono font-bold">{factor.value}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[10px]">
                      <span className="text-muted-foreground">Influence Weight</span>
                      <span
                        className={
                          factor.impact === "HIGH"
                            ? "text-critical font-bold"
                            : factor.impact === "MEDIUM"
                              ? "text-high font-bold"
                              : "text-muted-foreground"
                        }
                      >
                        {factor.impact} ({factor.weight}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-between border-t border-border">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Modify Vitals</span>
              </button>

              <button
                type="button"
                onClick={handleFinalSubmit}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 shadow-md transition"
              >
                <PlusCircle className="h-4 w-4 text-teal" />
                <span>Admit Patient to Live ER Queue</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
