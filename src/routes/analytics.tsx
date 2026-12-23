import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Clock,
  Download,
  Layers,
  PieChart,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/er/StatCard";
import { hourlyVolume, alertFrequency } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const total24h = hourlyVolume.reduce((acc, curr) => acc + curr.patients, 0);
  const critical24h = hourlyVolume.reduce((acc, curr) => acc + curr.critical, 0);

  const handleExportAnalytics = () => {
    toast.success("Operational Analytics Report exported to PDF format");
  };

  return (
    <AppShell
      pageTitle="Emergency Department Analytics & Operational BI"
      pageSubtitle="Comprehensive 24-hour volume progression, 7-day alarm frequency distribution, and throughput metrics"
      actions={
        <button
          onClick={handleExportAnalytics}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition"
        >
          <Download className="h-4 w-4" />
          <span>Export Analytics Report</span>
        </button>
      }
    >
      {/* 24-Hour KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="24h Patient Volume"
          value={total24h}
          unit="total"
          icon={Users}
          trend={14}
          trendLabel="+14% vs previous day"
          tone="default"
        />
        <StatCard
          label="24h Critical Resuscitations"
          value={critical24h}
          unit="cases"
          icon={Activity}
          trend={-5}
          trendLabel="100% immediate stabilization"
          tone="critical"
        />
        <StatCard
          label="Avg Length of Stay (LOS)"
          value="2.8"
          unit="hrs"
          icon={Clock}
          trend={-18}
          trendLabel="-18% discharge turnaround"
          tone="low"
        />
        <StatCard
          label="Triage Precision"
          value="95.4"
          unit="%"
          icon={Sparkles}
          trendLabel="Clinical agreement rating"
          tone="teal"
        />
      </div>

      {/* Hourly Volume vs Critical Acuity Visual Chart */}
      <div className="card-clinical p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-2">
          <div>
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span>24-Hour Patient Admissions & Critical Acuity Breakdown</span>
            </h3>
            <p className="text-xs text-muted-foreground">
              Volume by 2-hour intervals showing total intake (teal) vs critical resuscitations (critical red)
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-3 w-3 rounded bg-primary" />
              Total Patients
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-3 w-3 rounded bg-critical" />
              Critical Acuity
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2 pt-4">
          {hourlyVolume.map((item) => (
            <div key={item.hour} className="flex flex-col items-center space-y-2">
              <span className="text-[11px] font-mono font-bold text-foreground">{item.patients}</span>
              <div className="w-full h-40 bg-muted/40 rounded-lg flex flex-col justify-end p-1 gap-1">
                <div
                  className="w-full rounded bg-primary hover:bg-teal transition-all"
                  style={{ height: `${(item.patients / 35) * 100}%` }}
                />
                <div
                  className="w-full rounded bg-critical transition-all"
                  style={{ height: `${(item.critical / 8) * 100}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">{item.hour}:00</span>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Alert Frequency Heatmap */}
      <div className="card-clinical p-6 space-y-4">
        <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
          <AlertTriangle className="h-4 w-4 text-high" />
          <span>7-Day Emergency Alert Frequency Trends</span>
        </h3>

        <div className="grid grid-cols-7 gap-3 pt-2">
          {alertFrequency.map((day) => {
            const sum = day.critical + day.high + day.sensor;
            return (
              <div key={day.day} className="rounded-xl border border-border bg-secondary/30 p-3 space-y-2 text-center">
                <div className="text-xs font-bold uppercase text-foreground">{day.day}</div>
                <div className="text-lg font-extrabold font-mono text-foreground">{sum}</div>
                <div className="space-y-1 text-[10px] text-muted-foreground pt-1 border-t border-border/50">
                  <div className="flex justify-between">
                    <span className="text-critical font-bold">Crit:</span>
                    <span>{day.critical}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-high font-bold">High:</span>
                    <span>{day.high}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sensors:</span>
                    <span>{day.sensor}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
