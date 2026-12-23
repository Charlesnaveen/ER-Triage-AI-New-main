import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  Clock,
  Key,
  LogOut,
  Mail,
  Shield,
  ShieldCheck,
  Stethoscope,
  User,
  UserCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/lib/auth";
import type { Role } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user, setRole, logout } = useAuth();

  const handleRoleChange = (r: Role) => {
    setRole(r);
    toast.success(`Active clinician role switched to ${r.toUpperCase()}`);
  };

  return (
    <AppShell
      pageTitle="Clinician Profile & Security Credentials"
      pageSubtitle="Manage clinical role assignments, medical license registry, and active EHR session tokens"
    >
      <div className="max-w-4xl space-y-6">
        {/* Clinician Card */}
        <div className="card-clinical p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-extrabold text-2xl uppercase shadow-md">
                {user?.name ? user.name.slice(0, 2) : "DR"}
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{user?.name || "Dr. Meera Nair"}</h2>
                <p className="text-xs text-muted-foreground font-medium">
                  {user?.department || "Emergency Medicine"} • License #MED-994182
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase text-primary border border-primary/20">
                    Role: {user?.role || "Doctor"}
                  </span>
                  <span className="rounded-md bg-low-soft px-2 py-0.5 text-[10px] font-bold text-low border border-low/30">
                    Verified Active
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                logout();
                toast.info("Logged out successfully");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2 text-xs font-semibold text-destructive hover:bg-destructive/20 transition self-start sm:self-center"
            >
              <LogOut className="h-4 w-4" />
              <span>Log Out Session</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 rounded-lg border border-border bg-secondary/30">
              <span className="text-muted-foreground">Official Hospital Email:</span>
              <p className="mt-1 font-semibold text-foreground">{user?.email || "meera.nair@hospital.org"}</p>
            </div>
            <div className="p-3 rounded-lg border border-border bg-secondary/30">
              <span className="text-muted-foreground">Emergency Extension:</span>
              <p className="mt-1 font-semibold text-foreground">Trauma Bay Line #104</p>
            </div>
          </div>
        </div>

        {/* Live Role Switcher Simulator */}
        <div className="card-clinical p-6 space-y-4">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-2 border-b border-border pb-3">
            <ShieldCheck className="h-4 w-4 text-teal" />
            <span>Interactive Role Switcher (EHR Permission Simulator)</span>
          </h3>
          <p className="text-xs text-muted-foreground">
            Switch between clinical permissions to test Attending Physician decisions, Triage Nurse intake workflows, or IT System Administrator configurations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => handleRoleChange("doctor")}
              className={`p-4 rounded-xl border text-left transition ${
                user?.role === "doctor"
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-secondary/40 text-foreground border-border hover:bg-secondary"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Stethoscope className="h-5 w-5" />
                {user?.role === "doctor" && <CheckCircle2 className="h-4 w-4 text-teal" />}
              </div>
              <div className="font-bold text-sm">Attending Physician</div>
              <div className="mt-1 text-[11px] opacity-80">
                Full clinical override authority, diagnosis signoff, and CCU routing.
              </div>
            </button>

            <button
              onClick={() => handleRoleChange("nurse")}
              className={`p-4 rounded-xl border text-left transition ${
                user?.role === "nurse"
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-secondary/40 text-foreground border-border hover:bg-secondary"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <UserCheck className="h-5 w-5" />
                {user?.role === "nurse" && <CheckCircle2 className="h-4 w-4 text-teal" />}
              </div>
              <div className="font-bold text-sm">Triage Nurse</div>
              <div className="mt-1 text-[11px] opacity-80">
                Intake registration, IoT telemetry capture, and rapid queue prioritization.
              </div>
            </button>

            <button
              onClick={() => handleRoleChange("admin")}
              className={`p-4 rounded-xl border text-left transition ${
                user?.role === "admin"
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-secondary/40 text-foreground border-border hover:bg-secondary"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Shield className="h-5 w-5" />
                {user?.role === "admin" && <CheckCircle2 className="h-4 w-4 text-teal" />}
              </div>
              <div className="font-bold text-sm">IT / System Admin</div>
              <div className="mt-1 text-[11px] opacity-80">
                IoT gateway endpoints, model thresholds, staff management, and system logs.
              </div>
            </button>
          </div>
        </div>

        {/* Security & Token Information */}
        <div className="card-clinical p-6 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2 border-b border-border pb-2">
            <Key className="h-4 w-4 text-primary" />
            <span>Active EHR Session Token</span>
          </h3>

          <div className="p-3 rounded-lg border border-border bg-secondary/30 font-mono text-xs text-muted-foreground break-all">
            {user?.token || "mock.jwt.token.unauthenticated"}
          </div>
          <p className="text-[11px] text-muted-foreground">
            Session encrypted with TLS 1.3 • HIPAA / Clinical CDSS audit protocol compliant
          </p>
        </div>
      </div>
    </AppShell>
  );
}
