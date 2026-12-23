import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bed,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  User,
  UserPlus,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { useERStore } from "@/lib/er-store";
import { occupancy } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/routing")({
  component: RoutingPage,
});

function RoutingPage() {
  const { patients, updatePatient } = useERStore();

  const [selectedArea, setSelectedArea] = useState<string>("ALL");
  const [transferModalPatient, setTransferModalPatient] = useState<string | null>(null);
  const [targetBedArea, setTargetBedArea] = useState<string>("Resuscitation");

  const waitingPatients = patients.filter((p) => p.status === "Waiting");

  const handleTransfer = (patientId: string) => {
    updatePatient(patientId, { area: targetBedArea, status: "In Treatment" });
    toast.success(`Patient ${patientId} routed & assigned to ${targetBedArea}`);
    setTransferModalPatient(null);
  };

  return (
    <AppShell
      pageTitle="Ward & Bed Routing Optimizer"
      pageSubtitle="AI-assisted bed allocation matching patient triage severity to appropriate clinical resources"
    >
      {/* Ward Occupancy Overview Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {occupancy.map((item) => {
          const pct = Math.round((item.occupied / item.beds) * 100);
          const isSelected = selectedArea === item.area;
          return (
            <div
              key={item.area}
              onClick={() => setSelectedArea(isSelected ? "ALL" : item.area)}
              className={`card-clinical p-4 cursor-pointer transition-all hover:shadow-raised ${
                isSelected ? "ring-2 ring-primary bg-secondary/30" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">{item.area}</span>
                <Bed className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold font-mono text-foreground">
                  {item.occupied}
                  <span className="text-xs font-normal text-muted-foreground">/{item.beds} beds</span>
                </span>
                <span
                  className={`text-xs font-bold ${
                    pct >= 85 ? "text-critical" : pct >= 60 ? "text-high" : "text-low"
                  }`}
                >
                  {pct}%
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-muted rounded-full overflow-hidden">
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

      {/* Main Grid: Waiting Queue Routing + Visual Ward Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 5 Cols: Unassigned / Waiting Patients for Rapid Routing */}
        <div className="lg:col-span-5 card-clinical p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal" />
                <span>Pending Bed Assignments</span>
              </h3>
              <p className="text-[11px] text-muted-foreground">
                Patients awaiting immediate bed routing
              </p>
            </div>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
              {waitingPatients.length} Waiting
            </span>
          </div>

          <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
            {waitingPatients.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground text-xs">
                All admitted patients have active bed assignments.
              </div>
            ) : (
              waitingPatients.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-lg border border-border bg-card hover:bg-secondary/40 transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-xs text-foreground">{p.name}</span>
                      <span className="text-[11px] text-muted-foreground ml-1.5 font-mono">{p.id}</span>
                    </div>
                    <PriorityBadge priority={p.priority} size="sm" />
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{p.chiefComplaint}</p>
                  <div className="flex items-center justify-between pt-1 border-t border-border/50 text-xs">
                    <span className="text-muted-foreground">
                      Current: <strong>{p.area}</strong>
                    </span>
                    <button
                      onClick={() => {
                        setTransferModalPatient(p.id);
                        setTargetBedArea(
                          p.priority === "CRITICAL"
                            ? "Resuscitation"
                            : p.priority === "HIGH"
                              ? "Critical Care"
                              : p.priority === "MODERATE"
                                ? "Observation"
                                : "General Treatment",
                        );
                      }}
                      className="rounded bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary hover:bg-primary/20 transition"
                    >
                      Route Bed →
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right 7 Cols: Ward Bay Grid Visualizer */}
        <div className="lg:col-span-7 card-clinical p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <span>Ward Bed Grid & Occupancy</span>
            </h3>
            <span className="text-xs text-muted-foreground font-mono">
              Filtered: <strong>{selectedArea}</strong>
            </span>
          </div>

          <div className="space-y-4">
            {occupancy
              .filter((o) => selectedArea === "ALL" || o.area === selectedArea)
              .map((ward) => (
                <div key={ward.area} className="rounded-xl border border-border bg-secondary/20 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground uppercase tracking-wide">
                      {ward.area}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {ward.occupied} of {ward.beds} occupied
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {Array.from({ length: ward.beds }).map((_, idx) => {
                      const isOccupied = idx < ward.occupied;
                      return (
                        <div
                          key={idx}
                          className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between ${
                            isOccupied
                              ? "bg-card border-border shadow-xs"
                              : "bg-low-soft/30 border-low/30 border-dashed"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] text-muted-foreground">
                              Bed {idx + 1}
                            </span>
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isOccupied ? "bg-critical" : "bg-low"
                              }`}
                            />
                          </div>
                          <div className="mt-2">
                            <span className="text-[11px] font-semibold text-foreground block">
                              {isOccupied ? "Occupied" : "Available"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Transfer Modal */}
      {transferModalPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="card-clinical p-6 w-full max-w-md space-y-4 shadow-2xl animate-in zoom-in-95">
            <h3 className="text-sm font-bold text-foreground">
              Assign Bed for Patient {transferModalPatient}
            </h3>
            <p className="text-xs text-muted-foreground">
              Select destination ward area based on triage severity and staff availability.
            </p>

            <div className="space-y-3">
              <label className="block text-xs font-medium text-foreground">Target Ward / Bay</label>
              <select
                value={targetBedArea}
                onChange={(e) => setTargetBedArea(e.target.value)}
                className="w-full rounded-md border border-border bg-background p-2 text-xs font-semibold text-foreground"
              >
                <option value="Resuscitation">Resuscitation (Acuity: Critical)</option>
                <option value="Critical Care">Critical Care (Acuity: High / Critical)</option>
                <option value="Emergency Room">Emergency Room (Acuity: High / Moderate)</option>
                <option value="Observation">Observation (Acuity: Moderate / Low)</option>
                <option value="General Treatment">General Treatment (Acuity: Low)</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setTransferModalPatient(null)}
                className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleTransfer(transferModalPatient)}
                className="rounded-lg bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground hover:bg-primary/90"
              >
                Confirm Bed Allocation
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
