import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  HeartPulse,
  Lock,
  Mail,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import type { Role } from "@/lib/types";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState<Role>("doctor");
  const [email, setEmail] = useState("meera.nair@hospital.org");
  const [password, setPassword] = useState("doctor123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRoleSelect = (r: Role) => {
    setRole(r);
    if (r === "doctor") {
      setEmail("meera.nair@hospital.org");
      setPassword("doctor123");
    } else if (r === "nurse") {
      setEmail("kavitha.r@hospital.org");
      setPassword("nurse123");
    } else {
      setEmail("priyanka.das@hospital.org");
      setPassword("admin123");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password, role);
      navigate({ to: "/dashboard" });
    } catch (err) {
      setError("Authentication failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition group-hover:scale-105">
            <HeartPulse className="h-6 w-6 text-teal" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            ER TRIAGE AI
          </span>
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Clinical Staff Sign In
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
          Select your hospital role to access decision support telemetry
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="card-clinical p-6 sm:p-8 space-y-6">
          {/* Role Selection Tabs */}
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Select Clinical Role Preset
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleSelect("doctor")}
                className={`flex flex-col items-center justify-center rounded-lg border p-2.5 text-xs font-semibold transition ${
                  role === "doctor"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-secondary text-foreground border-border hover:bg-accent"
                }`}
              >
                <Stethoscope className="h-4 w-4 mb-1" />
                <span>Doctor</span>
              </button>
              <button
                type="button"
                onClick={() => handleRoleSelect("nurse")}
                className={`flex flex-col items-center justify-center rounded-lg border p-2.5 text-xs font-semibold transition ${
                  role === "nurse"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-secondary text-foreground border-border hover:bg-accent"
                }`}
              >
                <UserCheck className="h-4 w-4 mb-1" />
                <span>Nurse</span>
              </button>
              <button
                type="button"
                onClick={() => handleRoleSelect("admin")}
                className={`flex flex-col items-center justify-center rounded-lg border p-2.5 text-xs font-semibold transition ${
                  role === "admin"
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-secondary text-foreground border-border hover:bg-accent"
                }`}
              >
                <ShieldCheck className="h-4 w-4 mb-1" />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Hospital Email / Staff ID
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-border bg-background pl-9 pr-3 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="name@hospital.org"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-foreground">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] font-semibold text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-border bg-background pl-9 pr-9 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 shadow-sm transition disabled:opacity-50"
            >
              {loading ? (
                <span>Authenticating Staff...</span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-teal" />
                  <span>Access Clinical Dashboard</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-2 border-t border-border text-center">
            <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
              ← Return to Public Overview
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
