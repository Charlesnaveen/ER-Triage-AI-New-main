import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertOctagon,
  AlertTriangle,
  Bell,
  CheckCheck,
  CheckCircle2,
  Filter,
  Megaphone,
  Radio,
  Search,
  ShieldAlert,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useERStore } from "@/lib/er-store";
import { toast } from "sonner";

export const Route = createFileRoute("/alerts")({
  component: AlertsPage,
});

function AlertsPage() {
  const { alerts, acknowledgeAlert, acknowledgeAll } = useERStore();

  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "UNACKNOWLEDGED" | "ACKNOWLEDGED">(
    "UNACKNOWLEDGED",
  );
  const [soundMuted, setSoundMuted] = useState(false);
  const [broadcastText, setBroadcastText] = useState("");
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);

  const filteredAlerts = alerts.filter((a) => {
    const matchesCategory = filterCategory === "ALL" || a.category === filterCategory;
    const matchesStatus =
      filterStatus === "ALL" ||
      (filterStatus === "UNACKNOWLEDGED" && !a.acknowledged) ||
      (filterStatus === "ACKNOWLEDGED" && a.acknowledged);
    return matchesCategory && matchesStatus;
  });

  const unackCount = alerts.filter((a) => !a.acknowledged).length;

  const handleAcknowledgeAll = () => {
    acknowledgeAll();
    toast.success("All active alerts acknowledged");
  };

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastText.trim()) return;
    toast.info(`Emergency Broadcast sent: "${broadcastText}"`);
    setBroadcastText("");
    setShowBroadcastModal(false);
  };

  return (
    <AppShell
      pageTitle="Emergency Department Alerts Center"
      pageSubtitle={`Real-time safety alarms, sensor disconnect warnings, and vital abnormality triggers (${unackCount} pending)`}
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundMuted(!soundMuted)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              soundMuted
                ? "bg-secondary text-muted-foreground border-border"
                : "bg-critical-soft text-critical border-critical/40"
            }`}
          >
            {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{soundMuted ? "Sound: Off" : "Sound: On"}</span>
          </button>
          <button
            onClick={() => setShowBroadcastModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition"
          >
            <Megaphone className="h-4 w-4 text-primary" />
            <span>Broadcast Alert</span>
          </button>
          {unackCount > 0 && (
            <button
              onClick={handleAcknowledgeAll}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition shadow-sm"
            >
              <CheckCheck className="h-4 w-4 text-teal" />
              <span>Acknowledge All ({unackCount})</span>
            </button>
          )}
        </div>
      }
    >
      {/* Category Filter Toolbar */}
      <div className="card-clinical p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilterCategory("ALL")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filterCategory === "ALL"
                ? "bg-foreground text-background font-bold"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            All Categories ({alerts.length})
          </button>
          <button
            onClick={() => setFilterCategory("CRITICAL")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filterCategory === "CRITICAL"
                ? "bg-critical text-critical-foreground font-bold"
                : "bg-critical-soft text-critical"
            }`}
          >
            Critical ({alerts.filter((a) => a.category === "CRITICAL").length})
          </button>
          <button
            onClick={() => setFilterCategory("HIGH PRIORITY")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filterCategory === "HIGH PRIORITY"
                ? "bg-high text-high-foreground font-bold"
                : "bg-high-soft text-high"
            }`}
          >
            High Priority ({alerts.filter((a) => a.category === "HIGH PRIORITY").length})
          </button>
          <button
            onClick={() => setFilterCategory("VITAL ABNORMALITY")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filterCategory === "VITAL ABNORMALITY"
                ? "bg-primary text-primary-foreground font-bold"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            Vitals ({alerts.filter((a) => a.category === "VITAL ABNORMALITY").length})
          </button>
          <button
            onClick={() => setFilterCategory("SENSOR WARNING")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filterCategory === "SENSOR WARNING"
                ? "bg-moderate text-moderate-foreground font-bold"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            Sensors ({alerts.filter((a) => a.category === "SENSOR WARNING").length})
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground font-medium">Status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="UNACKNOWLEDGED">Unacknowledged Only</option>
            <option value="ACKNOWLEDGED">Acknowledged Only</option>
            <option value="ALL">Show All</option>
          </select>
        </div>
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="card-clinical p-12 text-center text-muted-foreground">
            <CheckCircle2 className="mx-auto h-10 w-10 text-low mb-2" />
            <h3 className="text-base font-bold text-foreground">No alerts match criteria</h3>
            <p className="text-xs text-muted-foreground mt-1">
              All clinical alarms in this filter have been addressed and cleared.
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`card-clinical p-4 transition-all ${
                alert.acknowledged
                  ? "opacity-60 bg-secondary/30"
                  : alert.category === "CRITICAL"
                    ? "bg-critical-soft/60 border-critical/40 shadow-sm"
                    : alert.category === "HIGH PRIORITY"
                      ? "bg-high-soft/60 border-high/40"
                      : "bg-card"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 p-2 rounded-lg ${
                      alert.category === "CRITICAL"
                        ? "bg-critical text-critical-foreground animate-pulse"
                        : alert.category === "HIGH PRIORITY"
                          ? "bg-high text-high-foreground"
                          : "bg-secondary text-foreground"
                    }`}
                  >
                    {alert.category === "CRITICAL" ? (
                      <AlertOctagon className="h-5 w-5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                          alert.category === "CRITICAL"
                            ? "bg-critical text-critical-foreground"
                            : alert.category === "HIGH PRIORITY"
                              ? "bg-high text-high-foreground"
                              : "bg-secondary text-foreground"
                        }`}
                      >
                        {alert.category}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">{alert.id}</span>
                      <span className="text-xs font-mono text-muted-foreground">• {alert.time}</span>
                      {alert.acknowledged && (
                        <span className="rounded bg-low-soft px-1.5 py-0.2 text-[10px] font-bold text-low">
                          Acknowledged
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-foreground">{alert.title}</h4>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {alert.patientId && (
                    <Link
                      to="/patients/$id"
                      params={{ id: alert.patientId }}
                      className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition"
                    >
                      Patient Record →
                    </Link>
                  )}
                  {!alert.acknowledged ? (
                    <button
                      onClick={() => {
                        acknowledgeAlert(alert.id);
                        toast.success(`Alert ${alert.id} acknowledged`);
                      }}
                      className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition shadow-xs"
                    >
                      Acknowledge
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-low" />
                      Handled
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Broadcast Modal */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="card-clinical p-6 w-full max-w-md space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Megaphone className="h-4 w-4 text-primary" />
                <span>Send Emergency ER Announcement</span>
              </h3>
              <button
                onClick={() => setShowBroadcastModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSendBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  Announcement Message
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Trauma Bay 2 code blue standby. All trauma surgeons report immediately."
                  value={broadcastText}
                  onChange={(e) => setBroadcastText(e.target.value)}
                  className="w-full rounded-md border border-border bg-background p-2.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-destructive px-4 py-1.5 text-xs font-bold text-destructive-foreground hover:bg-destructive/90 shadow-sm"
                >
                  Broadcast to All Units
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
