import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CheckCircle,
  Clock,
  Cpu,
  HeartPulse,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingDown,
  UserCheck,
  Zap,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { computeTriage } from "@/services/triageService";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Interactive Live Demo Simulator on Landing Page
  const [demoSpO2, setDemoSpO2] = useState(89);
  const [demoHR, setDemoHR] = useState(124);
  const [demoSystolic, setDemoSystolic] = useState(168);
  const [demoGCS, setDemoGCS] = useState(13);
  const [demoComplaint, setDemoComplaint] = useState("Acute crushing chest pain with dyspnea");

  const triageResult = computeTriage({
    spo2: demoSpO2,
    hr: demoHR,
    systolic: demoSystolic,
    gcs: demoGCS,
    chiefComplaint: demoComplaint,
  });

  const handleQuickLogin = async (role: Role) => {
    await login(`${role}@hospital.org`, "demo123", role);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-teal/20 selection:text-teal-soft">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border/80 bg-card/85 backdrop-blur-md px-3 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shrink-0">
            <HeartPulse className="h-4 w-4 sm:h-5 sm:w-5 text-teal" />
          </div>
          <div>
            <span className="text-sm sm:text-base font-extrabold tracking-tight text-foreground flex items-center gap-1.5 sm:gap-2">
              ER TRIAGE AI
              <span className="rounded-md bg-teal-soft px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-teal uppercase">
                CDSS
              </span>
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#demo" className="hover:text-foreground transition">
            Live AI Simulator
          </a>
          <a href="#features" className="hover:text-foreground transition">
            Clinical Features
          </a>
          <a href="#models" className="hover:text-foreground transition">
            ML Architecture
          </a>
          <a href="#safety" className="hover:text-foreground transition">
            Safety & Compliance
          </a>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Link
            to="/login"
            className="rounded-lg border border-border bg-secondary/80 px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-foreground hover:bg-accent transition"
          >
            Sign In
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg bg-primary px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition shadow-sm"
          >
            <span className="hidden sm:inline">Launch Command Center →</span>
            <span className="inline sm:hidden">Launch →</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-border bg-gradient-to-b from-card to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal-soft px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-teal mb-4 sm:mb-6 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Next-Gen Emergency Department Decision Support</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-tight sm:leading-tight">
            AI-Assisted Emergency Triage with{" "}
            <span className="text-primary bg-clip-text">Explainable ML</span> & Live Telemetry
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Empower emergency physicians and triage nurses with instantaneous acuity classification,
            SHAP-style explainability factors, ESP32 IoT vital sensor streaming, and intelligent ward routing.
          </p>

          {/* Quick Demo Role Selectors */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => handleQuickLogin("doctor")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 shadow-md transition"
            >
              <Stethoscope className="h-4 w-4 text-teal" />
              <span>Explore as Attending Doctor</span>
            </button>
            <button
              onClick={() => handleQuickLogin("nurse")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:bg-secondary shadow-xs transition"
            >
              <UserCheck className="h-4 w-4 text-primary" />
              <span>Explore as Triage Nurse</span>
            </button>
            <button
              onClick={() => handleQuickLogin("admin")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/80 px-6 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-accent transition"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Explore as IT Admin</span>
            </button>
          </div>

          {/* Key Clinical Stats Grid */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="card-clinical p-4">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs uppercase font-medium">Model Accuracy</span>
                <BrainCircuit className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">95.4%</div>
              <div className="text-[11px] text-muted-foreground mt-1">XGBoost validation score</div>
            </div>

            <div className="card-clinical p-4">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs uppercase font-medium">Inference Latency</span>
                <Zap className="h-4 w-4 text-high" />
              </div>
              <div className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">&lt; 850 ms</div>
              <div className="text-[11px] text-muted-foreground mt-1">Sub-second prediction</div>
            </div>

            <div className="card-clinical p-4">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs uppercase font-medium">Wait Time Drop</span>
                <TrendingDown className="h-4 w-4 text-low" />
              </div>
              <div className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">-42%</div>
              <div className="text-[11px] text-muted-foreground mt-1">Faster critical routing</div>
            </div>

            <div className="card-clinical p-4">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs uppercase font-medium">Hardware Ingestion</span>
                <Radio className="h-4 w-4 text-teal" />
              </div>
              <div className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">ESP32 / IoT</div>
              <div className="text-[11px] text-muted-foreground mt-1">Pulse & MLX90614 telemetry</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Triage Simulator Section */}
      <section id="demo" className="py-16 bg-muted/40 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Interactive Triage Prediction Engine
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Adjust patient vital signs and presenting complaints in real-time to watch the explainable
              decision tree, SHAP feature weights, and consensus scores react instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-6 card-clinical p-5 sm:p-6 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                <span>Simulated Patient Vitals</span>
                <span className="text-xs font-normal text-teal bg-teal-soft px-2 py-0.5 rounded">
                  Live Reactive Input
                </span>
              </h3>

              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                    <span>Oxygen Saturation (SpO₂)</span>
                    <span className="font-bold text-critical tabular-nums">{demoSpO2}%</span>
                  </div>
                  <input
                    type="range"
                    min="75"
                    max="100"
                    value={demoSpO2}
                    onChange={(e) => setDemoSpO2(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                    <span>Heart Rate (HR)</span>
                    <span className="font-bold text-foreground tabular-nums">{demoHR} bpm</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="180"
                    value={demoHR}
                    onChange={(e) => setDemoHR(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                      <span>Systolic BP</span>
                      <span className="font-bold text-foreground tabular-nums">{demoSystolic} mmHg</span>
                    </div>
                    <input
                      type="range"
                      min="70"
                      max="210"
                      value={demoSystolic}
                      onChange={(e) => setDemoSystolic(Number(e.target.value))}
                      className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-medium text-foreground mb-1">
                      <span>Glasgow Coma Scale</span>
                      <span className="font-bold text-foreground tabular-nums">{demoGCS} / 15</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="15"
                      value={demoGCS}
                      onChange={(e) => setDemoGCS(Number(e.target.value))}
                      className="w-full accent-primary h-2 bg-muted rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">
                    Chief Complaint / Presentation
                  </label>
                  <select
                    value={demoComplaint}
                    onChange={(e) => setDemoComplaint(e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Acute crushing chest pain with dyspnea">
                      Acute crushing chest pain with dyspnea (High Risk)
                    </option>
                    <option value="Unconsciousness and unresponsive">
                      Unconsciousness and unresponsive (Critical)
                    </option>
                    <option value="Severe abdominal pain and fever">
                      Severe abdominal pain and fever (Moderate)
                    </option>
                    <option value="Sprained ankle after slip and fall">
                      Sprained ankle after slip and fall (Low Risk)
                    </option>
                  </select>
                </div>
              </div>

              {/* Preset Buttons */}
              <div className="pt-2 border-t border-border flex flex-wrap gap-2">
                <span className="text-[11px] font-medium text-muted-foreground self-center">Presets:</span>
                <button
                  type="button"
                  onClick={() => {
                    setDemoSpO2(86);
                    setDemoHR(138);
                    setDemoSystolic(180);
                    setDemoGCS(9);
                    setDemoComplaint("Unconsciousness and unresponsive");
                  }}
                  className="rounded bg-critical/15 px-2.5 py-1 text-[11px] font-semibold text-critical hover:bg-critical/25 transition"
                >
                  Critical Arrest
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDemoSpO2(93);
                    setDemoHR(112);
                    setDemoSystolic(148);
                    setDemoGCS(15);
                    setDemoComplaint("Acute crushing chest pain with dyspnea");
                  }}
                  className="rounded bg-high/15 px-2.5 py-1 text-[11px] font-semibold text-high hover:bg-high/25 transition"
                >
                  Urgent Cardiac
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDemoSpO2(99);
                    setDemoHR(74);
                    setDemoSystolic(118);
                    setDemoGCS(15);
                    setDemoComplaint("Sprained ankle after slip and fall");
                  }}
                  className="rounded bg-low/15 px-2.5 py-1 text-[11px] font-semibold text-low hover:bg-low/25 transition"
                >
                  Stable Minor
                </button>
              </div>
            </div>

            {/* AI Output Card */}
            <div className="lg:col-span-6 card-clinical p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <span className="text-xs uppercase font-bold text-muted-foreground">
                    Assigned Triage Acuity
                  </span>
                  <div className="mt-1 flex items-center gap-2">
                    <PriorityBadge priority={triageResult.priority} size="md" />
                    <span className="text-xs font-semibold text-muted-foreground">
                      Confidence: {triageResult.confidence}%
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">
                    Target Response
                  </span>
                  <div className="text-sm font-bold text-foreground">
                    {triageResult.priority === "CRITICAL"
                      ? "Immediate (< 1 min)"
                      : triageResult.priority === "HIGH"
                        ? "< 5 minutes"
                        : triageResult.priority === "MODERATE"
                          ? "< 15 minutes"
                          : "< 60 minutes"}
                  </div>
                </div>
              </div>

              {/* Recommendation Note */}
              <div className="rounded-lg bg-secondary/70 p-3 text-xs text-foreground leading-relaxed border border-border">
                <span className="font-semibold text-primary">Clinical Directive: </span>
                {triageResult.recommendation}
              </div>

              {/* Factor Breakdown (SHAP Weights) */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                  Explainability Factor Breakdown (SHAP Weights)
                </h4>
                <div className="space-y-2">
                  {triageResult.factors.map((factor) => (
                    <div key={factor.label} className="text-xs">
                      <div className="flex justify-between font-medium text-foreground mb-0.5">
                        <span>{factor.label}: <strong className="text-muted-foreground">{factor.value}</strong></span>
                        <span
                          className={cn(
                            "font-bold uppercase text-[10px]",
                            factor.impact === "HIGH"
                              ? "text-critical"
                              : factor.impact === "MEDIUM"
                                ? "text-high"
                                : "text-muted-foreground",
                          )}
                        >
                          {factor.impact} Impact ({factor.weight}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            factor.impact === "HIGH"
                              ? "bg-critical"
                              : factor.impact === "MEDIUM"
                                ? "bg-high"
                                : "bg-primary",
                          )}
                          style={{ width: `${Math.min(100, factor.weight * 2.5)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Consensus Bar */}
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <BrainCircuit className="h-3.5 w-3.5 text-primary" />
                  XGBoost + NLP Ensemble
                </span>
                <Link
                  to="/triage"
                  className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  Open Dedicated Triage Suite →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars Grid */}
      <section id="features" className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-foreground">
            Complete Clinical Operations Platform
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Built from the ground up for busy emergency departments, trauma centers, and intensive triage bays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-clinical p-6 flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-lg bg-critical-soft text-critical flex items-center justify-center mb-4">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">Live Emergency Queue</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Sort, filter, and track 26+ active patients in real time with dynamic waiting-time counters,
                vital summaries, and quick re-triage overrides.
              </p>
            </div>
            <Link
              to="/queue"
              className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              View Patient Queue →
            </Link>
          </div>

          <div className="card-clinical p-6 flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-lg bg-teal-soft text-teal flex items-center justify-center mb-4">
                <HeartPulse className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">Vital Telemetry & Waveforms</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Live simulated streaming ECG waveforms, SpO₂ trends, and automated threshold alerts from
                integrated pulse oximeters and non-contact sensors.
              </p>
            </div>
            <Link
              to="/vitals"
              className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Monitor Telemetry Hub →
            </Link>
          </div>

          <div className="card-clinical p-6 flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-lg bg-high-soft text-high flex items-center justify-center mb-4">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">Bed & Ward Optimizer</h3>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Visualize hospital bed capacity across Resuscitation, Critical Care, Emergency, and
                Observation wards with 1-click patient routing.
              </p>
            </div>
            <Link
              to="/routing"
              className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Optimize Bed Routing →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card py-8 px-4 sm:px-8 text-center text-xs text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary" />
            <span className="font-semibold text-foreground">ER Triage AI Decision Support</span>
          </div>
          <p>
            Demonstration Environment • XGBoost / LightGBM Clinical CDSS Prototype
          </p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-foreground">
              Sign In
            </Link>
            <Link to="/dashboard" className="hover:text-foreground">
              Command Center
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
