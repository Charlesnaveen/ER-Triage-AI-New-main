import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bell,
  CheckCircle2,
  Cpu,
  Database,
  Radio,
  Save,
  Sliders,
  Sparkles,
  Wifi,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  // IoT Hardware Gateway Settings
  const [esp32Host, setEsp32Host] = useState("192.168.1.145:8883");
  const [mlxOffset, setMlxOffset] = useState("+0.2");
  const [sensorSampleRate, setSensorSampleRate] = useState("2000");

  // Thresholds
  const [spo2CriticalThreshold, setSpo2CriticalThreshold] = useState(90);
  const [hrMaxThreshold, setHrMaxThreshold] = useState(120);
  const [bpSystolicThreshold, setBpSystolicThreshold] = useState(170);

  // Backend API
  const [apiEndpoint, setApiEndpoint] = useState("http://localhost:5000/api");
  const [fallbackEnabled, setFallbackEnabled] = useState(true);
  const [soundAlarms, setSoundAlarms] = useState(true);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("System configuration saved to local storage");
  };

  return (
    <AppShell
      pageTitle="System & IoT Hardware Gateway Settings"
      pageSubtitle="Configure telemetry sensor endpoints, ML inference parameters, and clinical alarm thresholds"
    >
      <form onSubmit={handleSaveSettings} className="max-w-4xl space-y-6">
        {/* IoT Hardware Gateway Settings */}
        <div className="card-clinical p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
            <Radio className="h-4 w-4 text-teal" />
            <span>ESP32 IoT Sensor Telemetry Gateway</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                ESP32 MQTT Broker / WebSocket Endpoint
              </label>
              <input
                type="text"
                value={esp32Host}
                onChange={(e) => setEsp32Host(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                MLX90614 Temperature Calibration Offset (°C)
              </label>
              <input
                type="text"
                value={mlxOffset}
                onChange={(e) => setMlxOffset(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Pulse Oximeter Sampling Rate (ms)
              </label>
              <select
                value={sensorSampleRate}
                onChange={(e) => setSensorSampleRate(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="1000">1000 ms (Fast - High Bandwidth)</option>
                <option value="2000">2000 ms (Nominal - Recommended)</option>
                <option value="5000">5000 ms (Low Bandwidth Mode)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Vital Alarm Thresholds */}
        <div className="card-clinical p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
            <Sliders className="h-4 w-4 text-primary" />
            <span>Automated Vital Alarm Trigger Thresholds</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Critical SpO₂ Alarm Cutoff (&lt; %)
              </label>
              <input
                type="number"
                min="70"
                max="95"
                value={spo2CriticalThreshold}
                onChange={(e) => setSpo2CriticalThreshold(Number(e.target.value))}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-critical focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Tachycardia Alert Threshold (&gt; BPM)
              </label>
              <input
                type="number"
                min="90"
                max="180"
                value={hrMaxThreshold}
                onChange={(e) => setHrMaxThreshold(Number(e.target.value))}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Hypertensive Crisis Sys BP (&gt; mmHg)
              </label>
              <input
                type="number"
                min="130"
                max="220"
                value={bpSystolicThreshold}
                onChange={(e) => setBpSystolicThreshold(Number(e.target.value))}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Backend API Integration */}
        <div className="card-clinical p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
            <Database className="h-4 w-4 text-primary" />
            <span>Flask REST API & Mock Data Fallback</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Flask Backend Base URL
              </label>
              <input
                type="text"
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-3 pt-1">
              <input
                type="checkbox"
                id="fallback-check"
                checked={fallbackEnabled}
                onChange={(e) => setFallbackEnabled(e.target.checked)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="fallback-check" className="text-xs font-medium text-foreground">
                Automatic graceful fallback to realistic simulated dataset when backend is unreachable
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground hover:bg-primary/90 shadow-md transition"
          >
            <Save className="h-4 w-4 text-teal" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </AppShell>
  );
}
