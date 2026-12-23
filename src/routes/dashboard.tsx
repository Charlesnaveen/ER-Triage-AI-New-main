import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Bed,
  CheckCircle2,
  Clock,
  Cpu,
  HeartPulse,
  PlusCircle,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/er/StatCard";
import { PriorityBadge, PriorityDot } from "@/components/er/PriorityBadge";
import { StatusBadge } from "@/components/er/StatusBadge";
import { useERStore } from "@/lib/er-store";
import { priorityCounts, occupancy } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { patients, alerts, acknowledgeAlert } = useERStore();
  const counts = priorityCounts(patients);

  const criticalPatients = patients.filter(
    (p) => p.priority === "CRITICAL" || p.priority === "HIGH",
  );
  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged);

  const totalBeds = occupancy.reduce((acc, curr) => acc + curr.beds, 0);
  const occupiedBeds = occupancy.reduce((acc, curr) => acc + curr.occupied, 0);
  const occupancyRate = Math.round((occupiedBeds / totalBeds) * 100);

  const avgWaitTime = Math.round(
    patients.reduce((acc, curr) => acc + curr.waitingMinutes, 0) / (patients.length || 1),
  );

  return (
    <AppShell
      pageTitle="Emergency Department Command Center"
      pageSubtitle="Live triage acuity telemetry, real-time patient queue, and bed capacity overview"
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 shadow-sm"
          >
            <PlusCircle className="h-4 w-4 text-teal" />
            <span>Admit & Triage</span>
          </Link>
          <Link
            to="/vitals"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            <HeartPulse className="h-4 w-4 text-primary" />
            <span>Live Telemetry</span>
          </Link>
        </div>
      }
    >
      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <StatCard
          label="Active Patients"
          value={patients.length}
          unit="in ER"
          icon={Users}
          trend={12}
          trendLabel="+12% from last hr"
          tone="default"
        />
        <StatCard
          label="Critical / High"
          value={counts.CRITICAL + counts.HIGH}
          unit="urgent"
          icon={AlertOctagon}
          trend={-2}
          trendLabel="2 admitted CCU"
          tone="critical"
        />
        <StatCard
          label="Average Wait"
          value={avgWaitTime}
          unit="mins"
          icon={Clock}
          trend={-8}
          trendLabel="-8 min vs yest."
          tone="low"
        />
        <StatCard
          label="Bed Occupancy"
          value={occupancyRate}
          unit="%"
          icon={Bed}
          trend={4}
          trendLabel={`${occupiedBeds}/${totalBeds} beds`}
          tone="high"
        />
        <StatCard
          label="AI Inference"
          value="820"
          unit="ms"
          icon={Cpu}
          trendLabel="95.4% accuracy"
          tone="teal"
        />
      </div>

      {/* Priority Acuity Strip Banner */}
      <div className="card-clinical p-4 bg-gradient-to-r from-card via-secondary/30 to-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Live Acuity Distribution (Emergency Severity Index)
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Patients prioritized using continuous vital stream and NLP clinical complaint analysis
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-critical/15 px-2.5 py-1 text-xs font-bold text-critical border border-critical/30">
              <span className="h-2 w-2 rounded-full bg-critical animate-ping" />
              Critical: {counts.CRITICAL}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-high/15 px-2.5 py-1 text-xs font-bold text-high border border-high/30">
              High: {counts.HIGH}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-moderate/15 px-2.5 py-1 text-xs font-bold text-moderate border border-moderate/30">
              Moderate: {counts.MODERATE}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-low/15 px-2.5 py-1 text-xs font-bold text-low border border-low/30">
              Low: {counts.LOW}
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="bg-critical transition-all duration-500"
            style={{ width: `${(counts.CRITICAL / patients.length) * 100}%` }}
            title={`Critical: ${counts.CRITICAL}`}
          />
          <div
            className="bg-high transition-all duration-500"
            style={{ width: `${(counts.HIGH / patients.length) * 100}%` }}
            title={`High: ${counts.HIGH}`}
          />
          <div
            className="bg-moderate transition-all duration-500"
            style={{ width: `${(counts.MODERATE / patients.length) * 100}%` }}
            title={`Moderate: ${counts.MODERATE}`}
          />
          <div
            className="bg-low transition-all duration-500"
            style={{ width: `${(counts.LOW / patients.length) * 100}%` }}
            title={`Low: ${counts.LOW}`}
          />
        </div>
      </div>

      {/* Main Grid: Critical Attention Patients + Ward Capacity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Critical Patients Attention Table / Cards */}
        <div className="lg:col-span-8 card-clinical p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <AlertOctagon className="h-5 w-5 text-critical animate-pulse" />
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Immediate Clinical Attention Required
                </h3>
                <p className="text-[11px] text-muted-foreground">
                  Flagged by AI with physiological anomalies
                </p>
              </div>
            </div>
            <Link
              to="/queue"
              className="text-xs font-semibold text-primary hover:underline"
            >
              Full Queue ({patients.length}) →
            </Link>
          </div>

          {/* Mobile Card List (< sm) */}
          <div className="block sm:hidden divide-y divide-border">
            {criticalPatients.slice(0, 5).map((patient) => (
              <div key={patient.id} className="py-3 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to="/patients/$id"
                    params={{ id: patient.id }}
                    className="font-bold text-xs text-foreground hover:text-primary"
                  >
                    {patient.name} ({patient.id})
                  </Link>
                  <PriorityBadge priority={patient.priority} size="sm" />
                </div>
                <div className="text-[11px] text-muted-foreground truncate">
                  {patient.chiefComplaint}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span>
                    SpO₂:{" "}
                    <strong className={patient.vitals.spo2 < 92 ? "text-critical" : "text-foreground"}>
                      {patient.vitals.spo2}%
                    </strong>{" "}
                    • HR: <strong>{patient.vitals.hr}</strong>
                  </span>
                  <Link
                    to="/patients/$id"
                    params={{ id: patient.id }}
                    className="rounded bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
                  >
                    Manage →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop Table (>= sm) */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Patient</th>
                  <th className="py-2.5 px-2">Priority</th>
                  <th className="py-2.5 px-2">Chief Complaint</th>
                  <th className="py-2.5 px-2">Key Vitals</th>
                  <th className="py-2.5 px-2">Area / Bed</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {criticalPatients.slice(0, 6).map((patient) => (
                  <tr key={patient.id} className="hover:bg-muted/50 transition">
                    <td className="py-3 px-3 font-medium text-foreground">
                      <Link
                        to="/patients/$id"
                        params={{ id: patient.id }}
                        className="hover:underline flex flex-col"
                      >
                        <span className="font-semibold">{patient.name}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {patient.id} • {patient.age}y {patient.gender[0]}
                        </span>
                      </Link>
                    </td>
                    <td className="py-3 px-2">
                      <PriorityBadge priority={patient.priority} size="sm" />
                    </td>
                    <td className="py-3 px-2 max-w-[150px] truncate text-muted-foreground">
                      {patient.chiefComplaint}
                    </td>
                    <td className="py-3 px-2 font-mono text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={
                            patient.vitals.spo2 < 92 ? "text-critical font-bold" : "text-foreground"
                          }
                        >
                          {patient.vitals.spo2}% SpO₂
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <span
                          className={
                            patient.vitals.hr > 120 ? "text-critical font-bold" : "text-foreground"
                          }
                        >
                          {patient.vitals.hr} bpm
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className="rounded bg-secondary px-2 py-0.5 text-[11px] font-medium text-foreground">
                        {patient.area}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        to="/patients/$id"
                        params={{ id: patient.id }}
                        className="rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/20 transition"
                      >
                        Manage →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 4 Cols: Ward Capacity & Live Alerts */}
        <div className="lg:col-span-4 space-y-6">
          {/* Ward Bed Capacity Card */}
          <div className="card-clinical p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Bed className="h-4 w-4 text-primary" />
                <span>Ward Bed Capacity</span>
              </h3>
              <Link to="/routing" className="text-[11px] font-semibold text-primary hover:underline">
                Routing Map →
              </Link>
            </div>

            <div className="space-y-2.5">
              {occupancy.map((item) => {
                const pct = Math.round((item.occupied / item.beds) * 100);
                return (
                  <div key={item.area} className="text-xs">
                    <div className="flex justify-between font-medium text-foreground mb-1">
                      <span>{item.area}</span>
                      <span className="text-muted-foreground font-mono">
                        {item.occupied} / {item.beds} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          pct >= 85 ? "bg-critical" : pct >= 60 ? "bg-high" : "bg-primary"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rapid Alert Ticker */}
          <div className="card-clinical p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 text-critical" />
                <span>Urgent Vital Alerts</span>
              </h3>
              <Link to="/alerts" className="text-[11px] font-semibold text-primary hover:underline">
                All ({alerts.length}) →
              </Link>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {alerts.slice(0, 3).map((a) => (
                <div
                  key={a.id}
                  className={`p-2.5 rounded-lg border text-xs ${
                    a.category === "CRITICAL"
                      ? "bg-critical-soft/60 border-critical/30"
                      : "bg-secondary/60 border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        a.category === "CRITICAL" ? "text-critical" : "text-high"
                      }`}
                    >
                      {a.category}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">{a.time}</span>
                  </div>
                  <p className="mt-1 font-semibold text-foreground leading-tight">{a.title}</p>
                  <div className="mt-2 flex items-center justify-between pt-1 border-t border-border/40">
                    <span className="text-[10px] text-muted-foreground">{a.patientId || "Sensor"}</span>
                    {!a.acknowledged && (
                      <button
                        onClick={() => acknowledgeAlert(a.id)}
                        className="text-[10px] font-semibold text-primary hover:underline"
                      >
                        Acknowledge
                      </button>
                    )}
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
