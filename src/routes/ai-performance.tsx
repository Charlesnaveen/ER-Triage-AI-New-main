import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Award,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Download,
  Gauge,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/er/StatCard";
import { modelComparison } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/ai-performance")({
  component: AIPerformancePage,
});

function AIPerformancePage() {
  const handleExportBenchmarks = () => {
    toast.success("AI Model Validation & Benchmark Report exported");
  };

  const featureImportance = [
    { feature: "Oxygen Saturation (SpO₂)", weight: 32.4, color: "bg-critical" },
    { feature: "Glasgow Coma Scale (GCS)", weight: 26.8, color: "bg-critical" },
    { feature: "Heart Rate (HR)", weight: 16.2, color: "bg-high" },
    { feature: "Systolic Blood Pressure", weight: 11.5, color: "bg-high" },
    { feature: "Chief Complaint NLP Embedding", weight: 8.1, color: "bg-primary" },
    { feature: "Body Temperature (MLX90614)", weight: 5.0, color: "bg-teal" },
  ];

  return (
    <AppShell
      pageTitle="AI Model Performance & Technical Benchmarks"
      pageSubtitle="Empirical validation across 5 ML architectures, SHAP feature rankings, and latency metrics"
      actions={
        <button
          onClick={handleExportBenchmarks}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition"
        >
          <Download className="h-4 w-4" />
          <span>Export Benchmark Data</span>
        </button>
      }
    >
      {/* Top Benchmark Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Champion Model"
          value="XGBoost"
          icon={Award}
          trendLabel="95.43% Cross-Validation Acc"
          tone="teal"
        />
        <StatCard
          label="ROC-AUC Score"
          value="0.984"
          unit=""
          icon={Gauge}
          trendLabel="Multi-class macro-average"
          tone="low"
        />
        <StatCard
          label="Inference Latency"
          value="820"
          unit="ms"
          icon={Zap}
          trendLabel="Sub-second clinical response"
          tone="high"
        />
        <StatCard
          label="Mean Absolute Error"
          value="0.104"
          unit=""
          icon={BrainCircuit}
          trendLabel="Lowest error across all models"
          tone="default"
        />
      </div>

      {/* Model Comparison Table */}
      <div className="card-clinical p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-3 gap-2">
          <div>
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <span>Comparative Model Evaluation (5-Fold Cross Validation)</span>
            </h3>
            <p className="text-xs text-muted-foreground">
              Evaluated on 10,000+ annotated emergency department triage records
            </p>
          </div>
          <span className="rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal">
            XGBoost Selected for Live CDSS
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Architecture</th>
                <th className="py-3 px-3">Accuracy</th>
                <th className="py-3 px-3">R² Score</th>
                <th className="py-3 px-3">MAE</th>
                <th className="py-3 px-3">RMSE</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {modelComparison.map((m) => {
                const isChampion = m.model === "XGBoost";
                return (
                  <tr
                    key={m.model}
                    className={`hover:bg-muted/40 transition ${
                      isChampion ? "bg-teal-soft/20 font-bold" : ""
                    }`}
                  >
                    <td className="py-3.5 px-4 font-semibold text-foreground flex items-center gap-2">
                      {isChampion && <Award className="h-4 w-4 text-teal" />}
                      <span>{m.model}</span>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-foreground font-bold">
                      {m.accuracy.toFixed(2)}%
                    </td>
                    <td className="py-3.5 px-3 font-mono text-muted-foreground">{m.r2.toFixed(3)}</td>
                    <td className="py-3.5 px-3 font-mono text-muted-foreground">{m.mae.toFixed(3)}</td>
                    <td className="py-3.5 px-3 font-mono text-muted-foreground">{m.rmse.toFixed(3)}</td>
                    <td className="py-3.5 px-4 text-right">
                      {isChampion ? (
                        <span className="rounded-full bg-teal-soft px-2.5 py-0.5 text-[10px] font-extrabold text-teal">
                          Active Production
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-[11px]">Benchmark</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Global Feature Importance & Confusion Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Global Feature Importance Ranking */}
        <div className="lg:col-span-7 card-clinical p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
            <BrainCircuit className="h-4 w-4 text-primary" />
            <span>Global Feature Importance (Gini Impurity / SHAP)</span>
          </h3>

          <div className="space-y-3.5 pt-1">
            {featureImportance.map((f) => (
              <div key={f.feature} className="text-xs">
                <div className="flex justify-between font-medium text-foreground mb-1">
                  <span>{f.feature}</span>
                  <span className="font-mono font-bold">{f.weight}%</span>
                </div>
                <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${f.color}`}
                    style={{ width: `${f.weight * 2.5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Confusion Matrix */}
        <div className="lg:col-span-5 card-clinical p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
            <BarChart3 className="h-4 w-4 text-teal" />
            <span>Triage Acuity Confusion Matrix</span>
          </h3>

          <div className="space-y-2 text-xs">
            <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-[10px] font-bold">
              <div></div>
              <div className="text-critical">Crit</div>
              <div className="text-high">High</div>
              <div className="text-moderate">Mod</div>
              <div className="text-low">Low</div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
              <div className="text-critical font-bold text-left self-center text-[10px]">Pred Crit</div>
              <div className="p-2.5 rounded bg-critical text-critical-foreground font-bold">98%</div>
              <div className="p-2.5 rounded bg-muted/30 text-muted-foreground">2%</div>
              <div className="p-2.5 rounded bg-muted/20 text-muted-foreground">0%</div>
              <div className="p-2.5 rounded bg-muted/20 text-muted-foreground">0%</div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
              <div className="text-high font-bold text-left self-center text-[10px]">Pred High</div>
              <div className="p-2.5 rounded bg-muted/30 text-muted-foreground">3%</div>
              <div className="p-2.5 rounded bg-high text-high-foreground font-bold">94%</div>
              <div className="p-2.5 rounded bg-muted/30 text-muted-foreground">3%</div>
              <div className="p-2.5 rounded bg-muted/20 text-muted-foreground">0%</div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
              <div className="text-moderate font-bold text-left self-center text-[10px]">Pred Mod</div>
              <div className="p-2.5 rounded bg-muted/20 text-muted-foreground">0%</div>
              <div className="p-2.5 rounded bg-muted/30 text-muted-foreground">4%</div>
              <div className="p-2.5 rounded bg-moderate text-moderate-foreground font-bold">93%</div>
              <div className="p-2.5 rounded bg-muted/30 text-muted-foreground">3%</div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
              <div className="text-low font-bold text-left self-center text-[10px]">Pred Low</div>
              <div className="p-2.5 rounded bg-muted/20 text-muted-foreground">0%</div>
              <div className="p-2.5 rounded bg-muted/20 text-muted-foreground">1%</div>
              <div className="p-2.5 rounded bg-muted/30 text-muted-foreground">4%</div>
              <div className="p-2.5 rounded bg-low text-low-foreground font-bold">95%</div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
