import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Heart,
  HeartPulse,
  Maximize2,
  Minimize2,
  Radio,
  Sliders,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriorityBadge } from "@/components/er/PriorityBadge";
import { useERStore } from "@/lib/er-store";
import { vitalService } from "@/services/vitalService";
import type { Patient, Vitals } from "@/lib/types";

export const Route = createFileRoute("/vitals")({
  component: VitalsPage,
});

function VitalsPage() {
  const { patients } = useERStore();

  const [selectedPatientId, setSelectedPatientId] = useState<string>(patients[0]?.id || "ER-1001");
  const [activeBedFocus, setActiveBedFocus] = useState<boolean>(false);
  const [audioMuted, setAudioMuted] = useState(true);

  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  // Real-time live streaming vitals state
  const [liveVitals, setLiveVitals] = useState<Vitals>(
    selectedPatient?.vitals || {
      hr: 118,
      spo2: 89,
      systolic: 168,
      diastolic: 102,
      temp: 38.2,
      gcs: 13,
      respRate: 26,
    },
  );

  // Simulated waveform points
  const [ecgPoints, setEcgPoints] = useState<number[]>([]);

  useEffect(() => {
    if (!selectedPatient) return;
    setLiveVitals(selectedPatient.vitals);

    // Subscribe to simulated vital stream
    const unsubscribe = vitalService.subscribe(
      selectedPatient.vitals,
      (updated) => {
        setLiveVitals(updated);
      },
      1800,
    );

    return () => unsubscribe();
  }, [selectedPatientId]);

  // Generate simulated animated ECG points
  useEffect(() => {
    const interval = setInterval(() => {
      setEcgPoints((prev) => {
        const nextVal = Math.sin(Date.now() / 200) * 15 + (Math.random() - 0.5) * 6;
        const slice = prev.length > 40 ? prev.slice(1) : prev;
        return [...slice, nextVal];
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const isCriticalSpO2 = liveVitals.spo2 < 92;
  const isCriticalHR = liveVitals.hr > 120 || liveVitals.hr < 50;

  return (
    <AppShell
      pageTitle="Vital Signs Telemetry & Waveform Hub"
      pageSubtitle="Real-time multi-patient physiological stream simulator with ESP32 gateway integration"
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAudioMuted(!audioMuted)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              audioMuted
                ? "bg-secondary text-muted-foreground border-border"
                : "bg-critical-soft text-critical border-critical/40"
            }`}
          >
            {audioMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 animate-pulse" />}
            <span>{audioMuted ? "Audio Alarm: Muted" : "Audio Alarm: Active"}</span>
          </button>
          <button
            onClick={() => setActiveBedFocus(!activeBedFocus)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            {activeBedFocus ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span>{activeBedFocus ? "Grid View" : "Single Bay Focus"}</span>
          </button>
        </div>
      }
    >
      {/* Patient Bay Quick Selector */}
      <div className="card-clinical p-3 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
            <Radio className="h-3.5 w-3.5 text-primary" />
            Bays:
          </span>
          {patients.slice(0, 8).map((p) => {
            const isSelected = p.id === selectedPatientId;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPatientId(p.id)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-secondary/70 text-foreground border-border hover:bg-accent"
                }`}
              >
                <span>{p.name.split(" ")[0]}</span>
                <PriorityBadge priority={p.priority} size="sm" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Focus Monitor (Telemetry Display) */}
      <div className="card-clinical p-6 bg-card border border-border space-y-6">
        {/* Telemetry Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-4 gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <HeartPulse className="h-6 w-6 text-teal heartbeat" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-foreground">
                  Bay Monitor: {selectedPatient?.name}
                </h2>
                <span className="font-mono text-xs text-muted-foreground">{selectedPatient?.id}</span>
                {selectedPatient && <PriorityBadge priority={selectedPatient.priority} size="sm" />}
              </div>
              <p className="text-xs text-muted-foreground">
                Bed: <strong>{selectedPatient?.area}</strong> • Chief Complaint:{" "}
                <em>{selectedPatient?.chiefComplaint}</em>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full bg-low-soft px-3 py-1 text-xs font-bold text-low border border-low/30">
              <span className="h-2 w-2 rounded-full bg-low animate-ping" />
              <span>Telemetry Live (ESP32 Stream)</span>
            </div>
          </div>
        </div>

        {/* Live Vitals Numerical Display */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {/* Heart Rate */}
          <div
            className={`p-4 rounded-xl border transition-all ${
              isCriticalHR
                ? "bg-critical-soft/80 border-critical/50 pulse-critical"
                : "bg-secondary/40 border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Heart Rate</span>
              <Heart className={`h-4 w-4 ${isCriticalHR ? "text-critical heartbeat" : "text-primary"}`} />
            </div>
            <div className="mt-2 text-3xl font-extrabold font-mono tracking-tight text-foreground tabular-nums">
              {liveVitals.hr}
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">bpm (60 - 100)</div>
          </div>

          {/* SpO2 */}
          <div
            className={`p-4 rounded-xl border transition-all ${
              isCriticalSpO2
                ? "bg-critical-soft/80 border-critical/50 pulse-critical"
                : "bg-secondary/40 border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">SpO₂ Oxygen</span>
              <Activity className={`h-4 w-4 ${isCriticalSpO2 ? "text-critical" : "text-teal"}`} />
            </div>
            <div className="mt-2 text-3xl font-extrabold font-mono tracking-tight text-foreground tabular-nums">
              {liveVitals.spo2}%
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">&gt; 95% threshold</div>
          </div>

          {/* Blood Pressure */}
          <div className="p-4 rounded-xl border border-border bg-secondary/40">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Blood Pressure</span>
              <span className="text-[10px] font-mono font-bold text-muted-foreground">NIBP</span>
            </div>
            <div className="mt-2 text-2xl font-extrabold font-mono tracking-tight text-foreground tabular-nums">
              {liveVitals.systolic}/{liveVitals.diastolic}
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">mmHg (Sys/Dia)</div>
          </div>

          {/* Temperature */}
          <div className="p-4 rounded-xl border border-border bg-secondary/40">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Body Temp</span>
              <span className="text-[10px] font-mono text-muted-foreground">MLX90614</span>
            </div>
            <div className="mt-2 text-3xl font-extrabold font-mono tracking-tight text-foreground tabular-nums">
              {liveVitals.temp}°C
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">Infrared Sensor</div>
          </div>

          {/* Respiration */}
          <div className="p-4 rounded-xl border border-border bg-secondary/40">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Resp Rate</span>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2 text-3xl font-extrabold font-mono tracking-tight text-foreground tabular-nums">
              {liveVitals.respRate}
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">breaths / min</div>
          </div>

          {/* GCS */}
          <div className="p-4 rounded-xl border border-border bg-secondary/40">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Glasgow GCS</span>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2 text-3xl font-extrabold font-mono tracking-tight text-foreground tabular-nums">
              {liveVitals.gcs} <span className="text-sm font-normal text-muted-foreground">/ 15</span>
            </div>
            <div className="text-[10px] text-muted-foreground mt-0.5">Acuity Index</div>
          </div>
        </div>

        {/* Live Simulated Waveform Canvas Container */}
        <div className="rounded-xl border border-border bg-black/90 p-4 font-mono text-xs text-teal shadow-inner">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-3 text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal animate-pulse" />
              Lead II ECG / Plethysmograph Real-Time Trace
            </span>
            <span>25 mm/s • 10 mm/mV</span>
          </div>

          {/* Simulated Waveform Line */}
          <div className="h-28 w-full flex items-center justify-between gap-1 overflow-hidden">
            {ecgPoints.map((val, idx) => (
              <div
                key={idx}
                className="w-full bg-teal transition-all duration-100"
                style={{
                  height: `${Math.max(4, 50 + val * 2)}%`,
                }}
              />
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-400 pt-1 border-t border-neutral-800">
            <span>Filter: 0.05 - 150 Hz</span>
            <span>Sweep: Active</span>
          </div>
        </div>
      </div>

      {/* Multi-Bed Monitoring Grid */}
      {!activeBedFocus && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            All Monitored Emergency Bays
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {patients.slice(0, 6).map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedPatientId(p.id)}
                className={`card-clinical p-4 cursor-pointer transition-all hover:shadow-raised ${
                  p.id === selectedPatientId ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-foreground">{p.name}</div>
                  <PriorityBadge priority={p.priority} size="sm" />
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {p.id} • {p.area}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded bg-secondary/50 p-1.5">
                    <div className="text-[10px] text-muted-foreground">SpO₂</div>
                    <div
                      className={`font-mono font-bold ${
                        p.vitals.spo2 < 92 ? "text-critical" : "text-foreground"
                      }`}
                    >
                      {p.vitals.spo2}%
                    </div>
                  </div>
                  <div className="rounded bg-secondary/50 p-1.5">
                    <div className="text-[10px] text-muted-foreground">HR</div>
                    <div
                      className={`font-mono font-bold ${
                        p.vitals.hr > 120 ? "text-critical" : "text-foreground"
                      }`}
                    >
                      {p.vitals.hr}
                    </div>
                  </div>
                  <div className="rounded bg-secondary/50 p-1.5">
                    <div className="text-[10px] text-muted-foreground">BP</div>
                    <div className="font-mono font-bold text-foreground">
                      {p.vitals.systolic}/{p.vitals.diastolic}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppShell>
  );
}
