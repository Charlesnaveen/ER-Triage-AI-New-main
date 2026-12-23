import { useState } from "react";
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  Bed,
  CheckCircle2,
  Clock,
  HeartPulse,
  Phone,
  Pill,
  Plus,
  Radio,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  Trash2,
  User,
  UserCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { StatusBadge } from "@/components/er/StatusBadge";
import { ConfidenceMeter } from "@/components/er/ConfidenceMeter";
import { useERStore } from "@/lib/er-store";
import type { Priority, PatientStatus } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/patients/$id")({
  component: PatientDetailsPage,
});

function PatientDetailsPage() {
  const { id } = useParams({ from: "/patients/$id" });
  const { patients, updatePatient, changePriority } = useERStore();

  const patient = patients.find((p) => p.id === id);

  const [editNotes, setEditNotes] = useState(patient?.notes || "");
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  if (!patient) {
    return (
      <AppShell pageTitle="Patient Record Not Found">
        <div className="card-clinical p-8 text-center space-y-4">
          <AlertTriangle className="mx-auto h-10 w-10 text-critical" />
          <h2 className="text-lg font-bold text-foreground">No patient matching ID: {id}</h2>
          <p className="text-xs text-muted-foreground">
            The patient identifier may be incorrect or the record was discharged.
          </p>
          <Link
            to="/queue"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Patient Queue</span>
          </Link>
        </div>
      </AppShell>
    );
  }

  const handlePriorityChange = (newP: Priority) => {
    changePriority(patient.id, newP);
    toast.success(`Priority updated to ${newP}`);
  };

  const handleStatusChange = (newS: PatientStatus) => {
    updatePatient(patient.id, { status: newS });
    toast.success(`Status updated to ${newS}`);
  };

  const handleSaveNotes = () => {
    updatePatient(patient.id, { notes: editNotes });
    setIsEditingNotes(false);
    toast.success("Clinical notes updated");
  };

  return (
    <AppShell
      pageTitle={`Patient Dossier: ${patient.name}`}
      pageSubtitle={`Emergency Record ${patient.id} • Arrived at ${patient.arrivalTime} (${patient.waitingMinutes} min elapsed)`}
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/queue"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Queue</span>
          </Link>
          <Link
            to="/vitals"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <HeartPulse className="h-3.5 w-3.5 text-teal" />
            <span>Stream Live Telemetry</span>
          </Link>
        </div>
      }
    >
      {/* Patient Header Banner */}
      <div className="card-clinical p-6 bg-gradient-to-r from-card via-secondary/20 to-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-xl uppercase border border-primary/20">
              {patient.gender === "Female" ? "F" : "M"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold text-foreground">{patient.name}</h2>
                <PriorityBadge priority={patient.priority} size="md" />
                <StatusBadge status={patient.status} />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-medium">
                <span>Age: <strong>{patient.age} years</strong></span>
                <span>Gender: <strong>{patient.gender}</strong></span>
                <span>Phone: <strong>{patient.phone}</strong></span>
                <span>Emergency: <strong>{patient.emergencyContact}</strong></span>
                <span>Area: <strong>{patient.area}</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Care Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <div>
              <label className="block text-[10px] font-bold uppercase text-muted-foreground mb-1">
                Acuity Level
              </label>
              <select
                value={patient.priority}
                onChange={(e) => handlePriorityChange(e.target.value as Priority)}
                className="rounded border border-border bg-background px-2 py-1 text-xs font-bold text-foreground"
              >
                <option value="CRITICAL">CRITICAL</option>
                <option value="HIGH">HIGH</option>
                <option value="MODERATE">MODERATE</option>
                <option value="LOW">LOW</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-muted-foreground mb-1">
                Care Status
              </label>
              <select
                value={patient.status}
                onChange={(e) => handleStatusChange(e.target.value as PatientStatus)}
                className="rounded border border-border bg-background px-2 py-1 text-xs font-semibold text-foreground"
              >
                <option value="Waiting">Waiting</option>
                <option value="In Treatment">In Treatment</option>
                <option value="Under Observation">Under Observation</option>
                <option value="Routed">Routed</option>
                <option value="Discharged">Discharged</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Vitals, Complaint, History, Notes */}
        <div className="lg:col-span-8 space-y-6">
          {/* Vitals Grid */}
          <div className="card-clinical p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-teal" />
                <span>Recorded Physiological Vitals</span>
              </h3>
              <span className="text-[11px] font-mono text-muted-foreground">
                Assessed at {patient.arrivalTime}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">SpO₂ Oxygen</div>
                <div
                  className={`mt-1 text-xl font-bold font-mono ${
                    patient.vitals.spo2 < 92 ? "text-critical" : "text-foreground"
                  }`}
                >
                  {patient.vitals.spo2}%
                </div>
                <div className="text-[10px] text-muted-foreground">Normal &gt; 95%</div>
              </div>

              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Heart Rate</div>
                <div
                  className={`mt-1 text-xl font-bold font-mono ${
                    patient.vitals.hr > 120 || patient.vitals.hr < 50
                      ? "text-critical"
                      : "text-foreground"
                  }`}
                >
                  {patient.vitals.hr} <span className="text-xs font-normal">bpm</span>
                </div>
                <div className="text-[10px] text-muted-foreground">Normal 60-100</div>
              </div>

              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Blood Pressure</div>
                <div className="mt-1 text-xl font-bold font-mono text-foreground">
                  {patient.vitals.systolic}/{patient.vitals.diastolic}
                </div>
                <div className="text-[10px] text-muted-foreground">mmHg</div>
              </div>

              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Temperature</div>
                <div className="mt-1 text-xl font-bold font-mono text-foreground">
                  {patient.vitals.temp}°C
                </div>
                <div className="text-[10px] text-muted-foreground">Normal 36.5 - 37.5</div>
              </div>

              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">GCS Score</div>
                <div
                  className={`mt-1 text-xl font-bold font-mono ${
                    patient.vitals.gcs <= 12 ? "text-critical" : "text-foreground"
                  }`}
                >
                  {patient.vitals.gcs} <span className="text-xs font-normal">/ 15</span>
                </div>
                <div className="text-[10px] text-muted-foreground">Consciousness index</div>
              </div>

              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <div className="text-[10px] font-bold uppercase text-muted-foreground">Resp Rate</div>
                <div className="mt-1 text-xl font-bold font-mono text-foreground">
                  {patient.vitals.respRate} <span className="text-xs font-normal">/min</span>
                </div>
                <div className="text-[10px] text-muted-foreground">Normal 12-20</div>
              </div>
            </div>
          </div>

          {/* Chief Complaint & Medical History */}
          <div className="card-clinical p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground border-b border-border pb-2">
              Clinical Presentation & Medical History
            </h3>

            <div className="space-y-3">
              <div>
                <span className="text-xs font-semibold text-muted-foreground">Chief Complaint:</span>
                <p className="mt-0.5 text-sm font-bold text-foreground">{patient.chiefComplaint}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-3 rounded-lg border border-border bg-secondary/30">
                  <span className="text-xs font-semibold text-muted-foreground">Pre-existing Conditions:</span>
                  <p className="mt-1 text-xs font-medium text-foreground">{patient.conditions}</p>
                </div>

                <div className="p-3 rounded-lg border border-border bg-secondary/30">
                  <span className="text-xs font-semibold text-muted-foreground">Known Allergies:</span>
                  <p className="mt-1 text-xs font-bold text-destructive">{patient.allergies}</p>
                </div>
              </div>

              <div className="p-3 rounded-lg border border-border bg-secondary/30">
                <span className="text-xs font-semibold text-muted-foreground">Ongoing Medications:</span>
                <p className="mt-1 text-xs font-medium text-foreground">{patient.medications}</p>
              </div>
            </div>
          </div>

          {/* Clinical Notes */}
          <div className="card-clinical p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Physician & Nursing Notes
              </h3>
              {!isEditingNotes ? (
                <button
                  onClick={() => setIsEditingNotes(true)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Edit Notes
                </button>
              ) : (
                <button
                  onClick={handleSaveNotes}
                  className="text-xs font-semibold text-low hover:underline"
                >
                  Save Notes
                </button>
              )}
            </div>

            {isEditingNotes ? (
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className="w-full rounded-md border border-border bg-background p-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            ) : (
              <p className="text-xs text-muted-foreground leading-relaxed italic">
                "{patient.notes || "No additional notes recorded."}"
              </p>
            )}
          </div>
        </div>

        {/* Right 4 Cols: Care Team, Triage AI Details, Routing */}
        <div className="lg:col-span-4 space-y-6">
          {/* Care Team Assignment */}
          <div className="card-clinical p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2 border-b border-border pb-2">
              <Stethoscope className="h-4 w-4 text-primary" />
              <span>Assigned Clinical Team</span>
            </h3>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Attending Physician:</span>
                <span className="font-bold text-foreground">{patient.doctor}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Triage Nurse:</span>
                <span className="font-bold text-foreground">{patient.nurse}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Ward Area:</span>
                <span className="font-bold text-primary">{patient.area}</span>
              </div>
            </div>
          </div>

          {/* AI Triage Confidence */}
          <div className="card-clinical p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2 border-b border-border pb-2">
              <Activity className="h-4 w-4 text-teal" />
              <span>AI Triage Scoring</span>
            </h3>

            <ConfidenceMeter value={patient.confidence} label="Decision Confidence" />

            <div className="pt-2 text-xs text-muted-foreground leading-relaxed">
              XGBoost ensemble calibrated with NLP symptom tokenization.
            </div>

            <Link
              to="/triage"
              className="block text-center rounded-lg bg-secondary py-2 text-xs font-semibold text-foreground hover:bg-accent transition"
            >
              Re-Assess in AI Triage Suite →
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
