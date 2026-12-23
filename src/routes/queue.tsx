import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowUpDown,
  CheckCircle,
  Download,
  Filter,
  HeartPulse,
  MoreHorizontal,
  PlusCircle,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Stethoscope,
  Trash2,
  User,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { StatusBadge } from "@/components/er/StatusBadge";
import { useERStore } from "@/lib/er-store";
import type { Patient, Priority, PatientStatus } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/queue")({
  component: QueuePage,
});

function QueuePage() {
  const { patients, updatePatient, changePriority } = useERStore();

  const [search, setSearch] = useState("");
  const [selectedPriority, setSelectedPriority] = useState<string>("ALL");
  const [selectedArea, setSelectedArea] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"wait" | "priority" | "arrival">("priority");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Priority ranking for sorting
  const priorityWeight: Record<Priority, number> = {
    CRITICAL: 4,
    HIGH: 3,
    MODERATE: 2,
    LOW: 1,
  };

  const filteredPatients = useMemo(() => {
    return patients
      .filter((p) => {
        const matchesSearch =
          search === "" ||
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.id.toLowerCase().includes(search.toLowerCase()) ||
          p.chiefComplaint.toLowerCase().includes(search.toLowerCase());

        const matchesPriority = selectedPriority === "ALL" || p.priority === selectedPriority;
        const matchesArea = selectedArea === "ALL" || p.area === selectedArea;
        const matchesStatus = selectedStatus === "ALL" || p.status === selectedStatus;

        return matchesSearch && matchesPriority && matchesArea && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "priority") {
          const diff = priorityWeight[b.priority] - priorityWeight[a.priority];
          if (diff !== 0) return sortOrder === "desc" ? diff : -diff;
          return b.waitingMinutes - a.waitingMinutes;
        }
        if (sortBy === "wait") {
          return sortOrder === "desc"
            ? b.waitingMinutes - a.waitingMinutes
            : a.waitingMinutes - b.waitingMinutes;
        }
        return sortOrder === "desc"
          ? b.arrivalTime.localeCompare(a.arrivalTime)
          : a.arrivalTime.localeCompare(b.arrivalTime);
      });
  }, [patients, search, selectedPriority, selectedArea, selectedStatus, sortBy, sortOrder]);

  const handlePriorityChange = (id: string, newPriority: Priority) => {
    changePriority(id, newPriority);
    toast.success(`Priority updated to ${newPriority} for patient ${id}`);
  };

  const handleStatusChange = (id: string, newStatus: PatientStatus) => {
    updatePatient(id, { status: newStatus });
    toast.success(`Status updated to ${newStatus} for patient ${id}`);
  };

  const handleExportCSV = () => {
    const headers = "ID,Name,Age,Gender,Priority,Confidence,Waiting(min),Area,Status,Doctor,Complaint\n";
    const rows = filteredPatients
      .map(
        (p) =>
          `"${p.id}","${p.name}",${p.age},"${p.gender}","${p.priority}",${p.confidence}%,${p.waitingMinutes},"${p.area}","${p.status}","${p.doctor}","${p.chiefComplaint}"`,
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `er-triage-queue-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast.success("Patient queue exported to CSV");
  };

  return (
    <AppShell
      pageTitle="Emergency Department Patient Queue"
      pageSubtitle={`Real-time active clinical caseload (${filteredPatients.length} of ${patients.length} patients displayed)`}
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 shadow-sm transition"
          >
            <PlusCircle className="h-4 w-4 text-teal" />
            <span>New Admission</span>
          </Link>
        </div>
      }
    >
      {/* Search & Filter Toolbar */}
      <div className="card-clinical p-4 space-y-3.5">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by Patient Name, ER-ID, or Chief Complaint..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-border bg-background pl-9 pr-4 py-2 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical Only</option>
              <option value="HIGH">High Only</option>
              <option value="MODERATE">Moderate Only</option>
              <option value="LOW">Low Only</option>
            </select>

            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Wards / Areas</option>
              <option value="Resuscitation">Resuscitation</option>
              <option value="Critical Care">Critical Care</option>
              <option value="Emergency Room">Emergency Room</option>
              <option value="Observation">Observation</option>
              <option value="Waiting Area">Waiting Area</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="ALL">All Statuses</option>
              <option value="Waiting">Waiting</option>
              <option value="In Treatment">In Treatment</option>
              <option value="Under Observation">Under Observation</option>
              <option value="Discharged">Discharged</option>
            </select>

            <div className="flex items-center gap-1 border-l border-border pl-2">
              <span className="text-[11px] text-muted-foreground">Sort:</span>
              <button
                onClick={() => {
                  if (sortBy === "priority") setSortOrder(sortOrder === "desc" ? "asc" : "desc");
                  else {
                    setSortBy("priority");
                    setSortOrder("desc");
                  }
                }}
                className={`px-2 py-1 text-xs rounded border ${
                  sortBy === "priority"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-foreground border-border"
                }`}
              >
                Acuity
              </button>
              <button
                onClick={() => {
                  if (sortBy === "wait") setSortOrder(sortOrder === "desc" ? "asc" : "desc");
                  else {
                    setSortBy("wait");
                    setSortOrder("desc");
                  }
                }}
                className={`px-2 py-1 text-xs rounded border ${
                  sortBy === "wait"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary text-foreground border-border"
                }`}
              >
                Wait Time
              </button>
            </div>
          </div>
        </div>

        {/* Priority Quick Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/60">
          <span className="text-[11px] font-semibold text-muted-foreground">Priority Presets:</span>
          <button
            onClick={() => setSelectedPriority("ALL")}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
              selectedPriority === "ALL"
                ? "bg-foreground text-background font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({patients.length})
          </button>
          <button
            onClick={() => setSelectedPriority("CRITICAL")}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
              selectedPriority === "CRITICAL"
                ? "bg-critical text-critical-foreground font-bold"
                : "bg-critical-soft text-critical hover:opacity-80"
            }`}
          >
            Critical ({patients.filter((p) => p.priority === "CRITICAL").length})
          </button>
          <button
            onClick={() => setSelectedPriority("HIGH")}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
              selectedPriority === "HIGH"
                ? "bg-high text-high-foreground font-bold"
                : "bg-high-soft text-high hover:opacity-80"
            }`}
          >
            High ({patients.filter((p) => p.priority === "HIGH").length})
          </button>
          <button
            onClick={() => setSelectedPriority("MODERATE")}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
              selectedPriority === "MODERATE"
                ? "bg-moderate text-moderate-foreground font-bold"
                : "bg-moderate-soft text-foreground hover:opacity-80"
            }`}
          >
            Moderate ({patients.filter((p) => p.priority === "MODERATE").length})
          </button>
          <button
            onClick={() => setSelectedPriority("LOW")}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
              selectedPriority === "LOW"
                ? "bg-low text-low-foreground font-bold"
                : "bg-low-soft text-low hover:opacity-80"
            }`}
          >
            Low ({patients.filter((p) => p.priority === "LOW").length})
          </button>
        </div>
      </div>

      {/* Patient Table (Desktop) & Cards (Mobile) */}
      <div className="card-clinical overflow-hidden">
        {/* Mobile View: Responsive Cards (< lg) */}
        <div className="block lg:hidden divide-y divide-border">
          {filteredPatients.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground text-xs">
              No emergency patients match the current filter criteria.
            </div>
          ) : (
            filteredPatients.map((patient) => (
              <div key={patient.id} className="p-4 space-y-3 hover:bg-muted/30 transition">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to="/patients/$id"
                      params={{ id: patient.id }}
                      className="font-bold text-sm text-foreground hover:text-primary transition"
                    >
                      {patient.name}
                    </Link>
                    <div className="text-[11px] font-mono text-muted-foreground">
                      {patient.id} • {patient.age}y {patient.gender[0]} • Arrived: {patient.arrivalTime}
                    </div>
                  </div>
                  <PriorityBadge priority={patient.priority} size="sm" />
                </div>

                <div className="text-xs text-foreground bg-secondary/40 p-2 rounded-md">
                  <span className="font-semibold text-muted-foreground">Complaint: </span>
                  {patient.chiefComplaint}
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono bg-secondary/20 p-2 rounded-md text-center">
                  <div>
                    <span className="text-muted-foreground text-[10px] block">SpO₂</span>
                    <span className={patient.vitals.spo2 < 92 ? "text-critical font-bold" : "text-foreground font-bold"}>
                      {patient.vitals.spo2}%
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[10px] block">HR</span>
                    <span className={patient.vitals.hr > 120 ? "text-critical font-bold" : "text-foreground font-bold"}>
                      {patient.vitals.hr} bpm
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[10px] block">BP</span>
                    <span className="font-bold text-foreground">
                      {patient.vitals.systolic}/{patient.vitals.diastolic}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 border-t border-border/50">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-secondary px-2 py-0.5 text-[10px] font-medium text-foreground">
                      {patient.area}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      Wait: {patient.waitingMinutes}m
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Link
                      to="/patients/$id"
                      params={{ id: patient.id }}
                      className="rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/20"
                    >
                      Dossier →
                    </Link>
                    <Link
                      to="/vitals"
                      className="rounded-md border border-border p-1 text-muted-foreground hover:text-foreground"
                    >
                      <HeartPulse className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop View: Full Table (>= lg) */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Patient / ID</th>
                <th className="py-3 px-3">Triage Priority</th>
                <th className="py-3 px-3">Chief Complaint</th>
                <th className="py-3 px-3">Vitals (SpO₂ • HR • BP)</th>
                <th className="py-3 px-3">Wait Time</th>
                <th className="py-3 px-3">Assigned Area</th>
                <th className="py-3 px-3">Care Team</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-muted-foreground">
                    No emergency patients match the current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-muted/40 transition">
                    {/* Patient Name / ID */}
                    <td className="py-3 px-4">
                      <Link
                        to="/patients/$id"
                        params={{ id: patient.id }}
                        className="font-bold text-foreground hover:text-primary transition flex flex-col"
                      >
                        <span className="text-sm font-semibold">{patient.name}</span>
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {patient.id} • {patient.age}y {patient.gender[0]}
                        </span>
                      </Link>
                    </td>

                    {/* Priority Badge with inline Quick Switch */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5">
                        <PriorityBadge priority={patient.priority} size="sm" />
                        <select
                          value={patient.priority}
                          onChange={(e) =>
                            handlePriorityChange(patient.id, e.target.value as Priority)
                          }
                          className="rounded border border-border bg-background px-1 py-0.5 text-[10px] font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                          title="Override triage priority"
                        >
                          <option value="CRITICAL">Critical</option>
                          <option value="HIGH">High</option>
                          <option value="MODERATE">Moderate</option>
                          <option value="LOW">Low</option>
                        </select>
                      </div>
                    </td>

                    {/* Chief Complaint */}
                    <td className="py-3 px-3 max-w-[180px] font-medium text-foreground truncate">
                      {patient.chiefComplaint}
                    </td>

                    {/* Key Vitals */}
                    <td className="py-3 px-3 font-mono text-[11px] whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <span
                          className={
                            patient.vitals.spo2 < 92 ? "text-critical font-bold" : "text-foreground"
                          }
                        >
                          {patient.vitals.spo2}%
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <span
                          className={
                            patient.vitals.hr > 120 ? "text-critical font-bold" : "text-foreground"
                          }
                        >
                          {patient.vitals.hr}bpm
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <span>
                          {patient.vitals.systolic}/{patient.vitals.diastolic}
                        </span>
                      </div>
                    </td>

                    {/* Wait Time */}
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 font-mono font-semibold ${
                          patient.waitingMinutes > 30 && patient.priority !== "LOW"
                            ? "text-critical"
                            : patient.waitingMinutes > 15
                              ? "text-high"
                              : "text-foreground"
                        }`}
                      >
                        {patient.waitingMinutes} min
                      </span>
                    </td>

                    {/* Assigned Area */}
                    <td className="py-3 px-3">
                      <span className="rounded bg-secondary/80 px-2 py-0.5 text-[11px] font-medium text-foreground whitespace-nowrap">
                        {patient.area}
                      </span>
                    </td>

                    {/* Care Team */}
                    <td className="py-3 px-3 text-[11px] text-muted-foreground whitespace-nowrap">
                      <div>{patient.doctor}</div>
                      <div className="text-[10px]">{patient.nurse}</div>
                    </td>

                    {/* Status with Quick Toggle */}
                    <td className="py-3 px-3">
                      <select
                        value={patient.status}
                        onChange={(e) =>
                          handleStatusChange(patient.id, e.target.value as PatientStatus)
                        }
                        className="rounded border border-border bg-secondary px-2 py-1 text-[11px] font-medium text-foreground cursor-pointer"
                      >
                        <option value="Waiting">Waiting</option>
                        <option value="In Treatment">In Treatment</option>
                        <option value="Under Observation">Under Observation</option>
                        <option value="Routed">Routed</option>
                        <option value="Discharged">Discharged</option>
                      </select>
                    </td>

                    {/* Actions Menu */}
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to="/patients/$id"
                          params={{ id: patient.id }}
                          className="rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/20 transition"
                        >
                          Dossier →
                        </Link>
                        <Link
                          to="/vitals"
                          className="rounded-md border border-border p-1 text-muted-foreground hover:text-foreground hover:bg-secondary transition"
                          title="Stream live vitals"
                        >
                          <HeartPulse className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
