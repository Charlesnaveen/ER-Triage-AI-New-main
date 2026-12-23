import { createFileRoute } from "@tanstack/react-router";
import {
  AlertCircle,
  Clock,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/er/StatCard";
import { useERStore } from "@/lib/er-store";
import { waitTrend } from "@/lib/mock-data";

export const Route = createFileRoute("/wait-times")({
  component: WaitTimesPage,
});

function WaitTimesPage() {
  const { patients } = useERStore();

  const criticals = patients.filter((p) => p.priority === "CRITICAL");
  const highs = patients.filter((p) => p.priority === "HIGH");
  const moderates = patients.filter((p) => p.priority === "MODERATE");
  const lows = patients.filter((p) => p.priority === "LOW");

  const calcAvg = (list: typeof patients) =>
    list.length > 0 ? Math.round(list.reduce((a, b) => a + b.waitingMinutes, 0) / list.length) : 0;

  return (
    <AppShell
      pageTitle="Emergency Waiting Time Analytics & Forecasting"
      pageSubtitle="Continuous queue delay tracking, historical hourly surge trends, and dynamic bottleneck mitigation"
    >
      {/* KPI Wait Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Critical Acuity Wait"
          value={calcAvg(criticals)}
          unit="min"
          icon={Clock}
          trend={0}
          trendLabel="Immediate physician exam (< 1 min)"
          tone="critical"
        />
        <StatCard
          label="High Priority Wait"
          value={calcAvg(highs)}
          unit="min"
          icon={Clock}
          trend={-3}
          trendLabel="Target: < 10 min (On Track)"
          tone="high"
        />
        <StatCard
          label="Moderate Priority Wait"
          value={calcAvg(moderates)}
          unit="min"
          icon={Clock}
          trend={4}
          trendLabel="Target: < 30 min"
          tone="moderate"
        />
        <StatCard
          label="Low Priority Wait"
          value={calcAvg(lows)}
          unit="min"
          icon={Clock}
          trend={-12}
          trendLabel="Fast-track clinic handling"
          tone="low"
        />
      </div>

      {/* Hourly Trend Chart */}
      <div className="card-clinical p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
          <div>
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span>Today's Hourly Average Waiting Time Trend (Minutes)</span>
            </h3>
            <p className="text-xs text-muted-foreground">
              Calculated from patient intake timestamp to first clinical physician consultation
            </p>
          </div>
          <span className="rounded-full bg-low-soft px-3 py-1 text-xs font-bold text-low">
            42% Lower than Regional Standard
          </span>
        </div>

        {/* Visual Bar Chart */}
        <div className="grid grid-cols-7 gap-3 pt-4">
          {waitTrend.map((item) => (
            <div key={item.time} className="flex flex-col items-center space-y-2">
              <span className="text-xs font-bold font-mono text-foreground">{item.avg}m</span>
              <div className="w-full h-36 bg-muted/50 rounded-lg flex flex-col justify-end p-1">
                <div
                  className="w-full rounded-md bg-primary transition-all duration-500 hover:bg-teal"
                  style={{ height: `${(item.avg / 25) * 100}%` }}
                />
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottleneck Analysis & AI Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-clinical p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2 border-b border-border pb-2">
            <AlertCircle className="h-4 w-4 text-high" />
            <span>Predicted Queue Bottlenecks</span>
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg border border-border bg-secondary/30">
              <span className="font-bold text-foreground">16:00 - 18:00 Surge Window:</span>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                Historical admission curves project a 35% surge in trauma and acute chest pain cases.
                Average wait times in Moderate categories may exceed 32 minutes without re-routing.
              </p>
            </div>
            <div className="p-3 rounded-lg border border-border bg-secondary/30">
              <span className="font-bold text-foreground">Diagnostic Lab Turnaround:</span>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                Troponin I and CT Angiography queue times are currently 18 minutes (nominal).
              </p>
            </div>
          </div>
        </div>

        <div className="card-clinical p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2 border-b border-border pb-2">
            <Sparkles className="h-4 w-4 text-teal" />
            <span>AI Staffing & Throughput Recommendations</span>
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg border border-teal/20 bg-teal-soft/30">
              <span className="font-bold text-foreground">Fast-Track Clinic Re-allocation:</span>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                Route Low acuity ankle sprains and minor lacerations (6 patients) to Outpatient Bay C to
                relieve ER nursing capacity.
              </p>
            </div>
            <div className="p-3 rounded-lg border border-border bg-secondary/30">
              <span className="font-bold text-foreground">Triage Desk Reinforcement:</span>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                Assign 1 additional triage nurse (N. Joseph M) to Bay 1 ahead of the 16:00 shift change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
